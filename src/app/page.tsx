"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Sparkles,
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
  MATERIALS_STATUS,
} from "@/lib/carnival-data";
import { BuntingBanner } from "@/components/BuntingBanner";

export default function HomePage() {
  return (
    <div className="pb-12">
      {/* GRAND MARQUEE HERO */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="carnival-card rounded-3xl overflow-hidden bg-[#FFFDF7]">
          {/* Top Marquee Banner Strip */}
          <div className="bg-[#B22222] text-[#FFF8E7] px-4 py-2.5 border-b-[3px] border-[#231815] flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#F7CA4D] text-[#F7CA4D]" />
              Grand Winter Craft Fair
            </span>
            <span>•</span>
            <span>{CARNIVAL_INFO.dates}</span>
            <span>•</span>
            <span>{CARNIVAL_INFO.time}</span>
            <span>•</span>
            <span>Jeypore</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 relative">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6A817] text-[#231815] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#231815] -rotate-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Ages {CARNIVAL_INFO.ages}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F6E78] text-[#FFF8E7] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#231815] rotate-1">
                  <Tag className="w-3.5 h-3.5" />
                  Price: {CARNIVAL_INFO.price}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#B22222] leading-[1.06] drop-shadow-[2px_2px_0_#E6A817]">
                {CARNIVAL_INFO.title}
              </h1>

              <p className="font-serif-vintage text-lg sm:text-xl text-[#231815]/90 font-semibold leading-snug">
                Step right up for 7 magical afternoons of Calligraphy, Metal
                Embossing, Gouache Art &amp; Paper-Cut Illustrations!
              </p>

              <div className="bg-[#FFF8E7] border-2 border-dashed border-[#231815] rounded-2xl p-4 space-y-2 text-sm">
                <p className="font-bold text-[#231815]">
                  <span className="text-[#B22222] uppercase tracking-wide text-xs block">
                    Hosted By
                  </span>
                  {CARNIVAL_INFO.hosts}
                </p>
                <p className="text-[#231815]/80 flex items-center gap-2 font-medium">
                  <MapPin className="w-4 h-4 text-[#B22222] shrink-0" />
                  <span>{CARNIVAL_INFO.location}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/apply"
                  className="carnival-btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B22222] text-[#FFF8E7] font-extrabold text-base"
                >
                  <Ticket className="w-5 h-5 text-[#F7CA4D]" />
                  <span>Grab Your Ticket</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#booths"
                  className="carnival-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFF8E7] text-[#231815] font-extrabold text-base"
                >
                  <span>Explore 4 Booths</span>
                </Link>
              </div>
            </div>

            {/* Right Hero Illustration */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl border-[3px] border-[#231815] overflow-hidden shadow-[6px_6px_0_#E6A817] bg-[#F5E6C4]">
                <Image
                  src="/images/hero-carnival-banner.jpg"
                  alt="The Craft Carnival vintage fairground tent and craft table"
                  width={900}
                  height={620}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Floating Vintage Sticker */}
              <div className="hidden sm:flex flex-col items-center justify-center w-24 h-24 rounded-full bg-[#E6A817] border-[3px] border-[#231815] shadow-[4px_4px_0_#231815] absolute -bottom-5 -left-5 -rotate-12 text-center p-2">
                <span className="font-display text-xs text-[#231815] leading-tight">
                  ADMIT
                  <br />
                  ONE
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B22222] mt-0.5">
                  25–31 Dec
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK DETAILS TICKET STRIP */}
      <section
        id="details"
        className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 scroll-mt-28"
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
            { icon: MapPin, label: "Location", value: "Maharani Peta, Jeypore" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="bg-[#FFFDF7] border-2 border-[#231815] rounded-2xl p-3.5 shadow-[3px_3px_0_#231815] flex flex-col justify-between"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#B22222]">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </div>
                <p className="font-bold text-sm text-[#231815] mt-1.5 leading-snug">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-8">
        <BuntingBanner />
      </div>

      {/* 4 CRAFT BOOTHS SECTION */}
      <section
        id="booths"
        className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 scroll-mt-28"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="inline-block px-4 py-1 rounded-full bg-[#B22222] text-[#FFF8E7] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-widest shadow-[2px_2px_0_#231815]">
            Inside The Big Top
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#231815]">
            What We Will Teach
          </h2>
          <p className="text-[#231815]/80 text-base">
            Four hands-on carnival craft booths designed for beginners and
            creative explorers aged 12+.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CRAFT_BOOTHS.map((booth, index) => (
            <motion.article
              key={booth.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="carnival-card rounded-3xl overflow-hidden flex flex-col"
            >
              {/* Booth Awning Header */}
              <div
                className="px-5 py-2.5 border-b-[3px] border-[#231815] flex items-center justify-between text-[#FFF8E7]"
                style={{ backgroundColor: booth.accentColor }}
              >
                <span className="font-display text-sm tracking-wider uppercase">
                  {booth.boothNumber}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8E7] text-[#231815] border-2 border-[#231815] text-[11px] font-extrabold uppercase">
                  {booth.sticker}
                </span>
              </div>

              {/* Booth Image */}
              <div className="p-5 pb-0">
                <div className="relative aspect-square w-full rounded-2xl border-[3px] border-[#231815] overflow-hidden bg-[#F5E6C4]">
                  <Image
                    src={booth.image}
                    alt={booth.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Booth Description */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display text-2xl text-[#231815]">
                    {booth.title}
                  </h3>
                  <p className="font-serif-vintage text-sm font-bold text-[#B22222] mt-1">
                    {booth.tagline}
                  </p>
                  <p className="text-sm text-[#231815]/85 leading-relaxed mt-3">
                    {booth.description}
                  </p>
                </div>

                <div className="pt-2 border-t-2 border-dashed border-[#231815]/20 flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#231815]/60">
                    Included in Workshop
                  </span>
                  <Link
                    href={`/apply?craft=${encodeURIComponent(booth.shortLabel)}`}
                    className="text-xs font-extrabold text-[#B22222] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Pick this craft</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* MATERIALS REQUIRED SECTION */}
      <section
        id="materials"
        className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 scroll-mt-28"
      >
        <div className="carnival-card-gold rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-dashed border-[#231815]/30 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E6A817] border-[3px] border-[#231815] flex items-center justify-center shadow-[3px_3px_0_#231815]">
                <ClipboardList className="w-6 h-6 text-[#231815]" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#231815]">
                  Materials Required
                </h2>
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#B22222]">
                  Carnival Supply Checklist
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#FFF8E7] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-wider">
              List Coming Soon
            </span>
          </div>

          <div className="mt-6">
            {MATERIALS_STATUS.comingSoon ? (
              <div className="bg-[#FFF8E7] border-2 border-[#231815] rounded-2xl p-5 space-y-3">
                <p className="text-sm sm:text-base text-[#231815]/90 leading-relaxed font-medium">
                  {MATERIALS_STATUS.note}
                </p>
                <p className="text-xs font-bold text-[#1F6E78]">
                  Questions about supplies? Call or WhatsApp us at{" "}
                  <a
                    href={`tel:${CARNIVAL_INFO.contactDisplay.replace(/\s+/g, "")}`}
                    className="underline text-[#B22222]"
                  >
                    {CARNIVAL_INFO.contactDisplay}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MATERIALS_STATUS.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 bg-[#FFF8E7] border-2 border-[#231815] rounded-xl px-4 py-2.5 text-sm font-semibold"
                  >
                    <Star className="w-4 h-4 text-[#E6A817] fill-[#E6A817] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* FINAL CTA TICKET BOOTH */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-16">
        <div className="rounded-3xl border-[3px] border-[#231815] bg-[#B22222] text-[#FFF8E7] shadow-[8px_8px_0_#231815] p-8 sm:p-12 text-center space-y-5 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#E6A817] text-[#231815] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-widest">
            <Ticket className="w-4 h-4" />
            Limited Fairground Seats
          </div>
          <h2 className="font-display text-3xl sm:text-5xl leading-tight">
            Ready to Join The Craft Carnival?
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-[#FFF8E7]/90">
            Reserve your spot in under a minute! Get your personalized,
            downloadable Vintage Carnival Ticket and confirm via WhatsApp.
          </p>
          <div className="pt-2">
            <Link
              href="/apply"
              className="carnival-btn inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E6A817] text-[#231815] font-extrabold text-lg"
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
