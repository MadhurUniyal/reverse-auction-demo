import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type ReactionKey = "fire" | "heart" | "thumbs_up" | "laugh";

/* ================= TYPES ================= */

type RawDiscussion = {
  id: string;
  content: string;
  parent_id: string | null;
  auction_id: string;
  user_id: string;
  created_at: string;
  path: string;
  profiles: {
    fname: string;
  };
};

type DiscussionNode = {
  id: string;
  content: string;
  parent_id: string | null;
  auction_id: string;
  user_id: string;
  created_at: string;
  profiles: {
    fname: string;
  };
  reactions_count: Record<ReactionKey, number>;
  my_reaction: ReactionKey | null;
  replies: DiscussionNode[];
};

/* ================= GET ================= */

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: auctionId } = await context.params;
  const currentUserId = req.headers.get("x-user-id") || "";

  /* ---- Load discussions WITH profile object ---- */

  const { data, error } = await supabase
    .from("auction_discussions")
    .select(`
      id,
      content,
      parent_id,
      auction_id,
      user_id,
      created_at,
      path,
      profiles!inner(fname)
    `)
    .eq("auction_id", auctionId)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }

  const rows = (data ?? []) as RawDiscussion[];
  const discussionIds = rows.map((r) => r.id);

  /* ---- Load reactions ---- */

  const { data: reactions } = await supabase
    .from("auction_discussion_reactions")
    .select("discussion_id, user_id, reaction")
    .in("discussion_id", discussionIds);

  const reactionMap = new Map<
    string,
    {
      counts: Record<ReactionKey, number>;
      byUser: Map<string, ReactionKey>;
    }
  >();

  reactions?.forEach((r) => {
    if (!reactionMap.has(r.discussion_id)) {
      reactionMap.set(r.discussion_id, {
        counts: {
          fire: 0,
          heart: 0,
          thumbs_up: 0,
          laugh: 0,
        },
        byUser: new Map(),
      });
    }

    const entry = reactionMap.get(r.discussion_id)!;
    entry.counts[r.reaction as ReactionKey]++;
    entry.byUser.set(r.user_id, r.reaction as ReactionKey);
  });

  /* ---- Build discussion tree ---- */

  const map = new Map<string, DiscussionNode>();
  const roots: DiscussionNode[] = [];

  rows.forEach((d) => {
    map.set(d.id, {
      id: d.id,
      content: d.content,
      parent_id: d.parent_id,
      auction_id: d.auction_id,
      user_id: d.user_id,
      created_at: d.created_at,

      // ✅ PROFILE OBJECT – NO ARRAY, NO NULL
      profiles: {
        fname: d.profiles.fname,
      },

      reactions_count:
        reactionMap.get(d.id)?.counts ?? {
          fire: 0,
          heart: 0,
          thumbs_up: 0,
          laugh: 0,
        },

      my_reaction:
        reactionMap.get(d.id)?.byUser.get(currentUserId) ??
        null,

      replies: [],
    });
  });

  rows.forEach((d) => {
    const node = map.get(d.id)!;
    if (d.parent_id) {
      map.get(d.parent_id)?.replies.unshift(node); // newest reply first
    } else {
      roots.push(node); // already newest-first by query
    }
  });

  return NextResponse.json({
    success: true,
    data: roots,
  });
}

/* ================= POST ================= */

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: auctionId } = await context.params;
  const { user_id, content, parent_id } = await req.json();

  if (!user_id || !content?.trim()) {
    return NextResponse.json(
      { success: false, error: "Missing fields" },
      { status: 400 }
    );
  }

  let parentPath: string | null = null;

  if (parent_id) {
    const { data: parent, error } = await supabase
      .from("auction_discussions")
      .select("path")
      .eq("id", parent_id)
      .single();

    if (error || !parent) {
      return NextResponse.json(
        { success: false, error: "Parent not found" },
        { status: 400 }
      );
    }

    parentPath = parent.path;
  }

  const { data: inserted, error: insertError } = await supabase
    .from("auction_discussions")
    .insert({
      auction_id: auctionId,
      user_id,
      content,
      parent_id: parent_id || null,
      path: "temp",
    })
    .select("id")
    .single();

  if (insertError || !inserted) {
    return NextResponse.json(
      { success: false, error: "Insert failed" },
      { status: 500 }
    );
  }

  const finalPath = parentPath
    ? `${parentPath}.${inserted.id}`
    : inserted.id;

  await supabase
    .from("auction_discussions")
    .update({ path: finalPath })
    .eq("id", inserted.id);

  return NextResponse.json({ success: true });
}
