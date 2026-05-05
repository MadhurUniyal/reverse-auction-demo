"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TagIcon, Package, Send, FileText } from "lucide-react";

interface SellerItemBid {
  id: string;
  item: string;
  description: string;
  unit: string;
  quantity: number;
  price: number;
  total: number;
}

interface UploadedFile {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
  file: File;
}

interface UploadedDocument {
  name: string;
  files: UploadedFile[] | null;
}

interface ItemWiseBiddingProposalProps {
  sellerItemBids: SellerItemBid[];
  setSellerItemBids: React.Dispatch<React.SetStateAction<SellerItemBid[]>>;
  currencySymbol: string;
  isButtonDisabled: boolean;
  isAuctionNotStarted: boolean;
  isAuctionEnded: boolean;
  bidError: string;
  setBidAmount: (val: string) => void;
  handlePlaceBid: (optionalAmount?: string) => void;
  auction: any;
  userId: string;
  uploadedDocuments: UploadedDocument[];
  handleDocumentUpload: (index: number, files: UploadedFile[] | null) => void;
  handleImageUpload: (files: UploadedFile[]) => void;
  setUploadedImages: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
  uploadedImages: UploadedFile[];
  DragDropUploadComponent: React.ComponentType<any>;
  submittedDocuments?: { id: string; url: string; name?: string }[];
  title?: string;
  hideDocumentRequirements?: boolean;
}

