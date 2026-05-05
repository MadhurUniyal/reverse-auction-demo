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
    const { user_id } = await req.json();

    if (!discussionId || !user_id) {
      return NextResponse.json(
        { success: false, error: "discussionId and user_id required" },
        { status: 400 }
      );
    }

    /* =============================
       1️⃣ Check existing like
    ============================== */
    const { data: existingLike, error: checkError } = await supabase
      .from("auction_discussion_likes")
      .select("id")
      .eq("discussion_id", discussionId)
      .eq("user_id", user_id)
      .maybeSingle();

    if (checkError) {
      console.error("Like check error:", checkError.message);
      return NextResponse.json(
        { success: false, error: checkError.message },
        { status: 500 }
      );
    }

    /* =============================
       2️⃣ Fetch current like_count
    ============================== */
    const { data: discussion, error: discussionError } = await supabase
      .from("auction_discussions")
      .select("like_count")
      .eq("id", discussionId)
      .single();

    if (discussionError || !discussion) {
      console.error("Discussion fetch error:", discussionError?.message);
      return NextResponse.json(
        { success: false, error: "Discussion not found" },
        { status: 404 }
      );
    }

    const currentCount = discussion.like_count || 0;

    /* =============================
       3️⃣ UNLIKE
    ============================== */
    if (existingLike) {
      const { error: deleteError } = await supabase
        .from("auction_discussion_likes")
        .delete()
        .eq("id", existingLike.id);

      if (deleteError) {
        console.error("Unlike error:", deleteError.message);
        return NextResponse.json(
          { success: false, error: deleteError.message },
          { status: 500 }
        );
      }

      await supabase
        .from("auction_discussions")
        .update({ like_count: Math.max(currentCount - 1, 0) })
        .eq("id", discussionId);

      return NextResponse.json({
        success: true,
        liked: false,
        like_count: Math.max(currentCount - 1, 0),
      });
    }

    /* =============================
       4️⃣ LIKE
    ============================== */
    const { error: insertError } = await supabase
      .from("auction_discussion_likes")
      .insert({
        discussion_id: discussionId,
        user_id,
      });

    if (insertError) {
      console.error("Like insert error:", insertError.message);
      return NextResponse.json(
        { success: false, error: insertError.message },
        { status: 500 }
      );
    }

    await supabase
      .from("auction_discussions")
      .update({ like_count: currentCount + 1 })
      .eq("id", discussionId);

    return NextResponse.json({
      success: true,
      liked: true,
      like_count: currentCount + 1,
    });
  } catch (err: any) {
    console.error("Like API exception:", err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
