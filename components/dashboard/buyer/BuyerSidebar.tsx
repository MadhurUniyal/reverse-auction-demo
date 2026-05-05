"use client";
import React from "react";
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Settings,
  User,
} from "lucide-react";

interface BuyerSidebarProps {
  selectedMode: string | undefined;
  selectedSection: string;
  onSelectSection: (section: any) => void;
  onSelectReverseTab: (tab: any) => void;
  onSelectForwardTab: (tab: any) => void;
  activeForwardAuctionCount: number;
  wonAuctionCount: number;
  reverseAuctionCount: number;
  buyNowCount: number;
}

export const BuyerSidebar: React.FC<BuyerSidebarProps> = ({
  selectedMode,
  selectedSection,
  onSelectSection,
  onSelectReverseTab,
  onSelectForwardTab,
  activeForwardAuctionCount,
  wonAuctionCount,
  reverseAuctionCount,
  buyNowCount,
}) => {
  return (
    <div className="lg:w-80 w-full flex flex-col gap-4 flex-shrink-0">
      {/* Conditionally show Forward Auctions in Forward or Marketplace Mode */}
      {(selectedMode === "forward" || selectedMode === "marketplace") && (
        <div
          onClick={() => {
            onSelectSection("forwardAuctions");
            onSelectForwardTab("active");
          }}
          className={`cursor-pointer transition-all p-5 rounded-2xl border ${
            selectedSection === "forwardAuctions"
              ? "bg-[#131eba] text-white border border-[#131eba] dark:bg-[#1E3A8A] dark:border-[#1E3A8A]"
              : "bg-white text-gray-900 border-blue-300 hover:border-blue-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
          }`}
        >
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp
              className={`h-7 w-7 ${
                selectedSection === "forwardAuctions"
                  ? "text-white"
                  : "text-orange-400"
              }`}
            />
            <span className="text-sm font-bold uppercase tracking-wider">
              Forward Auctions
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-5xl font-black">
              {activeForwardAuctionCount}
            </span>
            <p
              className={`text-[11px] leading-tight font-medium ${
                selectedSection === "forwardAuctions"
                  ? "text-blue-100"
                  : "text-gray-500 dark:text-[#A0AEC0]"
              }`}
            >
              Auction bids,
              <br />I have placed
            </p>
          </div>
        </div>
      )}

      {/* Conditionally show Reverse Auctions in Reverse or Marketplace Mode */}
      {(selectedMode === "reverse" || selectedMode === "marketplace") && (
        <div
          onClick={() => {
            onSelectSection("reverseAuctions");
            onSelectReverseTab("live");
          }}
          className={`cursor-pointer transition-all p-5 rounded-2xl border ${
            selectedSection === "reverseAuctions"
              ? "bg-[#131eba] text-white border border-[#131eba] dark:bg-[#1E3A8A] dark:border-[#1E3A8A]"
              : "bg-white text-gray-900 border-blue-300 hover:border-blue-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
          }`}
        >
          <div className="flex items-center gap-2 mb-5">
            <TrendingDown
              className={`h-7 w-7 ${
                selectedSection === "reverseAuctions"
                  ? "text-white"
                  : "text-orange-400"
              }`}
            />
            <span className="text-sm font-bold uppercase tracking-wider">
              Reverse Auctions
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-5xl font-black">{reverseAuctionCount}</span>
            <p
              className={`text-[11px] leading-tight font-medium ${
                selectedSection === "reverseAuctions"
                  ? "text-blue-100"
                  : "text-gray-500 dark:text-[#A0AEC0]"
              }`}
            >
              Auctions,
              <br />I have created
            </p>
          </div>
        </div>
      )}

      {/* Buy Now Products Card - Always visible */}
      <div
        onClick={() => onSelectSection("buyNow")}
        className={`cursor-pointer transition-all p-5 rounded-2xl border ${
          selectedSection === "buyNow"
            ? "bg-[#131eba] text-white border border-[#131eba] dark:bg-[#1E3A8A] dark:border-[#1E3A8A]"
            : "bg-white text-gray-900 border-blue-300 hover:border-blue-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
        }`}
      >
        <div className="flex items-center gap-2 mb-5">
          <ShoppingBag
            className={`h-6 w-6 ${
              selectedSection === "buyNow" ? "text-white" : "text-orange-400"
            }`}
          />
          <span className="text-sm font-bold uppercase tracking-wider">
            Buy Now Products
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-5xl font-black">{buyNowCount}</span>
          <p
            className={`text-[11px] leading-tight font-medium ${
              selectedSection === "buyNow" ? "text-blue-100" : "text-gray-500 dark:text-[#A0AEC0]"
            }`}
          >
            Products,
            <br />I have purchased
          </p>
        </div>
      </div>

      {/* Won Auctions Card - Visible in Forward/Marketplace */}
      {(selectedMode === "forward" || selectedMode === "marketplace") && (
        <div
          onClick={() => onSelectSection("wonAuctions")}
          className={`cursor-pointer transition-all p-5 rounded-2xl border ${
            selectedSection === "wonAuctions"
              ? "bg-[#131eba] text-white border border-[#131eba] dark:bg-[#1E3A8A] dark:border-[#1E3A8A]"
              : "bg-white text-gray-900 border-blue-300 hover:border-blue-200 hover:shadow-md dark:bg-[#1C252E] dark:text-[#FFFFFF] dark:border-[#2D3748] dark:hover:bg-[#2D3748]"
          }`}
        >
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp
              className={`h-6 w-6 ${
                selectedSection === "wonAuctions"
                  ? "text-white"
                  : "text-orange-400"
              }`}
            />
            <span className="text-sm font-bold uppercase tracking-wider">
              Won Auctions
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-5xl font-black">{wonAuctionCount}</span>
            <p
              className={`text-[11px] leading-tight font-medium ${
                selectedSection === "wonAuctions"
                  ? "text-blue-100"
                  : "text-gray-500 dark:text-[#A0AEC0]"
              }`}
            >
              Auctions,
              <br />I have won
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
