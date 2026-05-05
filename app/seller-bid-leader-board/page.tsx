"use client";
import React, { useEffect, useState } from "react";
import { Award, FileText, Download } from "lucide-react";

interface Document {
  id: string;
  url: string;
}

interface Bid {
  id: string;
  user_id: string;
  amount: number;
  created_at: string;
  productdocuments?: Document[];
  item_value?: any;
  profile: {
    fname: string;
    lname?: string;
    location: string;
  };
}

export default function SellerBidLeaderboard({
  auctionId,
  auctionSubtype,
  biddingFormat,
}: {
  auctionId: string;
  auctionSubtype?: string;
  biddingFormat?: number;
}) {
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedBidId, setExpandedBidId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBids() {
      setLoading(true);
      try {
        const res = await fetch(`/api/bids/${auctionId}`);
        const json = await res.json();
        if (json.success) {
          setBids(json.data);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchBids();
  }, [auctionId]);

  // Keep only the lowest bid per user (seller)
  const lowestBidsMap = bids.reduce((map, bid) => {
    const existing = map.get(bid.user_id);
    if (!existing || bid.amount < existing.amount) {
      map.set(bid.user_id, bid);
    }
    return map;
  }, new Map<string, Bid>());

  const uniqueBids = Array.from(lowestBidsMap.values()).sort(
    (a, b) => a.amount - b.amount // ascending: lowest first for reverse auctions
  );

  return (
    <div className="p-4 w-full bg-white dark:bg-gray-900 rounded shadow">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-5 h-5 text-yellow-500 animate-bounce" />
        <h2 className="text-lg font-semibold dark:text-white">
          {auctionSubtype === "sealed" ? "Sealed Bid Proposals" : "Bid Leaderboard"}
        </h2>
      </div>

      {loading ? (
        <p className="text-gray-500 text-sm text-center py-4 animate-pulse">
          Loading bids...
        </p>
      ) : uniqueBids.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-4">
          No bids yet for this auction.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b dark:border-gray-700">
                <th className="pb-2 font-medium text-gray-600 dark:text-gray-300">Seller</th>
                <th className="pb-2 font-medium text-gray-600 dark:text-gray-300 text-right">Bid Amount ($)</th>
                {auctionSubtype === "sealed" && (
                  <th className="pb-2 font-medium text-gray-600 dark:text-gray-300 text-center">Items</th>
                )}
                {auctionSubtype === "sealed" && (
                  <th className="pb-2 font-medium text-gray-600 dark:text-gray-300 text-center">Documents</th>
                )}
                <th className="pb-2 font-medium text-gray-600 dark:text-gray-300 text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              {uniqueBids.map((bid) => (
                <React.Fragment key={bid.id}>
                  <tr className="border-b last:border-0 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="py-3 dark:text-gray-100">
                      {bid.profile?.fname} {bid.profile?.lname}
                    </td>
                    <td className="py-3 text-right font-semibold text-green-700 dark:text-green-400">
                      {bid.amount.toLocaleString()}
                    </td>
                    {auctionSubtype === "sealed" && (
                      <td className="py-3 text-center">
                        {biddingFormat === 2 && bid.item_value ? (
                          <button
                            onClick={() => setExpandedBidId(expandedBidId === bid.id ? null : bid.id)}
                            className="text-xs text-blue-600 hover:underline flex items-center justify-center gap-1 mx-auto"
                          >
                            {expandedBidId === bid.id ? "Hide Details" : "View Details"}
                          </button>
                        ) : (
                          <span className="text-gray-400 text-xs">-</span>
                        )}
                      </td>
                    )}
                    {auctionSubtype === "sealed" && (
                      <td className="py-3 text-center">
                        <div className="flex justify-center gap-2">
                          {bid.productdocuments && bid.productdocuments.length > 0 ? (
                            bid.productdocuments.map((doc, idx) => (
                              <a
                                key={doc.id || idx}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View Document"
                                className="p-1 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded transition-colors text-blue-600"
                              >
                                <FileText className="w-4 h-4" />
                              </a>
                            ))
                          ) : (
                            <span className="text-gray-400 text-xs">-</span>
                          )}
                        </div>
                      </td>
                    )}
                    <td className="py-3 text-right text-gray-500 text-xs">
                      {new Date(bid.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                  </tr>
                  {expandedBidId === bid.id && bid.item_value && (
                    <tr className="bg-blue-50/30 dark:bg-blue-900/10">
                      <td colSpan={5} className="p-4">
                        <div className="rounded-lg border border-blue-100 dark:border-blue-900/30 overflow-hidden shadow-sm bg-white dark:bg-gray-800">
                          <table className="w-full text-xs text-left">
                            <thead className="bg-blue-100/50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 font-semibold">
                              <tr>
                                <th className="px-3 py-2">Item Name</th>
                                <th className="px-3 py-2">Description</th>
                                <th className="px-3 py-2">Unit</th>
                                <th className="px-3 py-2 text-right">Qty</th>
                                <th className="px-3 py-2 text-right">Price</th>
                                <th className="px-3 py-2 text-right">Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {bid.item_value.map((item: any, itemIdx: number) => (
                                <tr key={item.id || itemIdx} className="border-t border-blue-50 dark:border-blue-900/20">
                                  <td className="px-3 py-2 font-medium">{item.item}</td>
                                  <td className="px-3 py-2 text-gray-500">{item.description}</td>
                                  <td className="px-3 py-2">{item.unit}</td>
                                  <td className="px-3 py-2 text-right">{item.quantity}</td>
                                  <td className="px-3 py-2 text-right">${item.price?.toLocaleString()}</td>
                                  <td className="px-3 py-2 text-right font-semibold">${item.total?.toLocaleString()}</td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot className="bg-gray-50 dark:bg-gray-900/50 font-bold border-t border-blue-100 dark:border-blue-900/30">
                              <tr>
                                <td colSpan={5} className="px-3 py-2 text-right">Total Bid Amount:</td>
                                <td className="px-3 py-2 text-right text-blue-700 dark:text-blue-400">
                                  ${bid.amount.toLocaleString()}
                                </td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

