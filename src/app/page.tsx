"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Ticket,
  Users,
  Tag,
  ClipboardList,
  ArrowRight,
  Star,
} from "lucide-react";
import {
  CARNIVAL_INFO,
  CRAFT_BOOTHS,
  MATERIALS_GROUPS,
} from "@/lib/carnival-data";
import { BuntingBanner } from "@/components/BuntingBanner";
import {
  DieCutSticker,
  FerrisWheelSticker,
  AdmitOneStampSticker,
  MarqueeStarSticker,
  QuillNibSticker,
  FoilSheetSticker,
  GlueBottleSticker,
  ScissorsSticker,
  BoothRisographArt,
} from "@/components/CarnivalStickers";

function BoothCornerSticker({ craftId }: { craftId: string }) {
  switch (craftId) {
    case "calligraphy":
      return <QuillNibSticker className="w-16 h-16 sm:w-20 sm:h-20" />;
    case "metal-embossing":
      return <FoilSheetSticker className="w-16 h-16 sm:w-20 sm:h-20" />;
    default:
      return <ScissorsSticker className="w-16 h-16 sm:w-20 sm:h-20" />;
  }
}

export default function HomePage() {
  const [hoveredBooth, setHoveredBooth] = useState<string | null>(null);

  return (
    <div className="pb-14">
      {/* =====================================================================
          GRAND CARNIVAL ENTRANCE HERO
          ===================================================================== */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        {/* Floating Parallax Die-Cut Stickers around Hero */}
        <div className="hidden md:block absolute -top-2 -left-4 z-20">
          <DieCutSticker tilt={-6} parallaxOffset={22}>
            <FerrisWheelSticker className="w-28 h-28 lg:w-32 lg:h-32" />
          </DieCutSticker>
        </div>

        <div className="hidden md:block absolute top-6 -right-3 z-20">
          <DieCutSticker tilt={6} parallaxOffset={-18}>
            <AdmitOneStampSticker className="w-36 h-20" />
          </DieCutSticker>
        </div>

        <div className="hidden lg:block absolute -bottom-6 left-10 z-20">
          <DieCutSticker tilt={-5} parallaxOffset={14}>
            <QuillNibSticker className="w-20 h-20" />
          </DieCutSticker>
        </div>

        <div className="hidden lg:block absolute -bottom-6 right-10 z-20">
          <DieCutSticker tilt={5} parallaxOffset={-16}>
            <ScissorsSticker className="w-20 h-20" />
          </DieCutSticker>
        </div>

        {/* Glowing Marquee Bulb Signboard */}
        <div className="rounded-[28px] bg-[#1A2238] p-3 sm:p-4 border-[4px] border-[#1A2238] shadow-[10px_10px_0_#C82333] relative">
          {/* Top Marquee Bulbs */}
          <div className="flex items-center justify-between px-3 pb-2.5">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={`top-${i}`}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${
                  i % 2 === 0 ? "marquee-bulb-a" : "marquee-bulb-b"
                }`}
              />
            ))}
          </div>

          {/* Inner Parchment Signboard */}
          <div className="rounded-2xl bg-[#FFFDF7] border-[3px] border-[#E8A838] px-5 py-8 sm:px-10 sm:py-12 text-center relative overflow-hidden">
            {/* Corner Marquee Stars */}
            <div className="hidden sm:block absolute top-4 left-4">
              <DieCutSticker tilt={-10} parallaxOffset={8}>
                <MarqueeStarSticker className="w-11 h-11" />
              </DieCutSticker>
            </div>
            <div className="hidden sm:block absolute top-4 right-4">
              <DieCutSticker tilt={12} parallaxOffset={8}>
                <MarqueeStarSticker className="w-11 h-11" />
              </DieCutSticker>
            </div>

            {/* Pill Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mb-5">
              <span className="px-3.5 py-1 rounded-md bg-[#C82333] text-[#FDF6E7] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238] -rotate-1">
                {CARNIVAL_INFO.dates}
              </span>
              <span className="px-3.5 py-1 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238] rotate-1">
                {CARNIVAL_INFO.time}
              </span>
              <span className="px-3.5 py-1 rounded-md bg-[#2A7B76] text-[#FDF6E7] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238] -rotate-1">
                Ages {CARNIVAL_INFO.ages}
              </span>
              <span className="px-3.5 py-1 rounded-md bg-[#FDF6E7] text-[#C82333] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238] rotate-1">
                Price: {CARNIVAL_INFO.price}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#C82333] leading-[1.04] drop-shadow-[3px_3px_0_#E8A838]">
              THE CRAFT CARNIVAL
            </h1>

            <p className="font-serif-vintage text-lg sm:text-2xl text-[#1A2238] font-bold max-w-2xl mx-auto mt-4 leading-snug">
              7 Afternoons of Old English Calligraphy, Metal Embossing &amp;
              Paper-Cutting Illustrations!
            </p>

            {/* Hosts & Location Plaque */}
            <div className="max-w-xl mx-auto mt-6 bg-[#FDF6E7] border-[2.5px] border-dashed border-[#1A2238] rounded-2xl px-5 py-3.5 text-sm space-y-1">
              <p className="font-extrabold text-[#1A2238]">
                <span className="text-[#C82333] uppercase tracking-wider text-xs mr-2">
                  Ringmasters:
                </span>
                {CARNIVAL_INFO.hosts}
              </p>
              <p className="text-[#1A2238]/80 font-semibold flex items-center justify-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C82333] shrink-0" />
                <span>{CARNIVAL_INFO.location}</span>
              </p>
            </div>

            {/* Ticket-Shaped CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <Link
                href="/apply"
                className="ticket-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#C82333] text-[#FDF6E7] font-extrabold text-base sm:text-lg"
              >
                <Ticket className="w-5 h-5 text-[#E8A838]" />
                <span>Grab Your Carnival Pass</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#booths"
                className="ticket-btn inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#E8A838] text-[#1A2238] font-extrabold text-base"
              >
                <span>Explore 3 Booths</span>
              </Link>
            </div>
          </div>

          {/* Bottom Marquee Bulbs */}
          <div className="flex items-center justify-between px-3 pt-2.5">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={`bot-${i}`}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${
                  i % 2 === 1 ? "marquee-bulb-a" : "marquee-bulb-b"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Swaying Bunting Divider */}
      <div className="mt-8">
        <BuntingBanner />
      </div>

      {/* =====================================================================
          QUICK DETAILS TICKET STRIP
          ===================================================================== */}
      <section
        id="details"
        className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 scroll-mt-28"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { icon: Calendar, label: "Dates", value: CARNIVAL_INFO.dates },
            { icon: Clock, label: "Time", value: CARNIVAL_INFO.time },
            { icon: Users, label: "Ages", value: CARNIVAL_INFO.ages },
            { icon: Tag, label: "Price", value: CARNIVAL_INFO.price },
            {
              icon: Phone,
              label: "Contact",
              value: CARNIVAL_INFO.contactDisplay,
            },
            { icon: MapPin, label: "Venue", value: "Maharani Peta, Jeypore" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                whileHover={{ y: -3, rotate: idx % 2 === 0 ? -1 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="bg-[#FFFDF7] border-[2.5px] border-[#1A2238] rounded-xl p-3.5 shadow-[4px_4px_0_#1A2238] flex flex-col justify-between"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#C82333]">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </div>
                <p className="font-bold text-sm text-[#1A2238] mt-1.5 leading-snug">
                  {item.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          4 MINIATURE CARNIVAL BOOTHS
          ===================================================================== */}
      <section
        id="booths"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 scroll-mt-28 relative"
      >
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3 relative">
          <div className="hidden sm:block absolute -left-10 -top-4">
            <DieCutSticker tilt={-8} parallaxOffset={12}>
              <FoilSheetSticker className="w-16 h-16" />
            </DieCutSticker>
          </div>
          <div className="hidden sm:block absolute -right-10 -top-4">
            <DieCutSticker tilt={8} parallaxOffset={-12}>
              <GlueBottleSticker className="w-16 h-16" />
            </DieCutSticker>
          </div>

          <span className="inline-block px-4 py-1 rounded-md bg-[#2A7B76] text-[#FDF6E7] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238] -rotate-1">
            Step Inside The Big Top
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-[#1A2238]">
            3 Craft Booths to Explore
          </h2>
          <p className="font-serif-vintage text-[#1A2238]/80 text-base sm:text-lg">
            Hover or tap any booth to light up its canopy and pop its craft
            sticker!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRAFT_BOOTHS.map((booth, index) => {
            const isLit = hoveredBooth === booth.id;

            return (
              <motion.article
                key={booth.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                onHoverStart={() => setHoveredBooth(booth.id)}
                onHoverEnd={() => setHoveredBooth(null)}
                onTap={() =>
                  setHoveredBooth((prev) =>
                    prev === booth.id ? null : booth.id
                  )
                }
                className="relative group"
              >
                {/* Pop-out Corner Die-Cut Sticker */}
                <motion.div
                  animate={
                    isLit
                      ? { x: 14, y: -18, rotate: 10, scale: 1.12 }
                      : { x: 0, y: 0, rotate: -6, scale: 0.95 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                  className="absolute -top-5 -right-3 z-20 pointer-events-none drop-shadow-[0_6px_0_rgba(26,34,56,0.22)]"
                >
                  <BoothCornerSticker craftId={booth.id} />
                </motion.div>

                <div className="carnival-card rounded-3xl overflow-hidden flex flex-col h-full">
                  {/* Striped Booth Canopy */}
                  <div className="h-6 w-full carnival-awning-sm border-b-[3px] border-[#1A2238]" />

                  {/* Canopy Marquee Bulbs Bar */}
                  <div className="bg-[#1A2238] px-4 py-2 flex items-center justify-between border-b-[3px] border-[#1A2238]">
                    <div className="flex items-center gap-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                            isLit
                              ? "bg-[#FFF8D6] shadow-[0_0_10px_3px_rgba(232,168,56,0.95)] scale-110"
                              : "bg-[#E8A838]/45"
                          }`}
                        />
                      ))}
                    </div>

                    <span className="font-display text-xs sm:text-sm tracking-widest uppercase text-[#E8A838]">
                      {booth.boothNumber}
                    </span>

                    <span className="px-2.5 py-0.5 rounded-md bg-[#FDF6E7] text-[#1A2238] border-2 border-[#1A2238] text-[11px] font-extrabold uppercase">
                      {booth.sticker}
                    </span>
                  </div>

                  {/* Retro Risograph Illustration */}
                  <div className="p-5 pb-0">
                    <div className="rounded-2xl border-[3px] border-[#1A2238] overflow-hidden bg-[#FDF6E7] shadow-[4px_4px_0_#E8A838]">
                      <BoothRisographArt craftId={booth.id} />
                    </div>
                  </div>

                  {/* Booth Copy */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#1A2238]">
                        {booth.title}
                      </h3>
                      <p className="font-serif-vintage text-sm font-bold text-[#C82333] mt-1">
                        {booth.tagline}
                      </p>
                      <p className="text-sm text-[#1A2238]/85 leading-relaxed mt-3">
                        {booth.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t-2 border-dashed border-[#1A2238]/20 flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold">
                        ₹{booth.price}
                      </span>
                      <Link
                        href={`/apply?craft=${encodeURIComponent(
                          booth.shortLabel
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C82333] hover:underline"
                      >
                        <span>Pick This Booth</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          MATERIALS REQUIRED POSTER
          ===================================================================== */}
      <section
        id="materials"
        className="max-w-4xl mx-auto px-4 sm:px-6 mt-20 scroll-mt-28 relative"
      >
        <div className="hidden sm:block absolute -top-7 -left-5 z-20">
          <DieCutSticker tilt={-8} parallaxOffset={14}>
            <GlueBottleSticker className="w-20 h-20" />
          </DieCutSticker>
        </div>

        <div className="carnival-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-dashed border-[#1A2238]/30 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#E8A838] border-[3px] border-[#1A2238] flex items-center justify-center shadow-[3px_3px_0_#1A2238]">
                <ClipboardList className="w-6 h-6 text-[#1A2238]" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#1A2238]">
                  Materials Required
                </h2>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#C82333]">
                  Carnival Supply Checklist
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#1A2238]">
              Complete Supply List
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {MATERIALS_GROUPS.map((group) => (
              <div
                key={group.category}
                className="bg-[#FDF6E7] border-[2.5px] border-[#1A2238] rounded-2xl overflow-hidden shadow-[4px_4px_0_#1A2238]"
              >
                <div
                  className="px-4 py-2.5 border-b-[2.5px] border-[#1A2238] flex items-center justify-between"
                  style={{
                    backgroundColor: group.accentColor,
                    color:
                      group.accentColor === "#E8A838" ? "#1A2238" : "#FDF6E7",
                  }}
                >
                  <h3 className="font-display text-lg tracking-wide">
                    {group.category}
                  </h3>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider opacity-90">
                    {group.items.length} items
                  </span>
                </div>
                <ul className="p-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={`${group.category}-${item}`}
                      className="flex items-start gap-2.5 text-sm font-semibold text-[#1A2238]"
                    >
                      <Star className="w-4 h-4 text-[#C82333] fill-[#E8A838] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs font-bold text-[#2A7B76] text-center">
            Questions about supplies? Call or WhatsApp us at{" "}
            <a
              href={`tel:${CARNIVAL_INFO.contactDisplay.replace(/\s+/g, "")}`}
              className="underline text-[#C82333]"
            >
              {CARNIVAL_INFO.contactDisplay}
            </a>
            .
          </p>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA TICKET BOOTH
          ===================================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-16 relative">
        <div className="hidden sm:block absolute -top-6 -right-4 z-20">
          <DieCutSticker tilt={8} parallaxOffset={-12}>
            <AdmitOneStampSticker className="w-32 h-16" />
          </DieCutSticker>
        </div>

        <div className="rounded-3xl border-[4px] border-[#1A2238] bg-[#C82333] text-[#FDF6E7] shadow-[8px_8px_0_#1A2238] p-8 sm:p-12 text-center space-y-5 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest">
            <Ticket className="w-4 h-4" />
            Limited Fairground Seats
          </div>
          <h2 className="font-display text-3xl sm:text-5xl leading-tight">
            Ready to Join The Craft Carnival?
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-[#FDF6E7]/90">
            Reserve your spot in under a minute! Stamp your favorite craft
            passes, tear your ticket stub, and download your official pass.
          </p>
          <div className="pt-2">
            <Link
              href="/apply"
              className="ticket-btn inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#E8A838] text-[#1A2238] font-extrabold text-lg"
            >
              <Ticket className="w-5 h-5" />
              <span>Apply Now &amp; Get Ticket</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
