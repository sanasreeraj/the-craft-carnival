"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import {
  Download,
  MessageCircle,
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { CARNIVAL_INFO } from "@/lib/carnival-data";

export interface TicketData {
  ticket_code: string;
  name: string;
  age: number;
  contact: string;
  interests: string[];
}

interface CarnivalTicketProps {
  ticket: TicketData;
  onReset: () => void;
}

export function CarnivalTicket({ ticket, onReset }: CarnivalTicketProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPng = async () => {
    if (!ticketRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(ticketRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#FFF8E7",
      });
      const link = document.createElement("a");
      link.download = `craft-carnival-ticket-${ticket.ticket_code}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate ticket image:", err);
      alert("Could not export ticket image. You can take a screenshot or use Print.");
    } finally {
      setDownloading(false);
    }
  };

  const whatsappMessage = [
    `🎪 *The Craft Carnival — Registration*`,
    `🎟️ *Ticket Code:* ${ticket.ticket_code}`,
    `👤 *Name:* ${ticket.name}`,
    `🎂 *Age:* ${ticket.age}`,
    `📞 *Contact:* ${ticket.contact}`,
    `🎨 *Interested In:* ${ticket.interests.join(", ")}`,
    `📅 *Dates:* ${CARNIVAL_INFO.dates} (${CARNIVAL_INFO.time})`,
    `📍 *Venue:* ${CARNIVAL_INFO.location}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${CARNIVAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#1F6E78] text-[#FFF8E7] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-widest">
          <CheckCircle2 className="w-4 h-4 text-[#F7CA4D]" />
          Seat Reserved &amp; Saved
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-[#B22222]">
          Your Official Carnival Ticket!
        </h2>
        <p className="text-sm text-[#231815]/80">
          Download your ticket as an image and send your registration on
          WhatsApp to confirm.
        </p>
      </div>

      {/* EXPORTABLE TICKET CARD */}
      <div className="p-2 sm:p-4 flex justify-center">
        <div
          ref={ticketRef}
          className="w-full max-w-2xl rounded-3xl border-[4px] border-[#231815] bg-[#FFF8E7] shadow-[8px_8px_0_#231815] overflow-hidden"
        >
          {/* Ticket Top Awning */}
          <div className="bg-[#B22222] text-[#FFF8E7] px-6 py-4 border-b-[3px] border-[#231815] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#F7CA4D]" />
              <span className="font-display text-xl sm:text-2xl tracking-wide">
                {CARNIVAL_INFO.title}
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E6A817] text-[#231815] border-2 border-[#231815] text-xs font-extrabold uppercase tracking-wider">
              ADMIT ONE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Main Ticket Body */}
            <div className="md:col-span-8 p-6 space-y-5 bg-[#FFFDF7]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-dashed border-[#231815]/25 pb-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B22222] block">
                    Guest Artist
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#231815]">
                    {ticket.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#231815]/60 block">
                    Age / Contact
                  </span>
                  <p className="text-sm font-bold text-[#231815]">
                    {ticket.age} yrs • {ticket.contact}
                  </p>
                </div>
              </div>

              {/* Selected Crafts */}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B22222] block mb-2">
                  Selected Craft Booths
                </span>
                <div className="flex flex-wrap gap-2">
                  {ticket.interests.map((craft) => (
                    <span
                      key={craft}
                      className="px-3 py-1 rounded-full bg-[#F5E6C4] border-2 border-[#231815] text-xs font-extrabold text-[#231815]"
                    >
                      ★ {craft}
                    </span>
                  ))}
                </div>
              </div>

              {/* Schedule & Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#231815]/85">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#B22222] shrink-0" />
                  <span>{CARNIVAL_INFO.dates}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#B22222] shrink-0" />
                  <span>{CARNIVAL_INFO.time}</span>
                </p>
                <p className="flex items-start gap-2 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#B22222] shrink-0 mt-0.5" />
                  <span>{CARNIVAL_INFO.location}</span>
                </p>
              </div>
            </div>

            {/* Perforated Right Stub */}
            <div className="md:col-span-4 bg-[#E6A817] p-6 border-t-[3px] md:border-t-0 md:border-l-[3px] border-dashed border-[#231815] flex flex-col items-center justify-between text-center gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#231815]/75 block">
                  Ticket No.
                </span>
                <span className="font-display text-2xl text-[#231815] tracking-wider">
                  {ticket.ticket_code}
                </span>
              </div>

              <div className="w-full border-y-2 border-[#231815]/30 py-3 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#231815]/75 block">
                  Workshop Fee
                </span>
                <span className="font-display text-xl text-[#B22222]">
                  {CARNIVAL_INFO.price}
                </span>
              </div>

              <div className="text-[11px] font-bold text-[#231815]/85 leading-tight">
                Hosted by
                <br />
                {CARNIVAL_INFO.hosts}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="carnival-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E6A817] text-[#231815] font-extrabold text-sm sm:text-base cursor-pointer disabled:opacity-60"
        >
          <Download className="w-5 h-5" />
          <span>
            {downloading ? "Generating PNG..." : "Download Ticket as Image"}
          </span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="carnival-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1F6E78] text-[#FFF8E7] font-extrabold text-sm sm:text-base"
        >
          <MessageCircle className="w-5 h-5 text-[#F7CA4D]" />
          <span>Send via WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 border-[#231815] bg-[#FFFDF7] text-sm font-bold hover:bg-[#F5E6C4] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Register Another</span>
        </button>
      </div>
    </div>
  );
}
