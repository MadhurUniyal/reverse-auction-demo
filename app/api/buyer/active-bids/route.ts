import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface Auction {
  id: number;
  productname: string;
  currentbid: number;
  currentbidder: string;
  auctiontype: string | null;
  auctionsubtype: string | null;
  scheduledstart?: string;
  category?: { handle: string }[];
  startprice: number;
  productimages: string[];
  auctionduration?: { days?: number; hours?: number; minutes?: number } | null;
  profiles: { fname: string; lname: string }[] | { fname: string; lname: string };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("id");
  const userEmail = url.searchParams.get("email");

  if (!userId || !userEmail) {
    return NextResponse.json({ error: "User ID and email are required" }, { status: 400 });
  }

  try {
    // Step 1: Fetch user's bids
    const { data: userBids, error: bidsError } = await supabase
      .from("bids")
      .select("auction_id, amount, created_at")
      .eq("user_id", userId);

    if (bidsError) throw bidsError;

    const auctionIds = userBids.map((bid) => bid.auction_id);
    if (auctionIds.length === 0) return NextResponse.json([]);

    // Step 2: Fetch relevant auctions
    const { data: auctionsRaw, error: auctionsError } = await supabase
      .from("auctions")
      .select(`
        id,
        productname,
        currentbidder,
        currentbid,
        auctiontype,
        startprice,
        categories:categoryid(handle),
        auctionsubtype,
        auctionduration,
        scheduledstart,
        profiles:seller (fname, lname),
        productimages
      `)
      .in("id", auctionIds)
      .eq("ended", false)
      .eq("auctiontype", "forward")
      .returns<Auction[]>();

    if (auctionsError) throw auctionsError;

    const auctions = auctionsRaw as Auction[];

    // Step 3: Find latest bid by user per auction (in memory, no extra query)
    const latestBidsMap = new Map<string | number, { amount: number }>();
    userBids
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .forEach((bid) => {
        if (!latestBidsMap.has(bid.auction_id)) {
          latestBidsMap.set(bid.auction_id, { amount: bid.amount });
        }
      });

    // Step 4: Fetch ALL bids for ALL auctions in ONE query (was N separate queries before)
    const activeAuctionIds = auctions.map((a) => a.id);
    const rankings: Record<number, { userId: string; amount: number }[]> = {};

    if (activeAuctionIds.length > 0) {
      const { data: allBids, error: allBidsError } = await supabase
        .from("bids")
        .select("auction_id, user_id, amount")
        .in("auction_id", activeAuctionIds);

      if (!allBidsError && allBids) {
        // Group bids by auction and compute per-user max in memory
        const bidsByAuction: Record<string, typeof allBids> = {};
        for (const bid of allBids) {
          if (!bidsByAuction[bid.auction_id]) bidsByAuction[bid.auction_id] = [];
          bidsByAuction[bid.auction_id].push(bid);
        }

        for (const auctionId of activeAuctionIds) {
          const bidsForAuction = bidsByAuction[auctionId] || [];
          const userMaxBids: Record<string, number> = {};
          for (const bid of bidsForAuction) {
            if (!userMaxBids[bid.user_id] || bid.amount > userMaxBids[bid.user_id]) {
              userMaxBids[bid.user_id] = bid.amount;
            }
          }
          rankings[auctionId] = Object.entries(userMaxBids)
            .map(([uid, amount]) => ({ userId: uid, amount }))
            .sort((a, b) => b.amount - a.amount);
        }
      }
    }

    // Step 5: Build response
    const activeBids = auctions.map((auction) => {
      const userBid = latestBidsMap.get(auction.id);
      const bidList = rankings[auction.id] || [];
      const position = bidList.findIndex((b) => b.userId === userId);
      return {
        auctionId: auction.id,
        productName: auction.productname,
        sellerName: Array.isArray(auction.profiles)
          ? auction.profiles[0]?.fname ?? "Unknown"
          : auction.profiles?.fname ?? "Unknown",
        auctionType: auction.auctiontype || "standard",
        auctionSubtype: auction.auctionsubtype,
        productimages:
          Array.isArray(auction.productimages) && auction.productimages.length > 0
            ? auction.productimages[0]
            : "/placeholder.svg",
        scheduledstart: auction.scheduledstart ?? null,
        auctionduration: auction.auctionduration ?? null,
        category: auction.categories || "unknown",
        startprice: auction.startprice ?? 0,
        bidAmount: userBid?.amount || 0,
        totalBids: bidList.length,
        isWinningBid: auction.currentbidder === userEmail,
        currentbid: auction.currentbid ?? 0,
        position: position !== -1 ? position + 1 : null,
      };
    });

    return NextResponse.json(activeBids);
  } catch (error) {
    console.error("Error fetching active bids:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
