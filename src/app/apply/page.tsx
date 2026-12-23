"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket,
  Sparkles,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  CARNIVAL_INFO,
  CRAFT_BOOTHS,
  calculateTotalFee,
} from "@/lib/carnival-data";
import { CarnivalTicket, TicketData } from "@/components/CarnivalTicket";
import {
  DieCutSticker,
  AdmitOneStampSticker,
  MarqueeStarSticker,
  QuillNibSticker,
} from "@/components/CarnivalStickers";

function ApplyFormInner() {
  const searchParams = useSearchParams();
  const preselectedCraft = searchParams.get("craft");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [contact, setContact] = useState("");
  const [interests, setInterests] = useState<string[]>(() =>
    preselectedCraft &&
    CRAFT_BOOTHS.some((b) => b.shortLabel === preselectedCraft)
      ? [preselectedCraft]
      : []
  );
  const [submitting, setSubmitting] = useState(false);
  const [tearing, setTearing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issuedTicket, setIssuedTicket] = useState<TicketData | null>(null);

  const toggleInterest = (label: string) => {
    setInterests((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const selectAllCrafts = () => {
    const allLabels = CRAFT_BOOTHS.map((b) => b.shortLabel);
    if (interests.length === allLabels.length) {
      setInterests([]);
    } else {
      setInterests(allLabels);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedAge = Number(age);
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!Number.isInteger(parsedAge) || parsedAge < 12 || parsedAge > 99) {
      setError("Please enter a valid 2-digit age (12–99).");
      return;
    }
    if (contact.length !== 10) {
      setError("Please enter a valid 10-digit mobile number after +91.");
      return;
    }
    if (interests.length === 0) {
      setError("Please pick at least one attraction pass below.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          age: parsedAge,
          contact: `+91 ${contact}`,
          interests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your registration.");
        return;
      }

      // Trigger confetti + ticket-stub tear celebration!
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.55 },
        colors: ["#C82333", "#E8A838", "#2A7B76", "#FDF6E7"],
      });

      setTearing(true);
      setTimeout(() => {
        setIssuedTicket(data.registration);
        setTearing(false);
      }, 480);
    } catch {
      setError("Network error while saving your ticket. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setIssuedTicket(null);
    setName("");
    setAge("");
    setContact("");
    setInterests([]);
    setError(null);
  };

  if (issuedTicket) {
    return <CarnivalTicket ticket={issuedTicket} onReset={handleReset} />;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="ticket-stub-form"
        initial={{ opacity: 0, y: 18 }}
        animate={
          tearing
            ? { opacity: 0, y: -40, rotate: -3, scale: 0.94 }
            : { opacity: 1, y: 0, rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.42, ease: "easeInOut" }}
        className="relative"
      >
        {/* Scattered Die-Cut Stickers around Ticket Stub */}
        <div className="hidden md:block absolute -top-7 -right-6 z-20">
          <DieCutSticker tilt={8} parallaxOffset={10}>
            <AdmitOneStampSticker className="w-32 h-16" />
          </DieCutSticker>
        </div>
        <div className="hidden md:block absolute -bottom-7 -left-6 z-20">
          <DieCutSticker tilt={-8} parallaxOffset={-10}>
            <QuillNibSticker className="w-20 h-20" />
          </DieCutSticker>
        </div>

        {/* OVERSIZED PERFORATED CARNIVAL TICKET STUB */}
        <div className="rounded-3xl border-[4px] border-[#1A2238] bg-[#FFFDF7] shadow-[10px_10px_0_#1A2238] overflow-visible relative">
          {/* Semicircular Perforation Notches on Left & Right */}
          <span
            aria-hidden="true"
            className="hidden sm:block w-7 h-7 rounded-full bg-[#FDF6E7] border-[3px] border-[#1A2238] absolute -left-4 top-32 z-10"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block w-7 h-7 rounded-full bg-[#FDF6E7] border-[3px] border-[#1A2238] absolute -right-4 top-32 z-10"
          />

          {/* Top Ticket Stub Header */}
          <div className="rounded-t-[20px] bg-[#C82333] text-[#FDF6E7] px-6 py-5 border-b-[3px] border-dashed border-[#1A2238] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <MarqueeStarSticker className="w-9 h-9 shrink-0" />
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E8A838] block">
                  Admit One • Ticket Booth
                </span>
                <h1 className="font-display text-2xl sm:text-3xl">
                  Craft Carnival Pass
                </h1>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#1A2238]">
              Ages {CARNIVAL_INFO.ages} • Price: {CARNIVAL_INFO.price}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {error && (
              <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#C82333]/10 border-2 border-[#C82333] text-[#9E1B24] text-sm font-bold">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="name"
                className="block text-xs font-extrabold uppercase tracking-widest text-[#1A2238]"
              >
                Guest Artist Name <span className="text-[#C82333]">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Panda"
                className="w-full px-4 py-3 rounded-xl bg-[#FDF6E7] border-[2.5px] border-[#1A2238] text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#E8A838]"
              />
            </div>

            {/* Age & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="age"
                  className="block text-xs font-extrabold uppercase tracking-widest text-[#1A2238]"
                >
                  Age (12–99) <span className="text-[#C82333]">*</span>
                </label>
                <input
                  id="age"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  required
                  value={age}
                  onChange={(e) =>
                    setAge(e.target.value.replace(/\D/g, "").slice(0, 2))
                  }
                  placeholder="e.g. 16"
                  className="w-full px-4 py-3 rounded-xl bg-[#FDF6E7] border-[2.5px] border-[#1A2238] text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#E8A838]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact"
                  className="block text-xs font-extrabold uppercase tracking-widest text-[#1A2238]"
                >
                  Contact / WhatsApp <span className="text-[#C82333]">*</span>
                </label>
                <div className="flex items-stretch rounded-xl border-[2.5px] border-[#1A2238] bg-[#FDF6E7] overflow-hidden focus-within:ring-2 focus-within:ring-[#E8A838]">
                  <span className="px-3.5 py-3 bg-[#E8A838] text-[#1A2238] font-extrabold text-base border-r-[2.5px] border-[#1A2238] select-none flex items-center">
                    +91
                  </span>
                  <input
                    id="contact"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={contact}
                    onChange={(e) =>
                      setContact(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    placeholder="9876543210"
                    className="w-full px-3.5 py-3 bg-transparent text-base font-semibold focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Clickable Mini Attraction Passes (Multi-Select) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-extrabold uppercase tracking-widest text-[#1A2238]">
                  Stamp Your Attraction Passes{" "}
                  <span className="text-[#C82333]">*</span>
                </label>
                <button
                  type="button"
                  onClick={selectAllCrafts}
                  className="text-xs font-extrabold text-[#C82333] hover:underline cursor-pointer"
                >
                  {interests.length === CRAFT_BOOTHS.length
                    ? "Clear All Passes"
                    : "Stamp All 3 Passes"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CRAFT_BOOTHS.map((booth) => {
                  const checked = interests.includes(booth.shortLabel);
                  return (
                    <motion.label
                      key={booth.id}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative flex flex-col justify-between p-4 rounded-2xl border-[2.5px] border-[#1A2238] cursor-pointer transition-colors overflow-hidden ${
                        checked
                          ? "bg-[#E8A838]/30 shadow-[4px_4px_0_#1A2238]"
                          : "bg-[#FDF6E7] hover:bg-[#E8A838]/10"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInterest(booth.shortLabel)}
                        className="sr-only"
                      />

                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2A7B76]">
                          {booth.boothNumber} • {booth.sticker}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#E8A838] text-[#1A2238] border border-[#1A2238] text-[11px] font-extrabold">
                          ₹{booth.price}
                        </span>
                      </div>

                      <span className="font-display text-lg text-[#1A2238] leading-snug pr-12">
                        {booth.title}
                      </span>

                      {/* Tilted Crimson "PICKED!" Ink Seal */}
                      <AnimatePresence>
                        {checked && (
                          <motion.span
                            initial={{ scale: 2.2, opacity: 0, rotate: -28 }}
                            animate={{ scale: 1, opacity: 1, rotate: -12 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 18,
                            }}
                            className="absolute right-3 bottom-3 px-2.5 py-0.5 rounded-md border-[2.5px] border-[#C82333] text-[#C82333] font-display text-[11px] uppercase tracking-wider bg-[#FFFDF7]/90 shadow-[2px_2px_0_#C82333]"
                          >
                            PICKED!
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.label>
                  );
                })}
              </div>
            </div>

            {/* Perforated Tear Footer + Live Total + Submit */}
            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-[3px] border-dashed border-[#1A2238]/30">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#E8A838]/30 border-2 border-[#1A2238] text-xs font-extrabold text-[#1A2238]">
                  <span>Total Fee:</span>
                  <span className="text-sm text-[#C82333]">
                    ₹{calculateTotalFee(interests).toLocaleString("en-IN")}
                  </span>
                  <span className="text-[#1A2238]/70 font-bold">
                    ({interests.length}{" "}
                    {interests.length === 1 ? "craft" : "crafts"})
                  </span>
                </div>
                <p className="text-xs text-[#1A2238]/80 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#C82333] shrink-0" />
                  <span>
                    Tear stub to reveal &amp; download your Craft Carnival Pass!
                  </span>
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="ticket-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#C82333] text-[#FDF6E7] font-extrabold text-base cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Stamping Ticket...</span>
                  </>
                ) : (
                  <>
                    <Ticket className="w-5 h-5 text-[#E8A838]" />
                    <span>Tear &amp; Claim Pass</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function ApplyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#C82333] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to The Craft Carnival</span>
      </Link>

      <Suspense
        fallback={
          <div className="carnival-card rounded-3xl p-10 text-center font-bold">
            Opening Ticket Booth...
          </div>
        }
      >
        <ApplyFormInner />
      </Suspense>
    </div>
  );
}
