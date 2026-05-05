
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryHandle = searchParams.get("category");

  if (!categoryHandle || categoryHandle === "all") {
    // If no category or all, maybe return nothing or all subcategories? 
    // For now, let's return [] if no specific category is selected, or we could handle "all" differently.
    // The user requirement implies showing subcategories for the *current* category.
    return NextResponse.json({ success: true, data: [] });
  }

  try {
    const { data, error } = await supabase
      .from("categories_subcategories_view")
      .select("sub_handle, sub_title, category_handle, image_url")
      .eq("category_handle", categoryHandle);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Internal error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
