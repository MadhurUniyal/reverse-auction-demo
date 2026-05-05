"use client";
import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/router";
// import { TrendingDown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  Users,
  Search,
  ArrowRightLeft,
  Facebook,
  Instagram,
  Twitter,
  Star,
  CalendarPlus,
  Calendar,
  CheckCircle,
  MapPin,
  Briefcase,
  TrendingUp,
  TrendingDown,
  Filter,
  Grid3X3,
  List,
  SortAsc,
  Eye,
  Heart,
  Share2,
  Share,
  Timer,
  X,
  Hourglass,
  Gavel,
  CircleStop,
  PersonStanding,
  Currency,
  AlertCircle,
  PackageSearch,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type AuctionItem = {
  id: string;
  title: string;
  category: string;
  categoryHandle?: string;
  subcategoryid?: string;
  image: string; // First URL from productimages or placeholder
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
  productimages?: string[]; // Array of Supabase Storage URLs
  productdocuments?: string[]; // Array of Supabase Storage URLs
  createdat?: string; // Added for sorting consistency
  auctionsubtype?: string; // Added to handle sealed auctions
  scheduledstart?: string; // <-- match what comes from the DB
  auctionduration?: { days?: number; hours?: number; minutes?: number };
};

const categories = [{ value: "all", label: "Category" }];

type SubcategoryOption = {
  value: string;
  label: string;
};

