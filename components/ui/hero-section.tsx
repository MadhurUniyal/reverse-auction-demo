import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Typewriter = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const fullText = text;

      setDisplayText(
        isDeleting
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1),
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000); // Pause at end
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed, text]);

  return (
    <span className="inline-block min-h-[1.2em]">
      {displayText}
      <span className="animate-pulse border-r-2 border-gray-900 ml-1"></span>
    </span>
  );
};

interface Category {
  label: React.ReactNode;
  icon?: React.ReactNode;
  image?: string;
  link?: string;
}

interface HeroSectionProps {
  title: React.ReactNode;
  subtitle?: string; // Optional top badge text
  description: string;
  icon?: React.ReactNode;
  primaryColor: string; // The dark blue in reference
  secondaryColor: string; // The light blue/purple in reference
  auctionTypes: string[];
  categories: Category[];
  heroIcon?: React.ReactNode; // The main icon below the title
}

export function HeroSection({
  title,
  subtitle,
  description,
  primaryColor,
  secondaryColor,
  auctionTypes,
  categories,
  heroIcon,
}: HeroSectionProps) {

  return (
    <div className="w-full bg-white dark:bg-[#0D1117] pt-20 pb-40">
      {/* =========================
          Header
         ========================= */}
      <div className="max-w-7xl mx-auto text-center px-6 mb-24">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 pt-10">
          {heroIcon && (
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 dark:border dark:border-[#2D3748]"
              style={{ backgroundColor: primaryColor }}
            >
              {heroIcon}
            </div>
          )}
    
          <h1 className="text-[48px] md:text-[48px] font-extrabold text-gray-900 dark:text-[#FFFFFF] tracking-tight">
            {title}
          </h1>
        </div>
  
        <p className="mt-4 text-[14px] text-gray-600 dark:text-[#A0AEC0] max-w-7xl mx-auto">
          {description}
        </p>
      </div>
  
      {/* =========================
          Categories Grid (3-up)
         ========================= */}
      <div className="max-w-7xl mx-auto px-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {categories.map((category, index) => {
            const tile = (
              <div className="group relative cursor-pointer">
                {/* Image Container */}
                <div className="relative h-[360px] rounded-[10px] overflow-hidden shadow-md dark:border dark:border-[#2D3748] transition-all duration-300 group-hover:shadow-xl dark:bg-[#1C252E]">
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt="Category"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-[#0D1117]">
                      {category.icon}
                    </div>
                  )}
  
                  {/* Category Pill (Top Left) */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-5 py-2 rounded-full text-sm font-semibold shadow-sm"
                      style={{
                        backgroundColor: primaryColor,
                        color: "#ffffff",
                      }}
                    >
                      {category.label}
                    </span>
                  </div>
  
                  {/* CTA (Bottom Right) */}
                  <div className="absolute bottom-4 right-4 flex flex-col items-center gap-2">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: primaryColor }}
                    >
                      →
                    </div>
                    <span
                      className="text-xs font-medium tracking-wide"
                      style={{ color: "white" }}
                    >
                      Explore
                    </span>
                  </div>
                </div>
              </div>
            );
  
            return category.link ? (
              <Link key={index} href={category.link}>
                {tile}
              </Link>
            ) : (
              <div key={index}>{tile}</div>
            );
          })}
        </div>
      </div>
    </div>
  );
  
  
}
