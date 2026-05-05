import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: discussionId } = await context.params;
    const { user_id, reaction } = await req.json();

    if (!discussionId || !user_id || !reaction) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    // 1️⃣ Check existing reaction
    const { data: existing } = await supabase
      .from("auction_discussion_reactions")
      .select("id, reaction")
      .eq("discussion_id", discussionId)
      .eq("user_id", user_id)
      .maybeSingle();

    // 2️⃣ Remove reaction (toggle off)
    if (existing && existing.reaction === reaction) {
      await supabase
        .from("auction_discussion_reactions")
        .delete()
        .eq("id", existing.id);

      return NextResponse.json({
        success: true,
        action: "removed",
      });
    }

    // 3️⃣ Update reaction
    if (existing) {
      await supabase
        .from("auction_discussion_reactions")
        .update({ reaction })
        .eq("id", existing.id);

      return NextResponse.json({
        success: true,
        action: "updated",
      });
    }

    // 4️⃣ Insert new reaction
    await supabase
      .from("auction_discussion_reactions")
      .insert({
        discussion_id: discussionId,
        user_id,
        reaction,
      });

    return NextResponse.json({
      success: true,
      action: "added",
    });
  } catch (err: any) {
    console.error("Reaction API error:", err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
