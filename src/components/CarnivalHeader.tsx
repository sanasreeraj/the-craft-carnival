"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ticket, Sparkles } from "lucide-react";

const BULB_COUNT = 28;

export function CarnivalHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#FDF6E7]/95 backdrop-blur-sm border-b-[3px] border-[#1A2238]">
      {/* Full-width Striped Tent Awning + Scallops */}
      <div className="relative">
        <div className="h-5 w-full carnival-awning border-b-[3px] border-[#1A2238]" />
        <div className="tent-scallops pointer-events-none" />
      </div>

      {/* Chase-Light Marquee Bulbs Strip */}
      <div className="bg-[#1A2238] py-1.5 px-3 overflow-hidden -mt-2">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          {Array.from({ length: BULB_COUNT }).map((_, i) => (
            <span
              key={i}
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                i % 2 === 0 ? "marquee-bulb-a" : "marquee-bulb-b"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#C82333] border-[3px] border-[#1A2238] flex items-center justify-center shadow-[3px_3px_0_#1A2238] group-hover:rotate-12 transition-transform">
            <Sparkles className="w-5 h-5 text-[#E8A838]" />
          </div>
          <div>
            <span className="font-display text-lg sm:text-xl tracking-wide text-[#C82333] block leading-none">
              The Craft Carnival
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1A2238]/75">
              25–31 Dec • Jeypore
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-5 text-sm font-extrabold">
          <Link
            href="/#booths"
            className="hidden sm:inline-block px-2 py-1 hover:text-[#C82333] transition-colors"
          >
            Craft Booths
          </Link>
          <Link
            href="/#materials"
            className="hidden sm:inline-block px-2 py-1 hover:text-[#C82333] transition-colors"
          >
            Materials
          </Link>
          <Link
            href="/#details"
            className="hidden md:inline-block px-2 py-1 hover:text-[#C82333] transition-colors"
          >
            Details
          </Link>
          <Link
            href="/apply"
            className={`ticket-btn inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-extrabold ${
              pathname === "/apply"
                ? "bg-[#E8A838] text-[#1A2238]"
                : "bg-[#C82333] text-[#FDF6E7]"
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>Grab Ticket</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
