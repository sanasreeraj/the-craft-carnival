"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
import { CARNIVAL_INFO, calculateTotalFee } from "@/lib/carnival-data";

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

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
  return currentY;
}

async function renderTicketToPng(ticket: TicketData): Promise<string> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1400;
  const height = 740;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  // Outer parchment margin
  ctx.fillStyle = "#FDF6E7";
  ctx.fillRect(0, 0, width, height);

  const cardX = 36;
  const cardY = 36;
  const cardW = width - 72;
  const cardH = height - 72;
  const stubX = cardX + Math.round(cardW * 0.68);

  // Hard Midnight Navy drop shadow
  ctx.fillStyle = "#1A2238";
  drawRoundedRect(ctx, cardX + 12, cardY + 12, cardW, cardH, 32);
  ctx.fill();

  // Main card background
  ctx.fillStyle = "#FFFDF7";
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fill();

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.clip();

  // Top crimson banner
  const headerH = 112;
  ctx.fillStyle = "#C82333";
  ctx.fillRect(cardX, cardY, cardW, headerH);

  // Header bottom border
  ctx.fillStyle = "#1A2238";
  ctx.fillRect(cardX, cardY + headerH - 4, cardW, 4);

  // Header title
  ctx.fillStyle = "#FDF6E7";
  ctx.font = 'bold 44px "Rye", Georgia, serif';
  ctx.textBaseline = "middle";
  ctx.fillText(CARNIVAL_INFO.title.toUpperCase(), cardX + 44, cardY + headerH / 2);

  // "ADMIT ONE" marigold pill
  const pillW = 190;
  const pillH = 48;
  const pillX = cardX + cardW - pillW - 40;
  const pillY = cardY + (headerH - pillH) / 2;
  ctx.fillStyle = "#E8A838";
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 24);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#1A2238";
  ctx.stroke();

  ctx.fillStyle = "#1A2238";
  ctx.font = '800 20px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("ADMIT ONE", pillX + pillW / 2, pillY + pillH / 2 + 1);
  ctx.textAlign = "left";

  // Right gold stub background
  ctx.fillStyle = "#E8A838";
  ctx.fillRect(stubX, cardY + headerH, cardX + cardW - stubX, cardH - headerH);

  // Dashed vertical divider
  ctx.save();
  ctx.strokeStyle = "#1A2238";
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(stubX, cardY + headerH);
  ctx.lineTo(stubX, cardY + cardH);
  ctx.stroke();
  ctx.restore();

  // Left body content
  const bodyX = cardX + 44;
  const bodyMaxW = stubX - bodyX - 40;

  ctx.fillStyle = "#C82333";
  ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("CRAFT CARNIVAL PASS • GUEST ARTIST", bodyX, cardY + headerH + 44);

  ctx.fillStyle = "#1A2238";
  ctx.font = 'bold 46px "Rye", Georgia, serif';
  ctx.fillText(ticket.name, bodyX, cardY + headerH + 92, bodyMaxW);

  ctx.fillStyle = "#1A2238";
  ctx.font = '700 22px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `Age: ${ticket.age} yrs   •   Contact: ${ticket.contact}`,
    bodyX,
    cardY + headerH + 138,
    bodyMaxW
  );

  ctx.save();
  ctx.strokeStyle = "rgba(26, 34, 56, 0.25)";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(bodyX, cardY + headerH + 168);
  ctx.lineTo(stubX - 40, cardY + headerH + 168);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = "#C82333";
  ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("SELECTED CRAFT BOOTHS", bodyX, cardY + headerH + 206);

  let chipX = bodyX;
  let chipY = cardY + headerH + 230;
  ctx.font = '700 19px "Plus Jakarta Sans", Arial, sans-serif';

  for (const craft of ticket.interests) {
    const label = `★ ${craft}`;
    const textW = ctx.measureText(label).width;
    const chipW = textW + 34;
    const chipH = 42;

    if (chipX + chipW > stubX - 36) {
      chipX = bodyX;
      chipY += 54;
    }

    ctx.fillStyle = "#FDF6E7";
    drawRoundedRect(ctx, chipX, chipY, chipW, chipH, 21);
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#1A2238";
    ctx.stroke();

    ctx.fillStyle = "#1A2238";
    ctx.fillText(label, chipX + 17, chipY + chipH / 2 + 1);
    chipX += chipW + 14;
  }

  const footerY = cardY + cardH - 104;
  ctx.fillStyle = "#1A2238";
  ctx.font = '700 20px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `Dates: ${CARNIVAL_INFO.dates}   •   Time: ${CARNIVAL_INFO.time}`,
    bodyX,
    footerY
  );
  ctx.font = '600 19px "Plus Jakarta Sans", Arial, sans-serif';
  wrapText(
    ctx,
    `Venue: ${CARNIVAL_INFO.location}`,
    bodyX,
    footerY + 38,
    bodyMaxW,
    26
  );

  // Right Stub Content
  const stubCenterX = stubX + (cardX + cardW - stubX) / 2;
  ctx.textAlign = "center";

  ctx.fillStyle = "rgba(26, 34, 56, 0.78)";
  ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("TICKET NO.", stubCenterX, cardY + headerH + 74);

  ctx.fillStyle = "#1A2238";
  ctx.font = 'bold 42px "Rye", Georgia, serif';
  ctx.fillText(ticket.ticket_code, stubCenterX, cardY + headerH + 122);

  ctx.strokeStyle = "rgba(26, 34, 56, 0.35)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(stubX + 44, cardY + headerH + 185);
  ctx.lineTo(cardX + cardW - 44, cardY + headerH + 185);
  ctx.moveTo(stubX + 44, cardY + headerH + 315);
  ctx.lineTo(cardX + cardW - 44, cardY + headerH + 315);
  ctx.stroke();

  const totalFee = calculateTotalFee(ticket.interests);
  const formattedTotal = `₹${totalFee.toLocaleString("en-IN")}`;

  ctx.fillStyle = "rgba(26, 34, 56, 0.78)";
  ctx.font = '800 16px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("TOTAL FEE", stubCenterX, cardY + headerH + 216);

  ctx.fillStyle = "#C82333";
  ctx.font = 'bold 40px "Rye", Georgia, serif';
  ctx.fillText(formattedTotal, stubCenterX, cardY + headerH + 264);

  ctx.fillStyle = "rgba(26, 34, 56, 0.75)";
  ctx.font = '700 15px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText(
    `(${ticket.interests.length} ${ticket.interests.length === 1 ? "craft" : "crafts"})`,
    stubCenterX,
    cardY + headerH + 298
  );

  ctx.fillStyle = "#1A2238";
  ctx.font = '700 18px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("Hosted by", stubCenterX, cardY + headerH + 385);
  ctx.font = '800 18px "Plus Jakarta Sans", Arial, sans-serif';
  ctx.fillText("Potnuru Krutika &", stubCenterX, cardY + headerH + 416);
  ctx.fillText("Tangudu Tanisha", stubCenterX, cardY + headerH + 444);

  ctx.restore();

  // Outer crisp border
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#1A2238";
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.stroke();

  return canvas.toDataURL("image/png");
}

