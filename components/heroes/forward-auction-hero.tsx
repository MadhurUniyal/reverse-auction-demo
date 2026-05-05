"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/ui/hero-section";
import { AnimatedForwardIcon } from "./animated-icons";
import { fetchCategories } from "@/Data/product-data-service";
import { getCategoryIcon } from "./category-utils";

export function ForwardAuctionHero() {
  const [categories, setCategories] = useState<
    Array<{
      label: React.ReactNode;
      icon: React.ReactNode;
      link?: string;
    }>
  >([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchCategories();
        const mappedCategories = data
          .filter((category) => category.handle) // Filter out categories without handles
          .filter((category) => {
            // Hide industrial and office product categories
            const handle = category.handle?.toLowerCase();
            return (
              !handle?.includes("industrial") &&
              !handle?.includes("electronics")
            );
          })
          .sort((a, b) => (b.auctionCount || 0) - (a.auctionCount || 0)) // Sort by auctionCount descending
          .map((category) => {
            const IconComponent = getCategoryIcon(category.handle!);
            return {
              label: category.name,
              icon: <IconComponent />,
              image: category.image_url, // Add image URL from database
              link: `/${category.handle}`,
            };
          });
        setCategories(mappedCategories);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        // Fallback to empty array on error
        setCategories([]);
      }
    }

    loadCategories();
  }, []);

  const iconUpload = <AnimatedForwardIcon />;

  return (
    <HeroSection
      title="Forward auctions"
      description="Explore auctions across diverse categories, each designed for transparent bidding and fair price discovery."
      primaryColor="#323DB9"
      secondaryColor="#CDD0F1"
      heroIcon={iconUpload}
      auctionTypes={["English", "Sealed Bid", "Silent"]}
      categories={categories}
    />
  );
}
