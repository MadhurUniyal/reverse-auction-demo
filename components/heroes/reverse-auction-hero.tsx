"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/ui/hero-section";
import { AnimatedReverseIcon } from "./animated-icons";
import { fetchCategories } from "@/Data/product-data-service";
import { getCategoryIcon } from "./category-utils";

export function ReverseAuctionHero() {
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

  const iconUpload = <AnimatedReverseIcon />;

  return (
    <HeroSection
      title="Reverse auction"
      description="Reverse auction is a competitive bidding process where sellers place increasingly 
      lower bids to win a contract to sell an item or service. The auction begins at a starting price and decreases as participants compete in real time."
      primaryColor="#323DB9"
      secondaryColor="#CDD0F1"
      heroIcon={iconUpload}
      auctionTypes={["Standard Reverse", "Sealed Bid", "Ranked Reverse"]}
      categories={categories}
    />
  );
}
