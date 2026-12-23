"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ticket, Sparkles } from "lucide-react";

const BULB_COUNT = 24;

export function CarnivalHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8E7]/95 backdrop-blur-sm border-b-[3px] border-[#231815]">
      {/* Striped Tent Awning Top Bar */}
      <div className="h-5 w-full carnival-stripes border-b-[3px] border-[#231815]" />

      {/* Marquee Bulbs Strip */}
      <div className="bg-[#231815] py-1.5 px-3 overflow-hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          {Array.from({ length: BULB_COUNT }).map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full bg-[#F7CA4D] shrink-0 ${
                i % 2 === 0 ? "marquee-bulb" : "marquee-bulb-alt"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#B22222] border-[3px] border-[#231815] flex items-center justify-center shadow-[3px_3px_0_#231815] group-hover:rotate-12 transition-transform">
            <Sparkles className="w-5 h-5 text-[#F7CA4D]" />
          </div>
          <div>
            <span className="font-display text-lg sm:text-xl tracking-wide text-[#B22222] block leading-none">
              The Craft Carnival
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#231815]/75">
              25–31 Dec • Jeypore
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-5 text-sm font-bold">
          <Link
            href="/#booths"
            className="hidden sm:inline-block px-2 py-1 hover:text-[#B22222] transition-colors"
          >
            Craft Booths
          </Link>
          <Link
            href="/#materials"
            className="hidden sm:inline-block px-2 py-1 hover:text-[#B22222] transition-colors"
          >
            Materials
          </Link>
          <Link
            href="/#details"
            className="hidden md:inline-block px-2 py-1 hover:text-[#B22222] transition-colors"
          >
            Details
          </Link>
          <Link
            href="/apply"
            className={`carnival-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-extrabold ${
              pathname === "/apply"
                ? "bg-[#E6A817] text-[#231815]"
                : "bg-[#B22222] text-[#FFF8E7]"
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Grab Your Ticket</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