export default function ItemWiseBiddingProposal({
  sellerItemBids,
  setSellerItemBids,
  currencySymbol,
  isButtonDisabled,
  isAuctionNotStarted,
  isAuctionEnded,
  bidError,
  setBidAmount,
  handlePlaceBid,
  auction,
  userId,
  uploadedDocuments,
  handleDocumentUpload,
  handleImageUpload,
  setUploadedImages,
  uploadedImages,
  DragDropUploadComponent,
  submittedDocuments = [],
  title,
  hideDocumentRequirements = false,
}: ItemWiseBiddingProposalProps) {
  return (
    <div className="mt-6">
      <Card className="border-0 overflow-hidden">
        <div className="px-3 py-2 text-black flex items-center gap-2">
          <TagIcon className="w-3.5 h-3.5 text-blue-500" />
          <h2 className="tracking-wide text-lg font-bold mb-2">
            {title || (auction?.participants?.includes(userId) ? "My Proposal" : "Item-Wise Bidding")}
          </h2>
        </div>
        <CardContent className="p-0">
          <table className="w-full text-left text-xs text-gray-700 dark:text-gray-300">
            <thead className="bg-gray-50 dark:bg-gray-800 uppercase text-[10px] font-semibold
             text-gray-600 dark:text-gray-400 border-b border-gray-200">
              <tr>
                <th className="px-2 py-2">Item</th>
                <th className="px-2 py-2">Desc</th>
                <th className="px-2 py-2">Unit</th>
                <th className="px-2 py-2">Qty</th>
                <th className="px-2 py-2 w-24">Price/Qty</th>
                <th className="px-2 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {sellerItemBids.map((bid, index) => (
                <tr key={bid.id} className="hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors">
                  <td className="px-2 py-2 font-medium text-gray-900 dark:text-white text-xs">{bid.item}</td>
                  <td className="px-2 py-2 text-gray-500 text-xs truncate max-w-[80px]" title={bid.description}>{bid.description}</td>
                  <td className="px-2 py-2">
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-800">
                      {bid.unit}
                    </span>
                  </td>
                  <td className="px-2 py-2 font-semibold text-xs">{bid.quantity}</td>
                  <td className="px-2 py-2">
                    <div className="relative rounded-md shadow-sm">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2">
                        <span className="text-gray-500 text-xs">{currencySymbol}</span>
                      </div>
                      <Input
                        type="number"
                        min="0"
                        className="block w-full rounded-md border-gray-300 pl-5 text-xs h-7 focus:border-blue-500 focus:ring-blue-500"
                        value={bid.price || ""}
                        placeholder="0.00"
                        disabled={auction?.auctionsubtype === "sealed" && auction?.participants?.includes(userId ?? "")}
                        onChange={(e) => {
                          let val = Number(e.target.value);
                          if (isNaN(val) || val < 0) val = 0;
                          
                          setSellerItemBids((prev) => {
                            const newBids = [...prev];
                            newBids[index].price = val;
                            newBids[index].total = val * newBids[index].quantity;
                            
                            const newTotal = newBids.reduce((acc, curr) => acc + curr.total, 0);
                            setBidAmount(newTotal.toString());
                            return newBids;
                          });
                        }}
                      />
                    </div>
                  </td>
                  <td className="px-2 py-2 text-right font-bold text-xs text-gray-900 dark:text-white">
                    {currencySymbol}{(bid.total || 0).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Document Upload for Item-Wise Bidding */}
          {!hideDocumentRequirements && auction.requireddocuments && 
           auction?.auctionsubtype !== "standard" && 
           auction?.auctionsubtype !== "ranked" && 
           !(auction?.auctionsubtype === "sealed" && auction?.participants?.includes(userId ?? "")) && (
            <div className="px-3 py-4 bg-gray-50/50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                 <Package className="w-4 h-4 text-indigo-500" />
                 Required Documents
              </h3>
              <DragDropUploadComponent
                onDocumentUpload={handleDocumentUpload} 
                onImageUpload={handleImageUpload}
                setUploadedImages={setUploadedImages}
                requiredDocuments={(() => {
                  let docs: { name: string }[] = [];
                  if (typeof auction.requireddocuments === "string") {
                    try {
                      docs = JSON.parse(auction.requireddocuments);
                    } catch {
                      docs = [];
                    }
                  } else if (Array.isArray(auction.requireddocuments)) {
                    docs = auction.requireddocuments;
                  }
                  return docs;
                })()}
                uploadedDocuments={uploadedDocuments}
                uploadedImages={uploadedImages}
              />
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-center p-3 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col gap-1 w-full md:w-auto mb-4 md:mb-0">
                 {(!isAuctionNotStarted || !isAuctionEnded) && bidError && (
                  <p className="text-xs font-medium text-red-600 flex items-center gap-1">
                     {bidError}
                  </p>
                )}
                {(isAuctionNotStarted || isAuctionEnded) && (
                  <p className="text-xs font-medium text-red-600">
                    {isAuctionNotStarted
                      ? "Auction has not started yet"
                      : "Auction has ended"}
                  </p>
                )}
                {!hideDocumentRequirements && !(auction?.auctionsubtype === "standard" || auction?.auctionsubtype === "ranked") && 
                  !uploadedDocuments.some(
                    (doc) => doc.files && doc.files.length > 0
                  ) &&
                  !auction?.participants?.includes(userId ?? "") && (
                    <p className="text-xs font-medium text-amber-600 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                      Upload all required documents to enable submission.
                    </p>
                  )}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto justify-end">
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-white uppercase tracking-wide font-semibold mb-0.5">Grand Total</p>
                <div className="text-base font-bold text-black dark:text-white">
                  {currencySymbol} {sellerItemBids.reduce((acc, curr) => acc + (curr.total || 0), 0).toLocaleString()}
                </div>
              </div>
              {!(auction?.auctionsubtype === "sealed" && auction?.participants?.includes(userId ?? "")) && (
              <Button
                size="sm"
                className="transition-smooth hover-lift transform-3d px-4 py-2 text-xs font-bold shadow-xl shadow-blue-500/20"
                onClick={() => {
                  const newTotal = sellerItemBids.reduce((acc, curr) => acc + (curr.total || 0), 0);
                  setBidAmount(newTotal.toString());
                  handlePlaceBid(newTotal.toString());
                }}
                disabled={sellerItemBids.reduce((acc, curr) => acc + (curr.total || 0), 0) === 0 || isButtonDisabled}
              >
                <Send className="w-3 h-3 mr-1" />
                {auction?.auctionsubtype === "standard" || auction?.auctionsubtype === "ranked"
                  ? "Place Bid"
                  : "Submit Proposal"}
              </Button>
              )}
            </div>
          </div>

          {/* Display Submitted Documents if any */}
          {submittedDocuments && submittedDocuments.length > 0 && (
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-blue-50/30 dark:bg-blue-900/10">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" />
                Submitted Documents
              </h3>
              <div className="flex flex-wrap gap-2">
                {submittedDocuments.map((doc, idx) => {
                  const fileName = doc.name || decodeURIComponent(doc.url.split("/").pop() || `Document ${idx + 1}`);
                  const trimmedName = fileName.includes("_")
                    ? fileName.split("_").slice(1).join("_")
                    : fileName;

                  return (
                    <a
                      key={doc.id || idx}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm group"
                    >
                      <FileText className="w-3.5 h-3.5 text-blue-500 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {trimmedName}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
