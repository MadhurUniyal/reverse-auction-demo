"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Soft background layer */}
      <div className="absolute inset-0 bg-gradient-to-br dark:border-[#2D3748] border-t from-slate-50 via-white to-blue-50 
      dark:from-[#0D1117] dark:via-[#131920] dark:to-[#0D1117]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gray-300
       dark:via-[#2D3748] to-transparent" />

      <div className="relative container mx-auto px-6 py-14">
        {/* Top Flow Section */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12">
          {/* Brand */}
          <div className="flex-shrink-0">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/the-coca-cola-company-logo.svg"
                alt="Briskon Auction"
                width={160}
                height={42}
                className="object-contain dark:invert"
                priority
              />
            </Link>
            <p className="mt-3 text-sm text-gray-500 dark:text-[#A0AEC0] max-w-xs">
              Enterprise-grade auction and procurement technology trusted by
              global organizations.
            </p>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Social Presence */}
          <div className="flex items-center gap-4">
            {[
              {
                icon: Facebook,
                href: "https://www.facebook.com/BriskonTechnologies",
              },
              {
                icon: Twitter, // X
                href: "https://x.com/briskon",
              },
              {
                icon: Linkedin,
                href: "https://www.linkedin.com/company/briskontechnologies/",
              },
              {
                icon: Youtube,
                href: "https://www.youtube.com/@briskontech",
              },
            ].map(({ icon: Icon, href }, i) => (
              <Link
                key={i}
                href={href}
                // target="_blank"
                // rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white dark:bg-[#1C252E] shadow-sm border border-gray-200 dark:border-[#2D3748] flex items-center justify-center text-gray-500 dark:text-[#A0AEC0] hover:text-blue-600 dark:hover:text-[#FFFFFF] dark:hover:bg-[#2D3748] hover:shadow-md transition"
              >
                <Icon className="w-4.5 h-4.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-12 pt-6 border-t border-gray-200 dark:border-[#2D3748] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-[#A0AEC0]">
          <span>
            © Copyright 2026. Briskon Technologies Pvt. Ltd. All rights
            reserved.
          </span>
          <div className="flex items-center gap-6">
          </div>
        </div>
      </div>
    </footer>
  );
}