export function CarnivalTicket({ ticket, onReset }: CarnivalTicketProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const dataUrl = await renderTicketToPng(ticket);
      const link = document.createElement("a");
      link.download = `craft-carnival-ticket-${ticket.ticket_code}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate ticket image:", err);
      alert("Could not export ticket image. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const totalFee = calculateTotalFee(ticket.interests);
  const formattedTotal = `₹${totalFee.toLocaleString("en-IN")}`;

  const whatsappMessage = [
    `*The Craft Carnival — Registration*`,
    `*Ticket Code:* ${ticket.ticket_code}`,
    `*Name:* ${ticket.name}`,
    `*Age:* ${ticket.age}`,
    `*Contact:* ${ticket.contact}`,
    `*Interested In:* ${ticket.interests.join(", ")}`,
    `*Total Fee:* ${formattedTotal} (${ticket.interests.length} ${ticket.interests.length === 1 ? "craft" : "crafts"})`,
    `*Dates:* ${CARNIVAL_INFO.dates} (${CARNIVAL_INFO.time})`,
    `*Venue:* ${CARNIVAL_INFO.location}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${CARNIVAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-md bg-[#2A7B76] text-[#FDF6E7] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-widest shadow-[3px_3px_0_#1A2238]">
          <CheckCircle2 className="w-4 h-4 text-[#E8A838]" />
          Seat Reserved &amp; Saved
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-[#C82333]">
          Your Craft Carnival Pass!
        </h2>
        <p className="text-sm text-[#1A2238]/80">
          Download your ticket as an image and send your registration on
          WhatsApp to confirm.
        </p>
      </div>

      {/* ON-SCREEN PERFORATED TICKET PASS */}
      <div className="p-2 sm:p-4 flex justify-center">
        <div className="w-full max-w-2xl rounded-3xl border-[4px] border-[#1A2238] bg-[#FDF6E7] shadow-[8px_8px_0_#1A2238] overflow-hidden relative">
          {/* Ticket Top Awning */}
          <div className="bg-[#C82333] text-[#FDF6E7] px-6 py-4 border-b-[3px] border-[#1A2238] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#E8A838]" />
              <span className="font-display text-xl sm:text-2xl tracking-wide">
                {CARNIVAL_INFO.title}
              </span>
            </div>
            <span className="px-3 py-1 rounded-md bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] text-xs font-extrabold uppercase tracking-wider">
              ADMIT ONE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Main Ticket Body */}
            <div className="md:col-span-8 p-6 space-y-5 bg-[#FFFDF7]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-dashed border-[#1A2238]/25 pb-4">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C82333] block">
                    Guest Artist
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#1A2238]">
                    {ticket.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#1A2238]/60 block">
                    Age / Contact
                  </span>
                  <p className="text-sm font-bold text-[#1A2238]">
                    {ticket.age} yrs • {ticket.contact}
                  </p>
                </div>
              </div>

              {/* Selected Crafts */}
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#C82333] block mb-2">
                  Selected Craft Booths
                </span>
                <div className="flex flex-wrap gap-2">
                  {ticket.interests.map((craft) => (
                    <span
                      key={craft}
                      className="px-3 py-1 rounded-full bg-[#FDF6E7] border-2 border-[#1A2238] text-xs font-extrabold text-[#1A2238]"
                    >
                      ★ {craft}
                    </span>
                  ))}
                </div>
              </div>

              {/* Schedule & Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-[#1A2238]/85">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C82333] shrink-0" />
                  <span>{CARNIVAL_INFO.dates}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C82333] shrink-0" />
                  <span>{CARNIVAL_INFO.time}</span>
                </p>
                <p className="flex items-start gap-2 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#C82333] shrink-0 mt-0.5" />
                  <span>{CARNIVAL_INFO.location}</span>
                </p>
              </div>
            </div>

            {/* Perforated Right Stub */}
            <div className="md:col-span-4 bg-[#E8A838] p-6 border-t-[3px] md:border-t-0 md:border-l-[3px] border-dashed border-[#1A2238] flex flex-col items-center justify-between text-center gap-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1A2238]/75 block">
                  Ticket No.
                </span>
                <span className="font-display text-2xl text-[#1A2238] tracking-wider">
                  {ticket.ticket_code}
                </span>
              </div>

              <div className="w-full border-y-2 border-[#1A2238]/30 py-3 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1A2238]/75 block">
                  Total Fee
                </span>
                <span className="font-display text-2xl text-[#C82333] block">
                  {formattedTotal}
                </span>
                <span className="text-[11px] font-bold text-[#1A2238]/75 block">
                  ({ticket.interests.length}{" "}
                  {ticket.interests.length === 1 ? "craft" : "crafts"})
                </span>
              </div>

              <div className="text-[11px] font-bold text-[#1A2238]/85 leading-tight">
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
          className="ticket-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#E8A838] text-[#1A2238] font-extrabold text-sm sm:text-base cursor-pointer disabled:opacity-60"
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
          className="ticket-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2A7B76] text-[#FDF6E7] font-extrabold text-sm sm:text-base"
        >
          <MessageCircle className="w-5 h-5 text-[#E8A838]" />
          <span>Send via WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-[#1A2238] bg-[#FFFDF7] text-sm font-bold hover:bg-[#FDF6E7] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Register Another</span>
        </button>
      </div>
    </motion.div>
  );
}
