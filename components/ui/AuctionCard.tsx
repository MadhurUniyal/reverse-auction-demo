"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import {
  Clock,
  Users,
  Facebook,
  Instagram,
  Twitter,
  CalendarPlus,
  Calendar,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Eye,
  Share2,
  Timer,
  Hourglass,
  CircleStop,
  PersonStanding,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type AuctionItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  auctiontype: "forward" | "reverse";
  status: "live" | "upcoming" | "closed";
  location: string;
  productname: string;
  fname: string;
  role: string;
  featured?: boolean;
  startprice: number;
  verified?: boolean;
  currentBid?: number;
  timeLeft?: string;
  bidders?: number;
  seller?: string;
  rating?: number;
  targetPrice?: number;
  bidincrementtype?: "fixed" | "percentage";
  minimumincrement?: number;
  deadline?: string;
  proposals?: number;
  buyer?: string;
  currency?: string;
  startingBid?: number;
  buy_now_price?: number;
  startsIn?: string;
  finalBid?: number;
  ended?: boolean;
  endedAgo?: string;
  winner?: string;
  views?: number;
  percent?: number;
  bidder_count?: number;
  watchers?: number;
  productimages?: string[];
  productdocuments?: string[];
  createdat?: string;
  auctionsubtype?: string;
  scheduledstart?: string;
  auctionduration?: { days?: number; hours?: number; minutes?: number };
  product_heromsg?: string;
  sub_handle?: string;
};

