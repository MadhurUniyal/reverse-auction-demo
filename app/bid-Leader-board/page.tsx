"use client";
import { useEffect, useState } from "react";
import { History,ChevronRight,User, Award, BadgeCheck } from "lucide-react";
import {DialogOverlay, Dialog,DialogContent,DialogHeader, DialogTitle, } from "@/components/ui/dialog";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
interface Bid {
  auction: {
    issilentauction?: boolean;
    auctionsubtype?: string;
  };
  id: string;
  user_id: string;
  amount: number;
  created_at: string
  profile: {
    fname: string;
    location: string;
  };
}
export default function BidLeadersBoard({
  auction,
  auctionId,
  loggedInUserId,
  currencySymbol,
}: {
  auction: {
    issilentauction?: boolean;
    auctionsubtype?: string;
  };
  auctionId: string;
  loggedInUserId: string;
  currencySymbol: string;
}) {
  const [bids, setBids] = useState<Bid[]>([]);
  const [showAllBids, setShowAllBids] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    async function fetchBids() {
      const res = await fetch(`/api/bids/${auctionId}`);
      const json = await res.json();
      if (json.success) {
        setBids(json.data);
      }
    }
    fetchBids(); // fetch immediately on mount
    intervalId = setInterval(fetchBids, 3000); // fetch every 3 seconds
    return () => clearInterval(intervalId); // clean up on unmount
  }, [auctionId]);

  // Filter unique bidders: keep only highest bid per user
  const uniqueHighestBidsMap = bids.reduce((map, bid) => {
    const existingBid = map.get(bid.user_id);
    if (!existingBid || existingBid.amount < bid.amount) {
      map.set(bid.user_id, bid);
    }
    return map;
  }, new Map<string, Bid>());

  const uniqueBids = Array.from(uniqueHighestBidsMap.values()).sort(
    (a, b) => b.amount - a.amount
  );

  const topBids = uniqueBids.slice(0, 3);
  const otherBids = uniqueBids.slice(3);
  const userBids = bids.filter((b) => b.user_id === loggedInUserId);

  const highestUserBidAmount =
    userBids.length > 0 ? Math.max(...userBids.map((b) => b.amount)) : 0;

  const [visibleOtherBidsCount, setVisibleOtherBidsCount] = useState(0);
  const loadMoreCount = 10;

  return (
    <>
<Card className="border border-indigo-100 bg-indigo-50/30 dark:bg-[#1C252E] dark:border-[#2D3748]">
  {/* ---------- HEADER ---------- */}
  <CardHeader className="pb-3">
    <div className="flex items-center gap-2">
      {auction?.auctionsubtype === "sealed" ? (
        <BadgeCheck className="w-5 h-5 text-amber-500" />
      ) : (
        <Award className="w-5 h-5 text-amber-500" />
      )}
      <h3 className="text-base font-semibold text-slate-900 dark:text-[#FFFFFF]">
        {auction?.auctionsubtype === "sealed"
          ? "My bid"
          : auction?.auctionsubtype === "silent"
          ? "My bids"
          : "Bid leaderboard"}
      </h3>
    </div>
      <div className="mt-2 h-px w-16 bg-indigo-500/60 dark:bg-indigo-400/40" />
  </CardHeader>

  {/* ---------- CONTENT ---------- */}
  <CardContent className="overflow-x-auto text-sm">
    {auction?.auctionsubtype === "sealed" ? (
      /* -------- SEALED -------- */
      <table className="min-w-full text-xs">
        <thead className="text-slate-500 dark:text-[#A0AEC0] border-b dark:border-[#2D3748]">
          <tr>
            <th className="py-2 px-3 text-left">
              Bid amount ({currencySymbol})
            </th>
            <th className="py-2 px-3 text-left">Date & time</th>
          </tr>
        </thead>
        <tbody>
          {topBids.filter(b => b.user_id === loggedInUserId).length ? (
            topBids
              .filter(b => b.user_id === loggedInUserId)
              .map(bid => (
                <tr
                  key={bid.id}
                className="bg-white/70 dark:bg-[#1C252E] border-b dark:border-[#2D3748] last:border-b-0"
                >
                  <td className="py-2 px-3 font-medium text-slate-900 dark:text-[#FFFFFF]">
                    {bid.amount.toLocaleString()}
                  </td>
                  <td className="py-2 px-3 text-slate-600 dark:text-[#A0AEC0]">
                    {new Date(bid.created_at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))
          ) : (
            <tr>
              <td
                colSpan={2}
                className="py-4 text-center text-slate-500 dark:text-[#A0AEC0]"
              >
                You haven’t placed any bid yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    ) : auction?.auctionsubtype === "silent" ? (
      /* -------- SILENT -------- */
      <table className="min-w-full text-xs">
        <thead className="text-slate-500 dark:text-[#A0AEC0] border-b dark:border-[#2D3748]">
          <tr>
            <th className="py-2 px-3 text-left">
              Bid amount ({currencySymbol})
            </th>
            <th className="py-2 px-3 text-left">Date & time</th>
          </tr>
        </thead>
        <tbody>
          {userBids.length ? (
            userBids
              .sort(
                (a, b) =>
                  new Date(b.created_at).getTime() -
                  new Date(a.created_at).getTime()
              )
              .map(bid => (
                <tr
                  key={bid.id}
                className="bg-white/70 dark:bg-[#1C252E] border-b dark:border-[#2D3748] last:border-b-0"
                >
                  <td className="py-2 px-3 font-medium text-slate-900 dark:text-[#FFFFFF]">
                    {bid.amount.toLocaleString()}
                  </td>
                  <td className="py-2 px-3 text-slate-600 dark:text-[#A0AEC0]">
                    {new Date(bid.created_at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))
          ) : (
            <tr>
              <td
                colSpan={2}
                className="py-4 text-center text-slate-500 dark:text-[#A0AEC0]"
              >
                You haven’t placed any bid yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    ) : (
      /* -------- LEADERBOARD -------- */
      <>
        <table className="min-w-full text-xs">
          <thead className="text-slate-500 dark:text-[#A0AEC0] border-b dark:border-[#2D3748]">
            <tr>
              <th className="py-2 px-3 text-left">Buyer</th>
              <th className="py-2 px-3 text-left">
                Bid price ({currencySymbol})
              </th>
            </tr>
          </thead>

          <tbody>
            {topBids.map(bid => {
              const isMyTopBid =
                bid.user_id === loggedInUserId &&
                bid.amount === highestUserBidAmount;

              return (
                <tr
                  key={bid.id}
                  onClick={() => isMyTopBid && setShowModal(true)}
                  className={`${
                    isMyTopBid
                      ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-400 font-semibold cursor-pointer hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors"
                      : "bg-white/70 dark:bg-[#1C252E] dark:text-[#FFFFFF]"
                  } border-b dark:border-[#2D3748] last:border-b-0`}
                >
                  <td className="py-2 px-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {bid.user_id === loggedInUserId && (
                        <User className="w-4 h-4 text-emerald-600" />
                      )}
                      {bid.profile?.fname || "Unknown"}
                    </div>

                    {isMyTopBid && (
                      <ChevronRight className="w-4 h-4 text-emerald-400" />
                    )}
                  </td>

                  <td className="py-2 px-3 dark:text-[#FFFFFF]">
                    {bid.amount.toLocaleString()}
                  </td>
                </tr>
              );
            })}

            {otherBids
              .slice(0, visibleOtherBidsCount)
              .map(bid => (
                <tr
                  key={bid.id}
                className="bg-white/70 dark:bg-[#1C252E] border-b dark:border-[#2D3748] last:border-b-0"
                >
                  <td className="py-2 px-3 dark:text-[#A0AEC0]">
                    {bid.profile?.fname || "Unknown"}
                  </td>
                  <td className="py-2 px-3 dark:text-[#FFFFFF]">
                    {bid.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {otherBids.length > 0 && (
          <div className="flex justify-end mt-3">
            <button
              onClick={() =>
                visibleOtherBidsCount >= otherBids.length
                  ? setVisibleOtherBidsCount(0)
                  : setVisibleOtherBidsCount(c =>
                      Math.min(c + loadMoreCount, otherBids.length)
                    )
              }
              className="px-3 py-1.5 rounded-md text-xs font-medium text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-[#2D3748] hover:bg-indigo-50 dark:hover:bg-[#2D3748] transition"
            >
              {visibleOtherBidsCount >= otherBids.length
                ? "Hide bids"
                : "View more bids"}
            </button>
          </div>
        )}
      </>
    )}
  </CardContent>
</Card>


{/* ---------- USER BID HISTORY MODAL ---------- */}
<Dialog open={showModal} onOpenChange={setShowModal}>
  {/* Strong opaque overlay */}
  <DialogOverlay className="fixed inset-0 bg-black/60" />

  <DialogContent className="sm:max-w-md bg-white dark:bg-[#1C252E] border border-indigo-200 dark:border-[#2D3748] shadow-xl">
    {/* Header */}
    <DialogHeader className="pb-2">
      <DialogTitle className="text-base font-semibold text-slate-900 dark:text-[#FFFFFF] flex items-center gap-2">
        <History className="w-5 h-5 text-indigo-600" />
        Bid history
      </DialogTitle>
        <div className="mt-2 h-px w-16 bg-indigo-500/60 dark:bg-indigo-400/40" />
    </DialogHeader>

    {/* Content */}
    {userBids.length > 0 ? (
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead className="text-slate-500 dark:text-[#A0AEC0] border-b dark:border-[#2D3748]">
            <tr>
              <th className="py-2 px-3 text-left">
                Bid amount ({currencySymbol})
              </th>
              <th className="py-2 px-3 text-left">
                Date & time
              </th>
            </tr>
          </thead>
          <tbody>
            {userBids.map((bid) => (
              <tr
                key={bid.id}
                className="border-b dark:border-[#2D3748] last:border-b-0"
              >
                <td className="py-2 px-3 font-medium text-slate-900 dark:text-[#FFFFFF]">
                  {bid.amount.toLocaleString()}
                </td>
                <td className="py-2 px-3 text-slate-600 dark:text-[#A0AEC0]">
                  {new Date(bid.created_at).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      <div className="mt-4 text-sm text-slate-500 dark:text-[#A0AEC0]">
        No bid history found.
      </div>
    )}
  </DialogContent>
</Dialog>



    </>
  );
}
