import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

interface AuctionOrProduct {
  id: string;
  productname: string;
  currentbid: number | null;
  productimages: string;
  startprice: number;
  auctiontype: string;
  auctionsubtype: string;
  category?: { handle: string }[];
  bidder_count: number;
  auctionduration: { days?: number; hours?: number; minutes?: number };
  scheduledstart: string;
}

export async function GET(req: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { searchParams } = new URL(req.url);
  const userEmail = searchParams.get("email");

  if (!userEmail) {
    return NextResponse.json({ error: "User email is required" }, { status: 400 });
  }

  // Step 1: Get the seller ID from email
  const { data: profileData, error: profileError } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", userEmail)
    .single();

  if (profileError || !profileData) {
    return NextResponse.json({ error: "Seller profile not found" }, { status: 404 });
  }

  const now = new Date().toISOString();

  const { data: auctionsData, count, error: countError } = await supabase
    .from("auctions")
    .select(
      `id, productname, currentbid, productimages, startprice, auctiontype, auctionsubtype, categories:categoryid(handle), bidder_count, auctionduration, scheduledstart, buy_now_price, purchaser`,
      { count: "exact" }
    )
    .eq("createdby", userEmail)
    // .eq("sale_type", 2) // flexible now
    .not("purchaser", "is", null);

  if (countError) {
    return NextResponse.json({ success: false, error: countError.message });
  }

  // Step 2: Fetch buyer profiles for all purchaser IDs
  const purchaserIds = [
    ...new Set(
      (auctionsData || []).map((a: any) => a.purchaser).filter(Boolean)
    ),
  ];

  let buyerMap: Record<string, { fname: string; lname: string }> = {};
  if (purchaserIds.length > 0) {
    const { data: buyers } = await supabase
      .from("profiles")
      .select("id, fname, lname")
      .in("id", purchaserIds);

    if (buyers) {
      for (const b of buyers) {
        buyerMap[b.id] = { fname: b.fname || "", lname: b.lname || "" };
      }
    }
  }

  // Step 3: Fetch sold dates from bids table where is_buy_now = true
  const auctionIds = (auctionsData || []).map((a: any) => a.id).filter(Boolean);
  let soldDateMap: Record<string, string> = {};
  if (auctionIds.length > 0) {
    const { data: buyNowBids } = await supabase
      .from("bids")
      .select("auction_id, created_at")
      .in("auction_id", auctionIds)
      .eq("is_buy_now", true);

    if (buyNowBids) {
      for (const bid of buyNowBids) {
        soldDateMap[bid.auction_id] = bid.created_at;
      }
    }
  }

  const items = (auctionsData || []).map((auction: any) => {

    const profile = buyerMap[auction.purchaser] || null;
    const fullname = profile
      ? `${profile.fname} ${profile.lname}`.trim()
      : "Unknown";

    return {
      id: auction.id,
      productname: auction.productname || "Untitled",
      currentbid: auction.currentbid,
      productimages:
        Array.isArray(auction.productimages) && auction.productimages.length > 0
          ? auction.productimages[0]
          : "/placeholder.svg",
      startprice: auction.startprice,
      auctiontype: auction.auctiontype,
      auctionsubtype: auction.auctionsubtype,
      category: auction.categories,
      bidder_count: auction.bidder_count,
      buy_now_price: auction.buy_now_price,
      auctionduration: auction.auctionduration,
      scheduledstart: auction.scheduledstart,
      sold_at: soldDateMap[auction.id] || null,
      buyer: {
        fname: profile?.fname || "",
        lname: profile?.lname || "",
        fullname,
      },
    };
  });

  return NextResponse.json({ success: true, count, data: items });
}