function LiveTimer({ time }: { time: string }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    function update() {
      const end = new Date(time);
      const now = new Date();
      const diff = Math.max(0, end.getTime() - now.getTime());
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${hours > 0 ? hours + "h " : ""}${minutes}m ${seconds}s`);
    }
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [time]);

  return (
    <span className="font-semibold text-red-600 flex items-center gap-1">
      <Clock className="h-3 w-3" />
      {timeLeft}
    </span>
  );
}

function formatDateTime(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };
  return date.toLocaleString("en-US", options);
}

function getEndDate(
  start: Date,
  duration: { days?: number; hours?: number; minutes?: number },
) {
  const end = new Date(start);
  if (duration.days) end.setDate(end.getDate() + duration.days);
  if (duration.hours) end.setHours(end.getHours() + duration.hours);
  if (duration.minutes) end.setMinutes(end.getMinutes() + duration.minutes);
  return end;
}

export const AuctionCard = ({
  auction,
  onCategoryClick,
}: {
  auction: AuctionItem;
  onCategoryClick?: (category: string) => void;
}) => {
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const currencySymbols: { [key: string]: string } = {
    USD: "$",
    INR: "₹",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CAD: "CA$",
    AUD: "A$",
  };
  const currencySymbol = auction.currency
    ? (currencySymbols[auction.currency] ?? "")
    : "";

  // Filter to get only images for the carousel
  const imagesOnly = useMemo(() => {
    return (auction.productimages || []).filter((url) => {
      const ext = url.split(".").pop()?.toLowerCase();
      return !["mp4", "webm", "ogg", "mov"].includes(ext || "");
    });
  }, [auction.productimages]);

  useEffect(() => {
    if (imagesOnly && imagesOnly.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) =>
          prev === imagesOnly.length - 1 ? 0 : prev + 1,
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [imagesOnly]);

  const currentImage = useMemo(() => {
    return imagesOnly.length
      ? imagesOnly[currentImageIndex]
      : auction.image || "/placeholder.svg";
  }, [imagesOnly, currentImageIndex, auction.image]);

  const auctionPath =
    auction.auctiontype === "reverse"
      ? `/auctions/reverse/${auction.id}`
      : `/auctions/${auction.id}`;

  return (
    <Card className="flex flex-col justify-between h-full overflow-hidden border border-gray-200 bg-white dark:bg-gray-800 hover:shadow-xl transition-all duration-300 group relative">
      {/* Image Section with consistent aspect ratio */}
      <div className="relative w-full aspect-[4/3] group overflow-hidden rounded-t">
        {/* Subtype Badge */}
        <div className="absolute top-0 left-0 bg-slate-900 bg-opacity-80 text-white text-[12px] px-2 py-1 rounded z-20">
          {auction.auctionsubtype
            ? auction.auctionsubtype.charAt(0).toUpperCase() +
              auction.auctionsubtype.slice(1)
            : ""}
        </div>

        {/* Status Badge */}
        <div className="absolute top-2 right-2 z-20">
          {auction.status === "live" && (
            <Badge className="bg-green-500 text-white animate-pulse flex items-center gap-1">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              LIVE
            </Badge>
          )}
          {auction.status === "upcoming" && (
            <Badge className="bg-blue-500 text-white flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              UPCOMING
            </Badge>
          )}
          {auction.status === "closed" && (
            <Badge className="bg-gray-500 text-white flex items-center gap-1">
              <CheckCircle className="h-3 w-3" />
              CLOSED
            </Badge>
          )}
        </div>

        {/* Type Badge */}
        <div className="absolute bottom-2 left-2 z-20">
          <Badge
            variant="secondary"
            className="flex items-center gap-1 bg-white/90 backdrop-blur-sm"
          >
            {auction.auctiontype === "forward" ? (
              <TrendingUp className="h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-blue-500" />
            )}
            {auction.auctiontype === "forward" ? "Selling" : "Buying"}
          </Badge>
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-2 right-2 flex gap-1 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <Button
            size="sm"
            variant="secondary"
            className="h-8 w-8 p-0 bg-white/90 flex items-center justify-center"
            onClick={() => setShowShareMenu(!showShareMenu)}
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        {showShareMenu && (
          <div className="absolute bottom-12 right-2 bg-white border shadow-lg rounded-md p-2 z-30 flex gap-3">
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://yourdomain.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="w-5 h-5 text-blue-600 hover:scale-110 transition" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-5 h-5 text-pink-500 hover:scale-110 transition" />
            </a>
            <a
              href="https://twitter.com/intent/tweet?url=https://yourdomain.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="w-5 h-5 text-blue-400 hover:scale-110 transition" />
            </a>
          </div>
        )}
        <div className="absolute bottom-2 right-2 flex gap-1 group-hover:opacity-100 transition-opacity duration-300 z-20">
          {/* Calendar Button */}
          <Button
            size="sm"
            variant="secondary"
            className="h-8 w-8 p-0 bg-white/90 flex items-center justify-center"
            onClick={() => {
              window.open(
                `https://www.google.com/calendar/render?action=TEMPLATE&text=Auction+Event&dates=20250711T180000Z/20250711T190000Z&details=Join+the+auction+at+https://yourdomain.com&location=https://yourdomain.com`,
                "_blank",
              );
            }}
          >
            <CalendarPlus className="h-4 w-4 text-green-600" />
          </Button>

          {/* Share Button */}
          <Button
            size="sm"
            variant="secondary"
            className="h-8 w-8 p-0 bg-white/90 flex items-center justify-center"
            onClick={() => setShowShareMenu(!showShareMenu)}
          >
            <Share2 className="h-4 w-4" />
          </Button>
        </div>

        {showShareMenu && (
          <div className="absolute bottom-12 right-2 bg-white border shadow-lg rounded-md p-2 z-30 flex gap-3">
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://yourdomain.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="w-5 h-5 text-blue-600 hover:scale-110 transition" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="w-5 h-5 text-pink-500 hover:scale-110 transition" />
            </a>
            <a
              href="https://twitter.com/intent/tweet?url=https://yourdomain.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="w-5 h-5 text-blue-400 hover:scale-110 transition" />
            </a>
          </div>
        )}

        {/* Image */}
        <Link href={auctionPath} className="block h-full w-full">
          <Image
            src={currentImage}
            alt={auction.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
          />
        </Link>
      </div>

      {/* Card Content */}
      <CardContent className="flex flex-col justify-between flex-grow p-4">
        {/* Top Info */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-xs cursor-pointer hover:bg-blue-100 transition"
              onClick={() => onCategoryClick?.(auction.category)}
            >
              {auction.category}
            </Badge>
            {auction.verified && (
              <Badge
                variant="outline"
                className="text-xs text-green-600 border-green-200"
              >
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </Badge>
            )}
          </div>
        </div>
        {/* Title */}
        <h3 className="font-semibold mb-2 text-sm line-clamp-2 min-h-[40px] group-hover:text-brand-600 transition-colors">
          {auction.title}
        </h3>

        {auction.auctiontype === "forward" && (
          <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1 mb-2">
            {/* Seller Row */}
            {auction.fname && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <PersonStanding className="w-3 h-3 text-green-500" />
                  <span className="font-medium">Seller:</span>
                </div>
                <span className="font-medium">{auction.fname}</span>
              </div>
            )}
          </div>
        )}
        {auction.auctiontype === "reverse" && (
          <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1 mb-2">
            {/* Seller Row */}
            {auction.fname && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <PersonStanding className="w-3 h-3 text-green-500" />
                  <span className="font-medium">Buyer:</span>
                </div>
                <span className="font-medium">{auction.fname}</span>
              </div>
            )}
          </div>
        )}

        {/* Timings */}
        {auction.scheduledstart && auction.auctionduration && (
          <div className="text-xs text-gray-600 dark:text-gray-300 space-y-1 mb-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Timer className="w-[12px] h[12px] text-green-500" />
                <span className="font-medium">Starts:</span>
              </div>
              <span>{formatDateTime(new Date(auction.scheduledstart))}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <CircleStop className="w-[11px] h-[11px] text-red-500" />
                <span className="font-medium">Ends:</span>
              </div>
              <span>
                {formatDateTime(
                  getEndDate(
                    new Date(auction.scheduledstart),
                    auction.auctionduration,
                  ),
                )}
              </span>
            </div>
          </div>
        )}

        {/* Timers / Bidders / Watchers */}
        <div className="space-y-2 mb-3">
          {auction.status === "live" && auction.timeLeft && (
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Hourglass className="w-3 h-3 text-red-500" />
                <span className="text-xs text-gray-600 font-medium">
                  Ends In:
                </span>
              </div>
              <LiveTimer time={auction.timeLeft} />
            </div>
          )}

          {auction.status === "upcoming" && auction.startsIn && (
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600 ml-[2.5px]">
                Starts In
              </span>
              <LiveTimer time={auction.startsIn} />
            </div>
          )}

          {auction.watchers && (
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600 ml-[2.5px]">Watching</span>
              <span className="font-semibold flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {auction.watchers}
              </span>
            </div>
          )}
        </div>

        {/* Forward-specific details */}
        {auction.auctiontype === "forward" && (
          <>
            {(auction.status === "live" || auction.status === "upcoming") &&
              auction.startingBid !== undefined && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                    Starting Bid:
                  </span>
                  <span className="font-bold text-green-600">
                    {currencySymbol}
                    {auction.startingBid.toLocaleString()}
                  </span>
                </div>
              )}

            {isLoggedIn && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-gray-600 dark:text-gray-300">
                    Min Bid Increment:
                  </span>
                </div>
                <span className="font-semibold text-base text-gray-700 dark:text-gray-100 text-sm">
                  {currencySymbol}
                  {auction.bidincrementtype === "percentage" &&
                  auction.percent &&
                  auction.currentBid
                    ? (
                        auction.currentBid *
                        (auction.percent / 100)
                      ).toLocaleString()
                    : auction.minimumincrement?.toLocaleString() || "0"}
                </span>
              </div>
            )}

            {auction.status === "live" &&
              auction.auctionsubtype !== "sealed" &&
              auction.auctionsubtype !== "silent" &&
              auction.currentBid !== undefined && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                    Current Bid:
                  </span>
                  <span
                    className={`font-bold text-base ${
                      auction.bidder_count && auction.bidder_count > 0
                        ? "text-blue-600"
                        : "text-xs text-gray-500"
                    }`}
                  >
                    {auction.bidder_count && auction.bidder_count > 0
                      ? `${currencySymbol}${auction.currentBid.toLocaleString()}`
                      : "No bids placed"}
                  </span>
                </div>
              )}

            <div className="mt-[0px]">
              {auction.status == "live" &&
                (auction.auctionsubtype === "sealed" ||
                  auction.auctionsubtype === "silent") && (
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                    Bids are confidential until opening
                  </span>
                )}
            </div>
            {auction.status === "live" && auction.buy_now_price && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                  Buy Now Price:
                </span>
                <span className="font-bold text-yellow-500">
                  {currencySymbol}
                  {auction.buy_now_price}
                </span>
              </div>
            )}

            {(auction.status === "live" || auction.status === "closed") &&
              auction.bidders !== undefined && (
                <div className="flex mt-auto justify-between items-center">
                  <span className="text-xs text-gray-600 ml-[2.5px]">
                    Bidders count:
                  </span>
                  <span className="font-semibold flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {auction.bidder_count}
                  </span>
                </div>
              )}
          </>
        )}
        {/* Reverse-specific details */}
        {auction.auctiontype === "reverse" && (
          <>
            {(auction.status === "live" || auction.status === "upcoming") &&
              auction.startingBid !== undefined &&
              auction.auctionsubtype !== "sealed" && (
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                    Starting Bid:
                  </span>
                  <span className="font-bold text-green-600">
                    {currencySymbol}
                    {auction.startingBid.toLocaleString()}
                  </span>
                </div>
              )}
            {isLoggedIn && auction.auctionsubtype !== "sealed" && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-gray-600 dark:text-gray-300">
                    Min Bid Decrement:
                  </span>
                </div>
                <span className="font-semibold text-base text-gray-700 dark:text-gray-100 text-sm">
                  {currencySymbol}
                  {auction.bidincrementtype === "percentage" &&
                  auction.percent &&
                  auction.currentBid
                    ? (
                        auction.currentBid *
                        (auction.percent / 100)
                      ).toLocaleString()
                    : auction.minimumincrement?.toLocaleString() || "0"}
                </span>
              </div>
            )}
            <div className="mb-1 mt-[0px]">
              {auction.status == "live" &&
                (auction.auctionsubtype === "sealed" ||
                  auction.auctionsubtype === "silent") && (
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] pb-2">
                    Bids are confidential until opening
                  </span>
                )}
            </div>
            {auction.status === "live" &&
              auction.auctionsubtype !== "sealed" && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px]">
                    Current Bid:
                  </span>
                  {(auction.bidder_count || 0) > 0 ? (
                    <span className="font-bold text-blue-600">
                      {currencySymbol}
                      {auction.currentBid?.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-500">
                      No Bids Placed
                    </span>
                  )}
                </div>
              )}

            {(auction.status === "live" || auction.status === "closed") &&
              auction.bidders !== undefined && (
                <div className="flex mt-auto justify-between items-center">
                  <span className="text-xs text-gray-600 ml-[2.5px]">
                    Bidders count:
                  </span>
                  <span className="font-semibold flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {auction.bidder_count}
                  </span>
                </div>
              )}
          </>
        )}

        {/* Winner */}
        {auction.status === "closed" && auction.winner && (
          <div className="flex justify-between items-center text-xs mb-3 p-2 bg-green-50 rounded">
            <span className="text-gray-600">Winner</span>
            <span className="font-semibold text-green-600">
              {auction.winner}
            </span>
          </div>
        )}

        {/* Button at the bottom */}
        <div className="mt-auto pt-3">
          <Button
            className="h-11 w-full rounded-full border border-neutral-900 bg-transparent px-6 text-sm font-semibold text-neutral-900 shadow-none transition-all duration-300 hover:bg-neutral-900/5 dark:border-white dark:text-white dark:hover:bg-white/10"
            size="sm"
            asChild
          >
            <Link href={auctionPath}>
              {user?.role === "seller" && isLoggedIn
                ? // Seller logged in
                  auction.auctiontype === "reverse"
                  ? "View & Bid" // special case for reverse auctions
                  : auction.status === "live"
                    ? "View"
                    : auction.status === "closed"
                      ? "Auction Summary"
                      : "View Auction"
                : user?.role === "buyer" && isLoggedIn
                  ? // Buyer logged in
                    auction.auctiontype === "reverse"
                    ? "View" // always "View" for reverse auctions
                    : auction.status === "live"
                      ? "View & Bid"
                      : auction.status === "closed"
                        ? "Auction Summary"
                        : "View Auction"
                  : // Not logged in
                    "View Auction"}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
