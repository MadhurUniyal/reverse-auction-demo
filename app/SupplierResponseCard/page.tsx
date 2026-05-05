"use client";
import React, { useEffect, useState } from "react";
import { User, Award, BadgeCheck, FolderOpen, FileText, ClipboardList, UserCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

interface Bid {
  auction: {
    issilentauction?: boolean;
    auctionsubtype?: string;
  };
  id: string;
  user_id: string;
  amount: number;
  created_at: string;
  item_value?: any;
  productdocuments?: Document[];
  profile: {
    fname: string;
    location: string;
  };
}
interface Document {
  id: string;
  url: string;
}

interface BidWithDocuments {
  id: string; // make sure each bid has an ID for the table row key
  bidder: string;
  user_id: string;
  amount: number;
  time: string;
  productdocuments: Document[];
  profile?: {
    fname?: string;
    lname?: string;
  };
}

interface Auction {
  issilentauction?: boolean;
  auctionsubtype?: string;
  bidding_format?: number;
}
interface BidLeadersBoardProps {
  auction: Auction;
  auctionId: string;
  loggedInUserId: string;
  currencySymbol: string;
  bidHistory: BidWithDocuments[]; // <-- include bidHistory here
}

export default function BidLeadersBoardSupplier({
  auction,
  auctionId,
  loggedInUserId,
  currencySymbol,
  bidHistory,
}: BidLeadersBoardProps) {
  const [bids, setBids] = useState<Bid[]>([]);
  const [showAllBids, setShowAllBids] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [visibleOtherBidsCount, setVisibleOtherBidsCount] = useState(0);
  const [expandedBidId, setExpandedBidId] = useState<string | null>(null);
  const loadMoreCount = 10;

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

  // Keep only the lowest bid per unique seller (user_id)
const uniqueLowestBidsMap = bids.reduce((map, bid) => {
  const existingBid = map.get(bid.user_id);
  if (!existingBid || existingBid.amount > bid.amount) {
    map.set(bid.user_id, bid);
  }
  return map;
}, new Map<string, Bid>());

const uniqueBids = Array.from(uniqueLowestBidsMap.values()).sort(
  (a, b) => a.amount - b.amount
);

// Show all except current user's bid
const otherBids = uniqueBids.filter(bid => bid.user_id !== loggedInUserId);

// Now this will work even if there are fewer bidders
const lowestUserBidAmount =
    otherBids.length > 0 ? Math.min(...otherBids.map((b) => b.amount)) : 0;

console.log("Other Bids:", otherBids);
console.log("Lowest Bid Amount:", lowestUserBidAmount);

  return (
    <>
    <div className="flex items-center gap-2 mb-2">
  <img
    src="/images/supplier.png"
    alt="Supplier Icon"
    className="w-5 h-5 animate-bounce" // small size
  />
  <h4 className="text-lg font-semibold mb-1 flex items-center gap-2">Supplier Responses</h4>

</div>

<table className="w-full text-[12px] border-collapse border border-gray-200 dark:border-gray-700">
  <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
    <tr>
      <th className="py-1 px-2 text-left text-gray-600 dark:text-gray-300">Supplier</th>
      <th className="py-1 px-2 text-left text-gray-600 dark:text-gray-300">Bid ({currencySymbol})</th>
      <th className="py-1 px-2 text-left text-gray-600 dark:text-gray-300">Date & Time</th>
      <th className="py-1 px-2 text-left text-gray-600 dark:text-gray-300">Rank</th>
      {auction?.auctionsubtype === "sealed" && auction?.bidding_format === 2 ? (
        <th className="py-1 px-2 text-center text-gray-600 dark:text-gray-300">Items</th>
      ) : auction?.auctionsubtype !== "sealed" ? (
        <th className="py-1 px-2 text-left text-gray-600 dark:text-gray-300">Documents Submitted</th>
      ) : null}
    </tr>
  </thead>
  <tbody>
    {otherBids.length === 0 ? (
      <tr>
        <td colSpan={5} className="py-4 text-center text-gray-500 dark:text-gray-400">
          No proposals submitted
        </td>
      </tr>
    ) : (
      otherBids.map((bid, index) => (
        <React.Fragment key={bid.id}>
          <tr
            className={`border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
              index % 2 === 0 ? "bg-white dark:bg-gray-900" : "bg-gray-50 dark:bg-gray-800"
            }`}
          >
            <td className="py-1 px-2 flex items-center gap-1 truncate">
              {bid.profile?.fname || "Unknown"}
            </td>
            <td className="py-1 px-2 font-semibold">{bid.amount.toLocaleString()}</td>
            <td className="py-1 px-2 whitespace-nowrap">
              {new Date(bid.created_at).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" })}
            </td>
            <td className="py-1 px-2 text-center">{index + 1}</td>
            
            {auction?.auctionsubtype === "sealed" && auction?.bidding_format === 2 ? (
              <td className="py-1 px-2 text-center">
                <button
                  onClick={() => setExpandedBidId(expandedBidId === bid.id ? null : bid.id)}
                  className="text-[10px] text-blue-600 hover:underline"
                >
                  {expandedBidId === bid.id ? "Hide" : "View"} Details
                </button>
              </td>
            ) : auction?.auctionsubtype !== "sealed" ? (
              <td className="py-1 px-2 flex gap-1">
                {bid.productdocuments && bid.productdocuments.length > 0 ? (
                  bid.productdocuments.map((doc, idx) => (
                    <a
                      key={doc.id || idx}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 bg-gray-50 dark:bg-gray-800 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                    >
                      <FileText className="w-3 h-3 text-pink-500" />
                    </a>
                  ))
                ) : (
                  <span className="text-gray-500 dark:text-gray-400">-</span>
                )}
              </td>
            ) : null}
          </tr>
          {expandedBidId === bid.id && (
            <tr className="bg-blue-50/20 dark:bg-blue-900/10">
              <td colSpan={auction?.auctionsubtype === "sealed" ? 5 : 5} className="px-4 py-3">
                <div className="rounded-lg border border-blue-100 dark:border-blue-900/30 overflow-hidden shadow-sm bg-white dark:bg-gray-800">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 font-semibold">
                      <tr>
                        <th className="px-2 py-1.5">Item Name</th>
                        <th className="px-2 py-1.5">Description</th>
                        <th className="px-2 py-1.5">Unit</th>
                        <th className="px-2 py-1.5 text-right">Qty</th>
                        <th className="px-2 py-1.5 text-right">Price</th>
                        <th className="px-2 py-1.5 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bid.item_value && Array.isArray(bid.item_value) ? (
                        bid.item_value.map((item: any, itemIdx: number) => (
                          <tr key={item.id || itemIdx} className="border-t border-blue-50 dark:border-blue-900/20">
                            <td className="px-2 py-1.5 font-medium">{item.item}</td>
                            <td className="px-2 py-1.5 text-gray-500 truncate max-w-[150px]" title={item.description}>{item.description}</td>
                            <td className="px-2 py-1.5">{item.unit}</td>
                            <td className="px-2 py-1.5 text-right">{item.quantity}</td>
                            <td className="px-2 py-1.5 text-right">{currencySymbol}{item.price?.toLocaleString()}</td>
                            <td className="px-2 py-1.5 text-right font-semibold">{currencySymbol}{item.total?.toLocaleString()}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-2 py-4 text-center text-gray-500">No item details available</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot className="bg-gray-50 dark:bg-gray-900/50 font-bold border-t border-blue-100 dark:border-blue-900/30">
                      <tr>
                        <td colSpan={5} className="px-2 py-1.5 text-right">Total Amount:</td>
                        <td className="px-2 py-1.5 text-right text-blue-700 dark:text-blue-400">
                          {currencySymbol}{bid.amount.toLocaleString()}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                  
                  {/* Documents at the bottom of the details section */}
                  {bid.productdocuments && bid.productdocuments.length > 0 && (
                    <div className="p-2 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/30">
                      <p className="text-[10px] font-semibold text-gray-600 dark:text-gray-400 mb-1 flex items-center gap-1">
                        <FolderOpen className="w-3 h-3 text-blue-500" /> Submitted Documents
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {bid.productdocuments.map((doc, idx) => {
                          const fileName = decodeURIComponent(doc.url.split("/").pop() || `Document ${idx + 1}`);
                          const trimmedName = fileName.includes("_")
                            ? fileName.split("_").slice(1).join("_")
                            : fileName;
                          return (
                            <a
                              key={doc.id || idx}
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 px-2 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded text-[10px] hover:border-blue-300 hover:bg-blue-50 transition-all shadow-xs"
                            >
                              <FileText className="w-2.5 h-2.5 text-pink-500" />
                              <span className="truncate max-w-[120px]" title={trimmedName}>{trimmedName}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          )}
        </React.Fragment>
      ))
    )}
  </tbody>
</table>
    </>
  );
}

