"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn, X, Play } from "lucide-react";

interface Props {
  media: string[];
}

export default function AuctionImageZoomSlider({ media = [] }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [showAllThumbs, setShowAllThumbs] = useState(false);

  // Helper to extract string URL from potential string or object
  const getMediaSrc = (m: any, isThumbnail = false): string => {
    let url = "";
    if (typeof m === "string") url = m;
    else if (m && typeof m === "object" && m.url) url = m.url;
    
    // Avoid Supabase side image transforms since they throw 400 Bad Request if not enabled on the Pro Tier. Next.js will optimize it naturally.
    return url;
  };

  const currentMediaRaw = media[currentIndex];
  const currentMedia = getMediaSrc(currentMediaRaw, false);
  const isVideo = /\.(mp4|webm|mov)$/i.test(currentMedia);

  /* ---------- hook definitions ---------- */
  useEffect(() => {
    if (!media.length || isVideo) return;

    const interval = setInterval(() => {
      setCurrentIndex((p) => (p === media.length - 1 ? 0 : p + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, media, isVideo]);

  useEffect(() => {
    if (!zoomOpen) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
        setZoomed(false);
      }

      if (e.key === "ArrowRight") {
        setCurrentIndex((p) => (p === media.length - 1 ? 0 : p + 1));
      }

      if (e.key === "ArrowLeft") {
        setCurrentIndex((p) => (p === 0 ? media.length - 1 : p - 1));
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [zoomOpen, media.length]);

  if (!media || media.length === 0) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-[16/9] flex items-center justify-center text-slate-400">
        No media available
      </div>
    );
  }

  return (
    <>
      {/* ================= MAIN SLIDER ================= */}
      <div className="relative rounded-2xl overflow-hidden  aspect-[16/9]">
        {currentMedia ? (
          isVideo ? (
            <video
              key={currentMedia}
              src={currentMedia}
              autoPlay
              muted
              controls
              onEnded={() =>
                setCurrentIndex((p) => (p === media.length - 1 ? 0 : p + 1))
              }
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <Image
              src={currentMedia}
              alt="Auction media"
              fill
              priority
              className="object-cover"
            />
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            Invalid media source
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />

        {/* Counter — left */}
        <div className="absolute top-4 left-4 rounded-md bg-black/70 px-2 py-1 text-xs text-white">
          {currentIndex + 1} / {media.length}
        </div>

        {/* Zoom — right */}
        {!isVideo && currentMedia && (
          <button
            onClick={() => setZoomOpen(true)}
            className="absolute top-4 right-4 z-10 rounded-full bg-black/85 p-3 text-white shadow-lg hover:scale-110 transition"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
        )}

        {/* Arrows */}
        <button
          onClick={() =>
            setCurrentIndex((p) => (p === 0 ? media.length - 1 : p - 1))
          }
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-3 text-white hover:scale-110 transition"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={() =>
            setCurrentIndex((p) => (p === media.length - 1 ? 0 : p + 1))
          }
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-3 text-white hover:scale-110 transition"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* ================= THUMBNAILS ================= */}
      <div className="mt-4  px-1">
        <div
          className={`grid grid-cols-8 gap-2 transition-all ${
            showAllThumbs ? "max-h-none" : "max-h-[125px] overflow-hidden"
          }`}
        >
          {media.map((mRaw, i) => {
            const m = getMediaSrc(mRaw, true);
            const isVid = /\.(mp4|webm|mov)$/i.test(m);
            const active = i === currentIndex;

            return (
              <div
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`relative h-14 cursor-pointer rounded-lg overflow-hidden transition
                  ${
                    active
                      ? "ring-2 ring-indigo-500 scale-[1.04]"
                      : " hover:opacity-100"
                  }`}
              >
                {m ? (
                  isVid ? (
                    <>
                      <video
                        src={m}
                        muted
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <Play className="h-4 w-4 text-white" />
                      </div>
                    </>
                  ) : (
                    <Image src={m} alt="" fill className="object-cover" />
                  )
                ) : (
                  <div className="h-full w-full bg-slate-200" />
                )}
              </div>
            );
          })}
        </div>

        {media.length > 16 && (
          <div className="mt-3 text-center">
            <button
              onClick={() => setShowAllThumbs((v) => !v)}
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              {showAllThumbs
                ? "Show fewer media"
                : `View all media (+${media.length - 16})`}
            </button>
          </div>
        )}
      </div>

      {/* ================= ZOOM MODAL ================= */}
      {zoomOpen && currentMedia && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95"
          onClick={() => setZoomed((v) => !v)}
        >
          {/* Close */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoomOpen(false);
              setZoomed(false);
            }}
            className="absolute top-6 right-6 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X />
          </button>

          {/* Modal arrows */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex((p) => (p === 0 ? media.length - 1 : p - 1));
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex((p) => (p === media.length - 1 ? 0 : p + 1));
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <ChevronRight />
          </button>

          {/* Image */}
          <div
            className={`transition-transform duration-300 ${
              zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
            }`}
          >
            <Image
              src={currentMedia}
              alt=""
              width={1600}
              height={900}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
