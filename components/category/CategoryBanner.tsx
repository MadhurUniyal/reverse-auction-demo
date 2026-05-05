import React from "react";

interface CategoryBannerProps {
  title: string;
  description?: string;
  // image?: string; // Future implementation
}

export function CategoryBanner({ title, description }: CategoryBannerProps) {
  return (
    <div className="relative w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden rounded-xl mb-8">
      {/* Background Image Placeholder - To be replaced by actual image */}
      {/* <div className="absolute inset-0 bg-[url('/path/to/category-bg.jpg')] bg-cover bg-center opacity-50" /> */}

      <div className="relative z-10 container mx-auto px-6 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