const subtypes = [
  { value: "all", label: "Auction Style" },
  { value: "sealed", label: "Sealed" },
  { value: "silent", label: "Silent" },
  { value: "dutch", label: "Dutch" },
  { value: "english", label: "English" },
];
// const auctiontypes = [
//   { value: "all", label: "Auction Type" },
//   { value: "forward", label: "Forward Auctions" },
//   { value: "reverse", label: "Reverse Auctions" },
// ];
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
    // Add more if needed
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
  
  // Let Next.js natively optimize the clean Image URL
  const optimizedImage = currentImage;
  const auctionPath =
    auction.auctiontype === "reverse"
      ? `/auctions/reverse/${auction.id}`
      : `/auctions/${auction.id}`;

  return (
    <Card className="flex flex-col justify-between h-full overflow-hidden border border-gray-200 dark:border-[#2D3748]
     bg-white dark:bg-[#1C252E] hover:shadow-xl transition-all duration-300 group relative">
      {/* Featured Badge */}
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
            className="flex items-center gap-1 bg-white/90 backdrop-blur-sm dark:bg-[#1C252E] dark:border dark:border-[#2D3748]"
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
        {/* <div className="relative"> */}
        <div className="absolute bottom-2 right-2 flex gap-1 group-hover:opacity-100 transition-opacity duration-300 z-20  ">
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
            src={optimizedImage}
            alt={auction.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={70}
            loading="lazy"
            className="object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
          />
        </Link>
      </div>

      {/* Card Content */}
      <CardContent className="flex flex-col justify-between flex-grow p-4">
        {/* Top Info */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            {/* <Badge variant="outline" className="text-xs">
                {auction.category}
              </Badge> */}
            <Badge
              variant="outline"
              className="text-xs cursor-pointer hover:bg-blue-100 transition"
              onClick={() =>
                onCategoryClick?.(auction.categoryHandle || auction.category)
              }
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
        <h3 className="font-semibold mb-2 text-sm line-clamp-2 min-h-[40px] group-hover:text-brand-600 group-hover:dark:text-white transition-colors">
          {auction.title}
        </h3>

        {/* Location */}
        {/* <div className="flex items-center gap-1 mb-3 text-xs text-gray-600">
          <MapPin className="h-3 w-3" />
          {auction.location}
         </div> */}
        {/* {auction.auctiontype === "reverse" && (
          <div className="text-xs text-gray-600 dark:text-[#ffff] space-y-1 mb-2">
            {auction.fname && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <PersonStanding className="w-3 h-3 text-green-500" />
                  <span className="font-medium dark:text-[#ffff]">Buyer:</span>
                </div>
                <span className="font-medium dark:text-[#ffff]">{auction.fname}</span>
              </div>
            )}
          </div>
        )} */}
        {/* Timings */}
        {auction.scheduledstart && auction.auctionduration && (
          <div className="text-xs text-gray-600 dark:text-[#ffff] space-y-1 mb-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Timer className="w-[12px] h[12px] text-green-500" />
                <span className="font-medium dark:text-[#ffff]">Starts:</span>
              </div>
              <span className="dark:text-[#ffff]">{formatDateTime(new Date(auction.scheduledstart))}</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <CircleStop className="w-[11px] h-[11px] text-red-500" />
                <span className="font-medium dark:text-[#ffff]">Ends:</span>
              </div>
              <span className="dark:text-[#ffff]">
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
              {/* <span className="text-xs text-gray-600 font-medium">
                  Ends In:
                </span> */}
              <div className="flex items-center gap-1">
                <Hourglass className="w-3 h-3 text-red-500" />
                <span className="text-xs text-gray-600 font-medium dark:text-[#ffff]">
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
            <div className="flex justify-between items-center text-gray-600 dark:text-[#ffff]">
              <span className="text-xs ml-[2.5px]">Watching</span>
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
            {/* sealed and silent   */}
            {(auction.status === "live" || auction.status === "upcoming") &&
              // auction.auctionsubtype !== "sealed" &&
              // auction.auctionsubtype !== "silent" &&
              auction.startingBid !== undefined && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] dark:text-[#ffff]">
                    Starting Bid:
                  </span>
                  <span className="font-bold text-green-600">
                    ₹
                    {auction.startingBid.toLocaleString()}
                  </span>
                </div>
              )}

            {isLoggedIn && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-gray-600 dark:text-[#ffff]">
                    Min Bid Increment:
                  </span>
                </div>
                <span className="font-semibold text-base text-gray-700 dark:text-[#FFFFFF] text-sm">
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
                  <span className="text-xs text-gray-600 dark:text-[#ffff] font-semibold ml-[2.5px]">
                    Current Bid:
                  </span>
                  <span
                    className={`font-bold text-base ${
                      auction.bidder_count && auction.bidder_count > 0
                        ? "text-blue-600"
                        : "text-xs text-gray-500 dark:text-[#ffff]"
                    }`}
                  >
                    {auction.bidder_count && auction.bidder_count > 0
                      ? `${currencySymbol}${auction.currentBid.toLocaleString()}`
                      : "No bids placed"}
                  </span>
                </div>
              )}

            {/* {(auction.auctionsubtype === "sealed" ||
                auction.auctionsubtype === "silent") &&
                auction.status === "live" && (
                  <div className="h-[22px] mb-2" /> // fake current bid spacer
                )} */}
            <div className="mt-[0px]">
              {auction.status == "live" &&
                (auction.auctionsubtype === "sealed" ||
                  auction.auctionsubtype === "silent") && (
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] dark:text-[#ffff]">
                    Bids are confidential until opening
                  </span>
                )}
            </div>
            {auction.status === "live" && auction.buy_now_price && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 dark:text-[#ffff] font-semibold ml-[2.5px]">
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
                  <span className="text-xs text-gray-600 ml-[2.5px] dark:text-[#ffff]">
                    Bidders count:
                  </span>
                  <span className="font-semibold flex items-center gap-1 dark:text-[#ffff]">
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
              // auction.auctionsubtype !== "sealed" &&
              // auction.auctionsubtype !== "silent" &&
              auction.startingBid !== undefined &&
              auction.auctionsubtype !== "sealed" && (
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] dark:text-[#ffff]">
                    Starting Bid:
                  </span>
                  <span className="font-bold text-green-600">
                    ₹
                    {auction.startingBid.toLocaleString()}
                  </span>
                </div>
              )}
            {isLoggedIn && auction.auctionsubtype !== "sealed" && (
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-gray-600 dark:text-[#ffff]">
                    Min Bid Decrement:
                  </span>
                </div>
                <span className="font-semibold text-base text-gray-700 dark:text-[#FFFFFF] text-sm">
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
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] pb-2 dark:text-[#ffff]">
                    Bids are confidential until opening
                  </span>
                )}
            </div>
            {auction.status === "live" &&
              auction.auctionsubtype !== "sealed" && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-600 font-semibold ml-[2.5px] dark:text-[#ffff]">
                    Current Bid:
                  </span>
                  {(auction.bidder_count || 0) > 0 ? (
                    <span className="font-bold text-blue-600">
                      {currencySymbol}
                      {auction.currentBid?.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-500 dark:text-[#ffff]">
                      No Bids Placed
                    </span>
                  )}
                </div>
              )}
            {auction.auctionsubtype === "sealed" && (
              <>
                <div className="invisible">csdc</div>
                <div className="invisible">csdc</div>
                <div className="invisible">csdc</div>
              </>
            )}

            {(auction.status === "live" || auction.status === "closed") &&
              auction.bidders !== undefined && (
                <div className="flex mt-auto justify-between items-center">
                  <span className="text-xs text-gray-600 ml-[2.5px] dark:text-[#ffff]">
                    Bidders count:
                  </span>
                  <span className="font-semibold flex items-center gap-1 dark:text-[#ffff]">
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
            <span className="text-gray-600 dark:text-[#ffff]">Winner</span>
            <span className="font-semibold text-green-600 dark:text-[#ffff]">
              {auction.winner}
            </span>
          </div>
        )}

        {/* Button at the bottom */}
        <div className="mt-auto pt-3">
          <Button
            className="h-[33px] w-full rounded-full border-[2px] border-black bg-transparent px-6 text-[14px] font-[600]
             text-black shadow-none  hover:bg-[#D1D1D1]
              dark:border-white dark:text-white dark:hover:bg-white/10"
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
export default function AuctionsPage({
  customHide = true,
  category,
  excludeId,
  heading,
}: {
  customHide?: boolean;
  category?: string; // category id or slug passed from auction detail page
  excludeId?: string; // current auction id to exclude
  heading?: string;
}) {
  const { selectedMode, user } = useAuth();
  const reverseOnlyView = customHide;
  const isLoggedIn = !!user;
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const [locations, setLocations] = useState([
    { value: "all", label: "Locations" },
  ]);
  const [selectedauctiontype, setSelectedauctiontype] = useState(
    reverseOnlyView ? "reverse" : "all",
  );
  const [sortBy, setSortBy] = useState("ending-soon");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSubtype, setSelectedSubtype] = useState("all");
  const [allAuctionItems, setAllAuctionItems] = useState<AuctionItem[]>([]);
  const [auctionStyleSearch, setAuctionStyleSearch] = useState("");
  const [visibleLive, setVisibleLive] = useState(8);
  const [visibleUpcoming, setVisibleUpcoming] = useState(8);
  const [visibleClosed, setVisibleClosed] = useState(8);
  const [tab, setTab] = useState<"live" | "upcoming" | "closed">("live");
  const upcomingTabRef = useRef<HTMLButtonElement>(null);
  const [dbCategories, setDbCategories] = useState<
    { value: string; label: string }[]
  >([]);
  const [subcategoryOptions, setSubcategoryOptions] = useState<
    SubcategoryOption[]
  >([{ value: "all", label: "Subcategory" }]);
  const searchParams = useSearchParams();
  const liveAuctionsCount = allAuctionItems.filter(
    (item) =>
      item.status === "live" &&
      (!reverseOnlyView || item.auctiontype === "reverse"),
  );
  useEffect(() => {
    const urlTab = searchParams.get("tab");
    const urlCategory = searchParams.get("category");
    const urlType = searchParams.get("type");

    if (urlTab === "live" || urlTab === "upcoming" || urlTab === "closed") {
      setTab(urlTab);
    }
    if (urlCategory) {
      setSelectedCategory(urlCategory.toLowerCase().replace(/\s+/g, "-"));
    }
    if (reverseOnlyView) {
      setSelectedauctiontype("reverse");
    } else if (urlType === "forward" || urlType === "reverse") {
      setSelectedauctiontype(urlType);
    }
  }, [searchParams, reverseOnlyView]);
  const categoryCounts: Record<string, number> = liveAuctionsCount.reduce(
    (acc, item) => {
      const category = item.categoryHandle || "uncategorized";
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );
  useEffect(() => {
    if (category) {
      setSelectedCategory(category.toLowerCase().replace(/\s+/g, "-"));
    }
  }, [category]);

  useEffect(() => {
    setSelectedSubcategory("all");

    if (selectedCategory === "all") {
      setSubcategoryOptions([{ value: "all", label: "Subcategory" }]);
      return;
    }

    const loadSubcategories = async () => {
      try {
        const res = await fetch(`/api/subcategories?category=${selectedCategory}`);
        const json = await res.json();

        if (!json.success) {
          setSubcategoryOptions([{ value: "all", label: "Subcategory" }]);
          return;
        }

        const counts = allAuctionItems
          .filter(
            (item) =>
              item.categoryHandle === selectedCategory &&
              item.subcategoryid &&
              (!reverseOnlyView || item.auctiontype === "reverse"),
          )
          .reduce<Record<string, number>>((acc, item) => {
            const key = item.subcategoryid as string;
            acc[key] = (acc[key] || 0) + 1;
            return acc;
          }, {});

        const options = (json.data || [])
          .filter(
            (sub: any) => sub.sub_handle && (counts[sub.sub_handle] || 0) > 0,
          )
          .map((sub: any) => ({
            value: sub.sub_handle,
            label: `${sub.sub_title} (${counts[sub.sub_handle] || 0})`,
          }));

        setSubcategoryOptions([
          { value: "all", label: "Subcategory" },
          ...options,
        ]);
      } catch (error) {
        console.error("Failed to fetch subcategories:", error);
        setSubcategoryOptions([{ value: "all", label: "Subcategory" }]);
      }
    };

    loadSubcategories();
  }, [selectedCategory, allAuctionItems, reverseOnlyView]);

  const mergedCategories = [
    ...categories,
    ...dbCategories
      .filter(
        (dbCat) =>
          !categories.some((cat) => cat.value === dbCat.value) &&
          (categoryCounts[dbCat.value] || 0) > 0,
      )
      .map((cat) => ({
        ...cat,
        label: `${cat.label} (${categoryCounts[cat.value] || 0})`, // append count
      })),
  ];

  const locationCounts = allAuctionItems.reduce<Record<string, number>>(
    (acc, item) => {
      if (
        item.status === "live" &&
        item.location?.trim() &&
        (!reverseOnlyView || item.auctiontype === "reverse")
      ) {
        acc[item.location] = (acc[item.location] || 0) + 1;
      }
      return acc;
    },
    {},
  );
  const locationsCount = [
    { value: "all", label: "Location" },
    ...Object.entries(locationCounts).map(([loc, count]) => ({
      value: loc,
      label: `${loc} (${count})`,
    })),
  ];

  const liveSubtypeCounts: Record<string, number> = allAuctionItems
    .filter(
      (item) =>
        item.status === "live" &&
        (!reverseOnlyView || item.auctiontype === "reverse"),
    )
    .reduce(
      (acc, item) => {
        const subtype = item.auctionsubtype || "unknown";
        acc[subtype] = (acc[subtype] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );
  const subtypesWithCounts = subtypes.map((sub) => ({
    ...sub,
    label:
      sub.value === "all"
        ? sub.label
        : `${sub.label} (${liveSubtypeCounts[sub.value] || 0})`,
  }));

  useEffect(() => {
    if (allAuctionItems.length === 0) return;

    const uniqueCategoryIds = Array.from(
      new Set(
        allAuctionItems
          .filter((item) => !reverseOnlyView || item.auctiontype === "reverse")
          .map((item) => item.categoryHandle)
          .filter(Boolean),
      ),
    );

    const dbCats = uniqueCategoryIds.map((catId) => {
      const matchingItem = allAuctionItems.find(
        (item) => item.categoryHandle === catId,
      );

      return {
        value: catId!,
        label:
          matchingItem?.category ||
          catId!.charAt(0).toUpperCase() + catId!.slice(1).replace(/-/g, " "),
      };
    });

    setDbCategories([{ value: "all", label: "All Categories" }, ...dbCats]);
  }, [allAuctionItems, reverseOnlyView]);
  useEffect(() => {
    if (allAuctionItems.length === 0) return;

    const uniqueLocations = Array.from(
      new Set(
        allAuctionItems
          .filter((item) => !reverseOnlyView || item.auctiontype === "reverse")
          .map((item) => item.location)
          .filter((loc) => loc && loc !== ""),
      ),
    );

    const dbLocations = uniqueLocations.map((loc) => ({
      value: loc,
      label: loc.charAt(0).toUpperCase() + loc.slice(1),
    }));

    setLocations([{ value: "all", label: "Location" }, ...dbLocations]);
  }, [allAuctionItems, reverseOnlyView]);

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await fetch("/api/auctions");
        const json = await res.json();
        // console.log("Fetched auctions:", json.data); // Debug log
        if (!json.success) return;
        const auctionsOnly = (json.data || []).filter((a: any) =>
          [1, 3].includes(a.sale_type),
        );
        const mapped: AuctionItem[] = auctionsOnly.map((a: any) => {
          // Calculate start and end times
          const start = a.scheduledstart ? new Date(a.scheduledstart) : null;
          const duration = a.auctionduration
            ? ((durationObj) =>
                (durationObj.days || 0) * 24 * 60 * 60 +
                (durationObj.hours || 0) * 60 * 60 +
                (durationObj.minutes || 0) * 60)(a.auctionduration)
            : 0;
          const end = start
            ? new Date(start.getTime() + duration * 1000)
            : null;
          const now = new Date();

          let status: "live" | "upcoming" | "closed" = "upcoming";
          if (a.ended) {
            // If ended flag in DB is true, mark closed
            status = "closed";
          } else if (start && end) {
            if (now < start) status = "upcoming";
            else if (now >= start && now < end) status = "live";
            else if (now >= end) status = "closed";
          }

          /////////////////////////////////////////////////////////

          return {
            id: a.id,
            title: a.productname || a.title || "Untitled Auction",
            category: a.categories?.title || a.categories?.handle || "null",
            categoryHandle: a.categories?.handle || "null",
            image:
              Array.isArray(a.productimages) && a.productimages.length > 0
                ? a.productimages[0] // Use first URL from productimages
                : "/placeholder.svg",
            auctiontype: a.auctiontype,
            status,
            buy_now_price: a.buy_now_price,
            // location: a.profiles?.location || "",
            scheduledstart: a.scheduledstart || "",
            auctionduration: a.auctionduration || "",
            featured: a.featured || false,
            verified: a.verified || false,
            bidincrementtype: a.bidincrementtype,
            percent: a.percent,
            currentBid: a.currentbid ?? undefined,
            subcategoryid: a.subcategoryid || undefined,
            timeLeft: end && status === "live" ? end.toISOString() : "",
            bidders: a.bidcount ?? undefined,
            // seller: a.createdby || "",
            seller: a.seller || "", // This is now a UUID
            fname: a.profiles?.fname || "",
            role: a.profiles?.role || "",
            rating: a.rating ?? undefined,
            targetPrice: a.targetprice ?? undefined,
            deadline: "", // You can calculate this if you have end time
            proposals: a.proposals ?? undefined,
            buyer: a.buyer || "",
            startingBid: a.startprice ?? undefined,
            startsIn: start && status === "upcoming" ? start.toISOString() : "",
            finalBid: a.finalbid ?? undefined,
            endedAgo: "", // You can calculate this if you have end time
            winner: a.winner || "",
            views: a.views,
            bidder_count: a.bidder_count,
            minimumincrement: a.minimumincrement,
            currency: a.currency,
            watchers: a.watchers ?? undefined,
            productimages: a.productimages || [], // Array of Supabase Storage URLs
            productdocuments: a.productdocuments || [], // Array of Supabase Storage URLs
            createdat: a.createdat || "", // For sorting if needed
            auctionsubtype: a.auctionsubtype || undefined, // Map auctionsubtype
            location: a.profiles?.location || a.location || "",
            // fname: a.profiles?.fname || "", // add this
          };
        });
        setAllAuctionItems(mapped);
      } catch (error) {
        console.error("Failed to fetch auctions:", error);
      }
    };
    fetchAuctions();
  }, []);

  const filterAndSortAuctions = (
    status: "live" | "upcoming" | "closed",
    auctiontype?: "forward" | "reverse",
  ) => {
    let items = allAuctionItems.filter((item) => {
      return (
        item.status === status &&
        (auctiontype ? item.auctiontype === auctiontype : true)
      );
    });
    if (reverseOnlyView) {
      items = items.filter((item) => item.auctiontype === "reverse");
    }
    if (excludeId) {
      items = items.filter((item) => item.id !== excludeId); // exclude current auction
    }
    if (searchTerm) {
      items = items.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    if (selectedCategory !== "all") {
      items = items.filter(
        (item) => item.categoryHandle === selectedCategory,
      );
    }
    if (selectedSubcategory !== "all") {
      items = items.filter((item) => item.subcategoryid === selectedSubcategory);
    }
    if (selectedLocation !== "all") {
      items = items.filter((item) => item.location === selectedLocation);
    }
    if (!auctiontype && selectedauctiontype !== "all") {
      items = items.filter((item) => item.auctiontype === selectedauctiontype);
    }
    if (selectedSubtype !== "all") {
      items = items.filter((item) => item.auctionsubtype === selectedSubtype);
    }

    // Filter by selectedMode from auth context
    if (isLoggedIn && !reverseOnlyView) {
      if (selectedMode === "forward") {
        items = items.filter((item) => item.auctiontype === "forward");
      } else if (selectedMode === "reverse") {
        items = items.filter((item) => item.auctiontype === "reverse");
      }
    }

    // Sorting logic
    if (status === "live") {
      if (sortBy === "ending-soon") {
        items.sort((a, b) =>
          a.timeLeft && b.timeLeft ? a.timeLeft.localeCompare(b.timeLeft) : 0,
        );
      } else if (sortBy === "price-high") {
        items.sort(
          (a, b) =>
            (b.currentBid || b.targetPrice || 0) -
            (a.currentBid || a.targetPrice || 0),
        );
      } else if (sortBy === "price-low") {
        items.sort(
          (a, b) =>
            (a.currentBid || a.targetPrice || 0) -
            (b.currentBid || b.targetPrice || 0),
        );
      } else if (sortBy === "most-bids") {
        items.sort(
          (a, b) =>
            (b.bidders || b.proposals || 0) - (a.bidders || a.proposals || 0),
        );
      } else if (sortBy === "most-watched") {
        items.sort((a, b) => (b.watchers || 0) - (a.watchers || 0));
      } else if (sortBy === "newest") {
        items.sort((a, b) =>
          a.createdat && b.createdat
            ? b.createdat.localeCompare(a.createdat)
            : 0,
        );
      }
    }

    return items;
  };

  const liveAuctions = useMemo(
    () => filterAndSortAuctions("live"),
    [
      searchTerm,
      selectedCategory,
      selectedSubcategory,
      selectedLocation,
      selectedauctiontype,
      selectedSubtype,
      sortBy,
      allAuctionItems,
    ],
  );

  const upcomingAuctions = useMemo(
    () => filterAndSortAuctions("upcoming"),
    [
      searchTerm,
      selectedCategory,
      selectedSubcategory,
      selectedLocation,
      selectedauctiontype,
      selectedSubtype,
      sortBy,
      allAuctionItems,
    ],
  );
  const liveReverseAuctions = useMemo(
    () => filterAndSortAuctions("live", "reverse"),
    [
      searchTerm,
      selectedCategory,
      selectedLocation,
      // selectedauctiontype,
      selectedSubtype,
      sortBy,
      allAuctionItems,
    ],
  );
  const upcomingReverseAuctions = useMemo(
    () => filterAndSortAuctions("upcoming", "reverse"),
    [
      searchTerm,
      selectedCategory,
      selectedLocation,
      selectedSubtype,
      // selectedauctiontype,
      sortBy,
      allAuctionItems,
    ],
  );

  const closedAuctions = useMemo(
    () => filterAndSortAuctions("closed"),
    [
      searchTerm,
      selectedCategory,
      selectedSubcategory,
      selectedLocation,
      selectedauctiontype,
      selectedSubtype,
      sortBy,
      allAuctionItems,
    ],
  );
  interface Props {
    auction: AuctionItem;
  }

  const handleLoadMore = (tab: "live" | "upcoming" | "closed") => {
    if (tab === "live") {
      setVisibleLive((prev) => {
        const next = prev + 8;
        return next >= liveAuctions.length ? liveAuctions.length : next;
      });
    }
    if (tab === "upcoming") {
      setVisibleUpcoming((prev) => {
        const next = prev + 8;
        return next >= upcomingAuctions.length ? upcomingAuctions.length : next;
      });
    }
    if (tab === "closed") {
      setVisibleClosed((prev) => {
        const next = prev + 8;
        return next >= closedAuctions.length ? closedAuctions.length : next;
      });
    }
  };

  // <div className="min-h-screen py-20 bg-gradient-to-br from-gray-50 to-gray-100">
  {
    /* <div className="container mx-auto px-4"></div> */
  }

  if (!customHide && liveAuctions.length === 0 && allAuctionItems.length > 0) {
    return null;
  }

  return (
    // <div className="min-h-screen py-20 bg-gradient-to-br from-gray-50 to-gray-100">
    <div
      className={`${
        customHide ? "pb-10" : "pt-6 pb-10"
      } min-h-screen bg-[#eeeeee] dark:from-[#0D1117] dark:bg-[#1C252E] dark:to-[#131920] dark:text-[#FFFFFF]`}
    >
      {customHide && !searchParams.get("category") && (
        <section className="relative mt-14 mb-24 flex min-h-[calc(100vh-3.5rem)] w-screen items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/bg-coca-cola.webp')" }}
          />
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-4 text-center text-white">
            <h1 className="whitespace-nowrap text-center font-semibold tracking-tight text-[clamp(1.15rem,3vw,4rem)] leading-[1.05]">
              Welcome to Demo Coca Cola Reverse Auction
            </h1>
            <p className="mt-20 whitespace-nowrap text-center font-light text-white/90 text-[clamp(0.85rem,1.65vw,2rem)] pb-16">
              Explore through all available media buying auctions
            </p>

            <div className="mt-16 translate-y-20 flex w-full max-w-3xl flex-col gap-14 sm:flex-row sm:justify-center">
              <div
                className={`flex min-h-[96px] flex-1 items-center gap-5 rounded-[22px] border pl-6 pr-0 py-[20px] text-left sm:w-[320px] sm:flex-none
                  shadow-2xl bg-black transition-all duration-300 border-white bg-white/18`}
              >
                <div className="flex items-center gap-5">
                  <ArrowRightLeft className="-translate-y-3 h-10 w-10 shrink-0 text-white" />
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl font-medium leading-none sm:text-[48px]">
                      {liveReverseAuctions.length}
                    </div>
                    <div className="mt-1 text-white/92 text-[clamp(1rem,1.35vw,22px)] leading-none">
                      Live Auctions
                    </div>
                  </div>
                </div>
              </div>

              <div
                className={`flex min-h-[96px] flex-1 items-center gap-5 rounded-[22px] border pl-6 pr-0 py-[20] text-left sm:w-[320px] sm:flex-none
                   shadow-2xl bg-black transition-all duration-300 border-white bg-white/18`}
              >
                <div className="flex items-center gap-5">
                  <Calendar className="-translate-y-3  h-10 w-10 shrink-0 text-white" />
                  <div className="flex flex-col justify-center">
                    <div className="text-4xl font-medium leading-none sm:text-[48px]">
                      {upcomingReverseAuctions.length}
                    </div>
                    <div className="mt-1 text-white/92 text-[clamp(1rem,1.35vw,22px)] leading-none">
                      Upcoming Auctions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="w-full max-w-[1390px] mx-auto px-4">
        {heading && (
          <div className="flex items-center gap-2 text-lg font-semibold tracking-wide mb-4 text-gray-800 dark:text-[#FFFFFF]">
            <PackageSearch className="w-5 h-5 text-blue-600 animate-pulse" />
            <h2 className="text-lg font-semibold ">{heading}</h2>
          </div>
        )}
        {customHide && !searchParams.get("category") && (
          <Card className="mb-8 mt-8 overflow-x-hidden border border-gray-200 bg-white shadow-lg dark:border-[#2D3748] dark:bg-[#1C252E]">
            <CardContent className="p-4">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex-1 flex flex-wrap gap-2 items-center overflow-x-hidden">
                  <div className="relative flex-grow min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search auctions, brands, categories..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="h-12 w-full border border-gray-300 pl-10 dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF] dark:placeholder-[#ffffff]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <div className="flex flex-wrap gap-2">
                      <Select
                        value={selectedLocation}
                        onValueChange={setSelectedLocation}
                      >
                        <SelectTrigger className="h-12 w-40 max-w-full dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                          <SelectValue placeholder="All Locations" />
                        </SelectTrigger>
                        <SelectContent className="z-50 dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                          {locationsCount.map((location) => (
                            <SelectItem
                              key={location.value}
                              value={location.value}
                            >
                              {location.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select
                        value={selectedCategory}
                        onValueChange={setSelectedCategory}
                      >
                        <SelectTrigger className="h-12 w-40 max-w-full dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent className="z-50 dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                          {mergedCategories.map((category) => (
                            <SelectItem
                              key={category.value}
                              value={category.value}
                            >
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {selectedCategory !== "all" &&
                        subcategoryOptions.length > 1 && (
                          <Select
                            value={selectedSubcategory}
                            onValueChange={setSelectedSubcategory}
                          >
                            <SelectTrigger className="h-12 w-44 max-w-full dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                              <SelectValue placeholder="Subcategory" />
                            </SelectTrigger>
                            <SelectContent className="z-50 dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                              {subcategoryOptions.map((subcategory) => (
                                <SelectItem
                                  key={subcategory.value}
                                  value={subcategory.value}
                                >
                                  {subcategory.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                    </div>
                  </div>
                  <Select
                    value={selectedSubtype}
                    onValueChange={setSelectedSubtype}
                  >
                    <SelectTrigger className="h-12 w-40 max-w-full dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                      <SelectValue placeholder="Auction style" />
                    </SelectTrigger>
                    <SelectContent className="z-50 text-left dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                      {subtypesWithCounts.map((subtype) => (
                        <SelectItem
                          key={subtype.value}
                          value={subtype.value}
                          className="pl-8 pr-2 text-sm"
                        >
                          {subtype.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger className="h-12 w-40 max-w-full dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                      <SelectValue placeholder="Price" />
                    </SelectTrigger>
                    <SelectContent className="z-50 dark:bg-[#1C252E] dark:border-[#2D3748] dark:text-[#FFFFFF]">
                      <SelectItem value="ending-soon">Ending Soon</SelectItem>
                      <SelectItem value="price-high">
                        Price: High to Low
                      </SelectItem>
                      <SelectItem value="price-low">
                        Price: Low to High
                      </SelectItem>
                      <SelectItem value="most-bids">Most Bids</SelectItem>
                      <SelectItem value="most-watched">
                        Most Watched
                      </SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        {searchParams.get("category") && (
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-gray-900 to-gray-600 dark:from-[#FFFFFF] dark:to-[#A0AEC0] bg-clip-text text-transparent">
              {searchParams.get("category")} Auctions
            </h1>
          </div>
        )}

        {/* Auction Tabs */}
        {customHide ? (
          <Tabs
            value={tab}
            onValueChange={(value) => {
              if (
                value === "live" ||
                value === "upcoming" ||
                value === "closed"
              ) {
                setTab(value);
              }
            }}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-[#1C252E] shadow-sm h-12 border border-gray-200 dark:border-[#2D3748]">
              <TabsTrigger
                value="live"
                className="flex items-center justify-center gap-2 data-[state=active]:bg-green-50
                 data-[state=active]:text-green-700 dark:text-[#A0AEC0] dark:data-[state=active]:text-[#4ADE80]
                 dark:data-[state=active]:bg-green-900/20"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Live Auctions ({liveAuctions.length})
              </TabsTrigger>
              <TabsTrigger
                value="upcoming"
                ref={upcomingTabRef} // <-- Attach ref here
                className="flex items-center justify-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700 dark:text-[#A0AEC0] dark:data-[state=active]:text-[#60A5FA] dark:data-[state=active]:bg-blue-900/20"
              >
                <Calendar className="h-4 w-4" />
                Starting Soon ({upcomingAuctions.length})
              </TabsTrigger>
              <TabsTrigger
                value="closed"
                className="flex items-center justify-center gap-2 data-[state=active]:bg-gray-50 data-[state=active]:text-gray-700 dark:text-[#A0AEC0] dark:data-[state=active]:text-[#FFFFFF] dark:data-[state=active]:bg-[#2D3748]"
              >
                <CheckCircle className="h-4 w-4" />
                Recently Closed ({closedAuctions.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="mt-8">
              {liveAuctions.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {liveAuctions.slice(0, visibleLive).map((auction) => (
                    <AuctionCard
                      key={auction.id}
                      auction={auction}
                      onCategoryClick={(cat) => setSelectedCategory(cat)} // ✅ Pass this prop
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <TrendingUp className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No live auctions found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters or check back later.
                  </p>
                </div>
              )}
              {visibleLive < liveAuctions.length && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400"
                    onClick={() => handleLoadMore("live")}
                  >
                    Load More Auctions
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="upcoming" className="mt-8">
              {upcomingAuctions.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {upcomingAuctions.slice(0, visibleUpcoming).map((auction) => (
                    <AuctionCard
                      key={auction.id}
                      auction={auction}
                      onCategoryClick={(cat) => setSelectedCategory(cat)} // ✅ ADD THIS
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <Calendar className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No upcoming auctions found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters or check back later.
                  </p>
                </div>
              )}
              {visibleUpcoming < upcomingAuctions.length && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400"
                    onClick={() => handleLoadMore("upcoming")}
                  >
                    Load More Auctions
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="closed" className="mt-8">
              {closedAuctions.length > 0 ? (
                <div
                  className={`grid gap-6 ${"md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}
                >
                  {closedAuctions.slice(0, visibleClosed).map((auction) => (
                    <AuctionCard
                      key={auction.id}
                      auction={auction}
                      onCategoryClick={(cat) => setSelectedCategory(cat)} // ✅ Add this line
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <CheckCircle className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">
                    No closed auctions found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters or check back later.
                  </p>
                </div>
              )}
              {visibleClosed < closedAuctions.length && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400"
                    onClick={() => handleLoadMore("closed")}
                  >
                    Load More Auctions
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {liveAuctions.slice(0, visibleLive).map((auction) => (
              <AuctionCard
                key={auction.id}
                auction={auction}
                onCategoryClick={(cat) => setSelectedCategory(cat)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
    // </div>
  );
}
