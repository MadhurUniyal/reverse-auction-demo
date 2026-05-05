"use client";
import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface SellerSidebarProps {
  selectedMode: string | undefined;
  selectedSection: string;
  onSelectSection: (section: any) => void;
  onSelectManageAuctionTab: (tab: any) => void;
  manageAuctionReverseTab: string;
  onSelectManageAuctionReverseTab: (tab: any) => void;
  forwardAuctionCount: number;
  reverseAuctionCount: number;
  awardedAuctionCount: number;
  lostAuctionCount: number;
}

export const SellerSidebar: React.FC<SellerSidebarProps> = ({
  selectedMode,
  selectedSection,
  onSelectSection,
  onSelectManageAuctionTab,
  manageAuctionReverseTab,
  onSelectManageAuctionReverseTab,
  forwardAuctionCount,
  reverseAuctionCount,
  awardedAuctionCount,
  lostAuctionCount,
}) => {
  if (
    selectedMode !== "forward" &&
    selectedMode !== "reverse" &&
    selectedMode !== "marketplace"
  )
    return null;

  return (
    <div className="lg:w-80 w-full flex flex-col gap-4 flex-shrink-0">
      {(selectedMode === "reverse" || selectedMode === "marketplace") && (
        <>
          <div
            onClick={() => {
              onSelectSection("reverseAuction");
              onSelectManageAuctionReverseTab("active");
            }}
            className={`cursor-pointer transition-all p-4 rounded-2xl border ${
              selectedSection === "reverseAuction" &&
              manageAuctionReverseTab === "active"
                ? "bg-gray-800 text-white border border-gray-800 dark:bg-[#2D3748] dark:border-[#2D3748]"
                : "bg-white text-gray-900 border-gray-300 hover:border-gray-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingDown
                className={`h-5 w-5 ${
                  selectedSection === "reverseAuction" &&
                  manageAuctionReverseTab === "active"
                    ? "text-white"
                    : "text-orange-400"
                }`}
              />
              <span className="text-sm font-bold uppercase tracking-wider">
                Active Bids
              </span>
            </div>
            <div className="mt-3 text-3xl font-black">{reverseAuctionCount}</div>
          </div>

          <div
            onClick={() => {
              onSelectSection("reverseAuction");
              onSelectManageAuctionReverseTab("won");
            }}
            className={`cursor-pointer transition-all p-4 rounded-2xl border ${
              selectedSection === "reverseAuction" &&
              manageAuctionReverseTab === "won"
                ? "bg-gray-800 text-white border border-gray-800 dark:bg-[#2D3748] dark:border-[#2D3748]"
                : "bg-white text-gray-900 border-gray-300 hover:border-gray-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingDown
                className={`h-5 w-5 ${
                  selectedSection === "reverseAuction" &&
                  manageAuctionReverseTab === "won"
                    ? "text-white"
                    : "text-orange-400"
                }`}
              />
              <span className="text-sm font-bold uppercase tracking-wider">
                Won Auctions
              </span>
            </div>
            <div className="mt-3 text-3xl font-black">{awardedAuctionCount}</div>
          </div>

          <div
            onClick={() => {
              onSelectSection("reverseAuction");
              onSelectManageAuctionReverseTab("lost");
            }}
            className={`cursor-pointer transition-all p-4 rounded-2xl border ${
              selectedSection === "reverseAuction" &&
              manageAuctionReverseTab === "lost"
                ? "bg-gray-800 text-white border border-gray-800 dark:bg-[#2D3748] dark:border-[#2D3748]"
                : "bg-white text-gray-900 border-gray-300 hover:border-gray-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
            }`}
          >
            <div className="flex items-center gap-2">
              <TrendingDown
                className={`h-5 w-5 ${
                  selectedSection === "reverseAuction" &&
                  manageAuctionReverseTab === "lost"
                    ? "text-white"
                    : "text-orange-400"
                }`}
              />
              <span className="text-sm font-bold uppercase tracking-wider">
                Lost Auctions
              </span>
            </div>
            <div className="mt-3 text-3xl font-black">{lostAuctionCount}</div>
          </div>
        </>
      )}

      {(selectedMode === "forward" || selectedMode === "marketplace") && (
        <div
          onClick={() => {
            onSelectSection("manageAuction");
            onSelectManageAuctionTab("live");
          }}
          className={`cursor-pointer transition-all p-5 rounded-2xl border ${
            selectedSection === "manageAuction"
              ? "bg-gray-800 text-white border border-gray-800 dark:bg-[#2D3748] dark:border-[#2D3748]"
              : "bg-white text-gray-900 border-gray-300 hover:border-gray-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
          }`}
        >
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp
              className={`h-7 w-7 ${
                selectedSection === "manageAuction"
                  ? "text-white"
                  : "text-orange-400"
              }`}
            />
            <span className="text-sm font-bold uppercase tracking-wider">
              Forward Auctions
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-5xl font-black">{forwardAuctionCount}</span>
            <p
              className={`text-[11px] leading-tight font-medium ${
                selectedSection === "manageAuction"
                  ? "text-gray-300"
                  : "text-gray-500 dark:text-[#A0AEC0]"
              }`}
            >
              Auctions,
              <br />I have created
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
