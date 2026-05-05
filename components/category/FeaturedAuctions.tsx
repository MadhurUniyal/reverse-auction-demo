"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { Star, MapPin } from "lucide-react";
import Link from "next/link";
import { AuctionItem } from "@/components/ui/AuctionCard";

interface FeaturedAuctionsProps {
  auctions: AuctionItem[];
  onCategoryClick?: (category: string) => void;
}

export function FeaturedAuctions({
  auctions,
  onCategoryClick,
}: FeaturedAuctionsProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "start", loop: true },
    [Autoplay({ delay: 3000, stopOnInteraction: false })],
  );

  if (!auctions || auctions.length === 0) return null;

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Featured Products
      </h2>
      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y gap-6 py-4">
          {auctions.map((auction) => (
            <div
              key={auction.id}
              className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%]"
            >
              <Link href={`/auctions/${auction.id}`} className="block h-full">
                <div className="group relative h-full bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl mb-3 bg-gray-100">
                    <Image
                      src={auction.image || "/placeholder.svg"}
                      alt={auction.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Rating Badge */}
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-bold text-gray-900">
                        {auction.rating || "New"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-1">
                    <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {auction.title}
                    </h3>

                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate">
                        {auction.location ||
                          auction.seller ||
                          "Unknown Location"}
                      </span>
                    </div>

                    <div className="pt-2 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-gray-900">
                        {auction.currency}{" "}
                        {auction.currentBid || auction.startingBid}
                      </span>
                      {auction.buy_now_price && (
                        <span className="text-sm text-gray-400 line-through decoration-gray-400/50">
                          {auction.currency} {auction.buy_now_price}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
