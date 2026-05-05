"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export function CategorySkeleton() {
  return (
    <div className="py-20 min-h-screen bg-gradient-to-b from-[#FAFAF9] via-[#F6F6F4] to-[#EFEFEA]">
      <div className="w-full max-w-[1390px] mx-auto px-4">
        
        {/* Search and Filters Skeleton */}
        <Card className="mb-8 shadow-lg border border-gray-200 bg-white overflow-hidden">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center">
              <div className="flex-1 flex flex-wrap gap-2 items-center w-full">
                <Skeleton className="h-12 flex-grow min-w-[200px]" />
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-12 w-40" />
                  <Skeleton className="h-12 w-40" />
                  <Skeleton className="h-12 w-40" />
                </div>
                <Skeleton className="h-12 w-40" />
                <Skeleton className="h-12 w-40" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Banner Skeleton */}
        <div className="relative w-full mb-20">
          <div className="relative min-h-[540px] rounded-[20px] overflow-hidden bg-white/50 border border-gray-200">
            <div className="absolute right-0 top-0 bottom-0 w-[48%]">
              <Skeleton className="h-full w-full" />
            </div>
            <div className="relative z-10 h-full max-w-[58%] px-12 py-14 flex flex-col">
              <Skeleton className="h-6 w-32 rounded-full mb-6" />
              <Skeleton className="h-14 w-full mb-4" />
              <Skeleton className="h-14 w-2/3 mb-8" />
              
              <Skeleton className="h-10 w-full max-w-md mb-4" />
              <Skeleton className="h-10 w-2/3 max-w-md" />

              <div className="absolute bottom-14 left-12 right-12 flex items-end justify-between max-w-xl">
                <div>
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-10 w-48" />
                  <Skeleton className="h-4 w-32 mt-4" />
                </div>
                <Skeleton className="h-12 w-32 rounded-full" />
              </div>
            </div>
          </div>
          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            <Skeleton className="h-2 w-8 rounded-full" />
            <Skeleton className="h-2 w-2 rounded-full" />
            <Skeleton className="h-2 w-2 rounded-full" />
          </div>
        </div>

        {/* Sub-categories Skeleton */}
        <div className="mb-6">
          <Skeleton className="h-8 w-48 mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-12">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="border-none shadow-sm bg-white overflow-hidden text-center h-full">
                <Skeleton className="w-full aspect-[4/3]" />
                <CardContent className="p-3">
                  <Skeleton className="h-5 w-2/3 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Auctions Section Skeleton */}
        <div className="mb-8">
          <Skeleton className="h-8 w-40 mb-4" />
        </div>

        <div className="w-full">
          <div className="grid w-full grid-cols-3 bg-white shadow-sm h-12 border border-gray-200 rounded-md mb-8 overflow-hidden">
            <div className="h-full w-full border-r border-gray-100 flex items-center justify-center gap-2">
              <Skeleton className="h-2 w-2 rounded-full" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="h-full w-full border-r border-gray-100 flex items-center justify-center gap-2">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-28" />
            </div>
            <div className="h-full w-full flex items-center justify-center gap-2">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="flex flex-col justify-between h-full overflow-hidden border border-gray-200 bg-white">
                <Skeleton className="w-full aspect-[4/3]" />
                <CardContent className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                  <div className="pt-2 mt-auto">
                    <Skeleton className="h-10 w-full rounded-md" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
