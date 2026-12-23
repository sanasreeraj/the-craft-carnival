"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Ticket,
  Sparkles,
  Check,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { CARNIVAL_INFO, CRAFT_BOOTHS } from "@/lib/carnival-data";
import { CarnivalTicket, TicketData } from "@/components/CarnivalTicket";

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
    if (!Number.isInteger(parsedAge) || parsedAge < 12) {
      setError("The Craft Carnival is open for ages 12 and above.");
      return;
    }
    if (!contact.trim() || contact.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (interests.length === 0) {
      setError("Please tick at least one craft booth you are interested in.");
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
          contact: contact.trim(),
          interests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your registration.");
        return;
      }

      setIssuedTicket(data.registration);

      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#B22222", "#E6A817", "#FFF8E7", "#1F6E78"],
      });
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
    <div className="carnival-card rounded-3xl overflow-hidden">
      {/* Booth Header */}
      <div className="bg-[#B22222] text-[#FFF8E7] px-6 py-5 border-b-[3px] border-[#231815] flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F7CA4D] block">
            Ticket Booth • Registration
          </span>
          <h1 className="font-display text-2xl sm:text-3xl">
            Claim Your Carnival Pass
          </h1>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#E6A817] text-[#231815] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-wider">
          Ages {CARNIVAL_INFO.ages} • Price: {CARNIVAL_INFO.price}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
        {error && (
          <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-[#B22222]/10 border-2 border-[#B22222] text-[#8B1515] text-sm font-bold">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-sm font-extrabold uppercase tracking-wider text-[#231815]"
          >
            Full Name <span className="text-[#B22222]">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ananya Panda"
            className="w-full px-4 py-3 rounded-xl bg-[#FFF8E7] border-2 border-[#231815] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#E6A817]"
          />
        </div>

        {/* Age & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="age"
              className="block text-sm font-extrabold uppercase tracking-wider text-[#231815]"
            >
              Age (12+) <span className="text-[#B22222]">*</span>
            </label>
            <input
              id="age"
              type="number"
              min={12}
              max={120}
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 16"
              className="w-full px-4 py-3 rounded-xl bg-[#FFF8E7] border-2 border-[#231815] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#E6A817]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact"
              className="block text-sm font-extrabold uppercase tracking-wider text-[#231815]"
            >
              Contact / WhatsApp <span className="text-[#B22222]">*</span>
            </label>
            <input
              id="contact"
              type="tel"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="e.g. +91 9876543210"
              className="w-full px-4 py-3 rounded-xl bg-[#FFF8E7] border-2 border-[#231815] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#E6A817]"
            />
          </div>
        </div>

        {/* Interested In (Multiple Checkboxes) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="block text-sm font-extrabold uppercase tracking-wider text-[#231815]">
              Interested In (Select one or more){" "}
              <span className="text-[#B22222]">*</span>
            </label>
            <button
              type="button"
              onClick={selectAllCrafts}
              className="text-xs font-extrabold text-[#B22222] hover:underline cursor-pointer"
            >
              {interests.length === CRAFT_BOOTHS.length
                ? "Clear All"
                : "Select All 4 Crafts"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CRAFT_BOOTHS.map((booth) => {
              const checked = interests.includes(booth.shortLabel);
              return (
                <label
                  key={booth.id}
                  className={`flex items-start gap-3 p-4 rounded-2xl border-2 border-[#231815] cursor-pointer transition-all ${
                    checked
                      ? "bg-[#E6A817]/30 shadow-[3px_3px_0_#231815]"
                      : "bg-[#FFF8E7] hover:bg-[#F5E6C4]/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInterest(booth.shortLabel)}
                    className="sr-only"
                  />
                  <span
                    className={`w-6 h-6 rounded-lg border-2 border-[#231815] flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      checked ? "bg-[#B22222] text-[#FFF8E7]" : "bg-[#FFFDF7]"
                    }`}
                  >
                    {checked && <Check className="w-4 h-4 stroke-[3]" />}
                  </span>
                  <div>
                    <span className="font-bold text-sm text-[#231815] block">
                      {booth.title}
                    </span>
                    <span className="text-xs text-[#231815]/70">
                      {booth.sticker}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-2 border-dashed border-[#231815]/20">
          <p className="text-xs text-[#231815]/75 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#B22222] shrink-0" />
            <span>
              Instant downloadable ticket + WhatsApp confirmation after submit.
            </span>
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="carnival-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B22222] text-[#FFF8E7] font-extrabold text-base cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Issuing Ticket...</span>
              </>
            ) : (
              <>
                <Ticket className="w-5 h-5 text-[#F7CA4D]" />
                <span>Issue My Carnival Ticket</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#B22222] hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to The Craft Carnival</span>
      </Link>

      <Suspense
        fallback={
          <div className="carnival-card rounded-3xl p-10 text-center font-bold">
            Loading Ticket Booth...
          </div>
        }
      >
        <ApplyFormInner />
      </Suspense>
    </div>
  );
}
