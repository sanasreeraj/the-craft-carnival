"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode } from "react";

interface DieCutStickerProps {
  children: ReactNode;
  tilt?: number;
  parallaxOffset?: number;
  className?: string;
}

/**
 * Wraps any SVG sticker with die-cut vinyl spring hover/tap physics
 * and subtle scroll-linked parallax.
 */
export function DieCutSticker({
  children,
  tilt = -4,
  parallaxOffset = 18,
  className = "",
}: DieCutStickerProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);

  return (
    <motion.div
      style={{ y, rotate: tilt }}
      whileHover={{
        scale: 1.12,
        rotate: tilt > 0 ? tilt + 5 : tilt - 5,
        transition: { type: "spring", stiffness: 360, damping: 14 },
      }}
      whileTap={{
        scale: 0.94,
        transition: { type: "spring", stiffness: 450, damping: 18 },
      }}
      className={`inline-block select-none cursor-pointer drop-shadow-[0_6px_0_rgba(26,34,56,0.22)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   FLOATING DIE-CUT VINYL STICKERS (Thick #FFFDF7 border + #1A2238 ink)
   ============================================================================ */

export function FerrisWheelSticker({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      {/* Die-cut white/cream vinyl backing */}
      <circle cx="70" cy="60" r="52" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="10" />
      <path d="M40,126 L70,60 L100,126 Z" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="12" strokeLinejoin="round" />

      {/* Stand */}
      <path d="M42,124 L70,60 L98,124" fill="none" stroke="#1A2238" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="121" width="72" height="8" rx="4" fill="#C82333" stroke="#1A2238" strokeWidth="3" />

      {/* Wheel Spokes */}
      {[0, 45, 90, 135].map((deg) => (
        <line
          key={deg}
          x1="70"
          y1="18"
          x2="70"
          y2="102"
          stroke="#1A2238"
          strokeWidth="2.5"
          transform={`rotate(${deg} 70 60)`}
        />
      ))}

      {/* Outer Rim */}
      <circle cx="70" cy="60" r="42" fill="none" stroke="#C82333" strokeWidth="5" />
      <circle cx="70" cy="60" r="42" fill="none" stroke="#1A2238" strokeWidth="2" />

      {/* Gondolas */}
      {[
        { x: 70, y: 18, c: "#E8A838" },
        { x: 100, y: 30, c: "#2A7B76" },
        { x: 112, y: 60, c: "#C82333" },
        { x: 100, y: 90, c: "#E8A838" },
        { x: 70, y: 102, c: "#2A7B76" },
        { x: 40, y: 90, c: "#C82333" },
        { x: 28, y: 60, c: "#E8A838" },
        { x: 40, y: 30, c: "#2A7B76" },
      ].map((g, i) => (
        <g key={i}>
          <rect
            x={g.x - 7}
            y={g.y - 5}
            width="14"
            height="11"
            rx="3"
            fill={g.c}
            stroke="#1A2238"
            strokeWidth="2.2"
          />
        </g>
      ))}

      {/* Center Hub */}
      <circle cx="70" cy="60" r="9" fill="#E8A838" stroke="#1A2238" strokeWidth="3" />
    </svg>
  );
}

export function AdmitOneStampSticker({ className = "w-32 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 86" className={className} aria-hidden="true">
      <rect x="6" y="6" width="168" height="74" rx="10" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="8" />
      <rect x="10" y="10" width="160" height="66" rx="8" fill="#C82333" stroke="#1A2238" strokeWidth="3.5" />
      <rect x="17" y="17" width="146" height="52" rx="5" fill="none" stroke="#FDF6E7" strokeWidth="2" strokeDasharray="6 4" />
      <text
        x="90"
        y="44"
        textAnchor="middle"
        fill="#FDF6E7"
        fontSize="20"
        fontWeight="900"
        fontFamily="serif"
        letterSpacing="2"
      >
        ADMIT ONE
      </text>
      <text
        x="90"
        y="61"
        textAnchor="middle"
        fill="#E8A838"
        fontSize="10"
        fontWeight="800"
        fontFamily="sans-serif"
        letterSpacing="2.5"
      >
        ★ CRAFT FAIR ★
      </text>
    </svg>
  );
}

export function MarqueeStarSticker({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <polygon
        points="40,6 49,28 73,29 54,44 61,68 40,54 19,68 26,44 7,29 31,28"
        fill="#FFFDF7"
        stroke="#FFFDF7"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <polygon
        points="40,8 49,28 71,29 54,44 60,66 40,53 20,66 26,44 9,29 31,28"
        fill="#E8A838"
        stroke="#1A2238"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="40" r="6" fill="#C82333" stroke="#1A2238" strokeWidth="2" />
    </svg>
  );
}

export function QuillNibSticker({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="rotate(28 50 50)">
        <path d="M50,8 L68,48 L58,88 L42,88 L32,48 Z" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="10" strokeLinejoin="round" />
        <path d="M50,12 L66,48 L56,86 L44,86 L34,48 Z" fill="#E8A838" stroke="#1A2238" strokeWidth="3.5" strokeLinejoin="round" />
        <line x1="50" y1="12" x2="50" y2="52" stroke="#1A2238" strokeWidth="3" />
        <circle cx="50" cy="54" r="5" fill="#1A2238" />
        <rect x="40" y="76" width="20" height="10" rx="2" fill="#C82333" stroke="#1A2238" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function FoilSheetSticker({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect x="14" y="14" width="72" height="72" rx="10" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="10" />
      <rect x="16" y="16" width="68" height="68" rx="8" fill="#E8A838" stroke="#1A2238" strokeWidth="3.5" />
      <circle cx="50" cy="50" r="22" fill="#FDF6E7" stroke="#1A2238" strokeWidth="3" />
      <polygon
        points="50,32 55,44 68,44 58,52 62,65 50,57 38,65 42,52 32,44 45,44"
        fill="#C82333"
        stroke="#1A2238"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function GlueBottleSticker({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="rotate(-10 50 50)">
        <path d="M44,12 L56,12 L60,30 L70,36 L70,86 L30,86 L30,36 L40,30 Z" fill="#FFFDF7" stroke="#FFFDF7" strokeWidth="10" strokeLinejoin="round" />
        <polygon points="44,14 56,14 58,30 42,30" fill="#E8A838" stroke="#1A2238" strokeWidth="3" strokeLinejoin="round" />
        <rect x="31" y="32" width="38" height="54" rx="7" fill="#2A7B76" stroke="#1A2238" strokeWidth="3.5" />
        <rect x="37" y="45" width="26" height="28" rx="4" fill="#FDF6E7" stroke="#1A2238" strokeWidth="2.5" />
        <circle cx="50" cy="59" r="7" fill="#C82333" stroke="#1A2238" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function ScissorsSticker({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g transform="rotate(-18 50 50)">
        <circle cx="32" cy="72" r="14" fill="none" stroke="#FFFDF7" strokeWidth="12" />
        <circle cx="68" cy="72" r="14" fill="none" stroke="#FFFDF7" strokeWidth="12" />
        <path d="M36,60 L62,14 M64,60 L38,14" stroke="#FFFDF7" strokeWidth="14" strokeLinecap="round" />

        <path d="M36,60 L60,16" stroke="#1A2238" strokeWidth="7" strokeLinecap="round" />
        <path d="M64,60 L40,16" stroke="#1A2238" strokeWidth="7" strokeLinecap="round" />
        <path d="M36,60 L60,16" stroke="#FDF6E7" strokeWidth="3" strokeLinecap="round" />
        <path d="M64,60 L40,16" stroke="#FDF6E7" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="72" r="12" fill="none" stroke="#C82333" strokeWidth="6" />
        <circle cx="68" cy="72" r="12" fill="none" stroke="#C82333" strokeWidth="6" />
        <circle cx="32" cy="72" r="12" fill="none" stroke="#1A2238" strokeWidth="2.5" />
        <circle cx="68" cy="72" r="12" fill="none" stroke="#1A2238" strokeWidth="2.5" />
        <circle cx="50" cy="40" r="4" fill="#E8A838" stroke="#1A2238" strokeWidth="2" />
      </g>
    </svg>
  );
}

/* ============================================================================
   RETRO RISOGRAPH / SCREEN-PRINT BOOTH ILLUSTRATIONS (4 Craft Booths)
   ============================================================================ */

export function BoothRisographArt({ craftId }: { craftId: string }) {
  switch (craftId) {
    case "calligraphy":
      return (
        <svg viewBox="0 0 360 220" className="w-full h-auto" aria-hidden="true">
          <rect width="360" height="220" rx="14" fill="#FDF6E7" />
          {/* Risograph halftone background blob */}
          <circle cx="115" cy="115" r="78" fill="#E8A838" opacity="0.32" />
          <circle cx="245" cy="95" r="64" fill="#C82333" opacity="0.16" />
          {/* Scroll */}
          <rect x="46" y="34" width="210" height="152" rx="10" fill="#FFFDF7" stroke="#1A2238" strokeWidth="3.5" />
          <path d="M72,72 Q96,48 118,74 T164,72 T210,74" fill="none" stroke="#C82333" strokeWidth="4" strokeLinecap="round" />
          <text x="82" y="132" fontFamily="serif" fontWeight="900" fontSize="62" fill="#1A2238">
            Aa
          </text>
          <path d="M76,154 L224,154" stroke="#2A7B76" strokeWidth="3" strokeDasharray="7 5" />
          {/* Inkwell */}
          <rect x="262" y="116" width="56" height="58" rx="8" fill="#1A2238" stroke="#1A2238" strokeWidth="3" />
          <rect x="274" y="102" width="32" height="14" rx="3" fill="#2A7B76" stroke="#1A2238" strokeWidth="3" />
          <circle cx="290" cy="145" r="14" fill="#FDF6E7" />
          <circle cx="290" cy="145" r="7" fill="#C82333" />
          {/* Dip Pen */}
          <g transform="translate(195, 22) rotate(32)">
            <rect x="0" y="0" width="14" height="92" rx="4" fill="#C82333" stroke="#1A2238" strokeWidth="3" />
            <polygon points="0,92 14,92 7,124" fill="#E8A838" stroke="#1A2238" strokeWidth="3" />
            <line x1="7" y1="92" x2="7" y2="112" stroke="#1A2238" strokeWidth="2" />
          </g>
        </svg>
      );

    case "metal-embossing":
      return (
        <svg viewBox="0 0 360 220" className="w-full h-auto" aria-hidden="true">
          <rect width="360" height="220" rx="14" fill="#FDF6E7" />
          <circle cx="180" cy="110" r="82" fill="#2A7B76" opacity="0.18" />
          {/* Craft Mat */}
          <rect x="34" y="28" width="292" height="164" rx="12" fill="#2A7B76" stroke="#1A2238" strokeWidth="3.5" />
          {/* Embossed Copper/Gold Foil Sheet */}
          <rect x="64" y="42" width="232" height="136" rx="8" fill="#E8A838" stroke="#1A2238" strokeWidth="3.5" />
          <rect x="74" y="52" width="212" height="116" rx="4" fill="none" stroke="#FFFDF7" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* 3D Relief Medallion */}
          <circle cx="180" cy="110" r="44" fill="#F7CA4D" stroke="#1A2238" strokeWidth="3" />
          <circle cx="180" cy="110" r="32" fill="none" stroke="#C82333" strokeWidth="3" />
          <polygon
            points="180,76 189,98 213,99 194,114 200,137 180,124 160,137 166,114 147,99 171,98"
            fill="#FFFDF7"
            stroke="#1A2238"
            strokeWidth="2.5"
          />
          {/* Wooden Stylus */}
          <g transform="translate(242, 26) rotate(36)">
            <rect x="0" y="0" width="13" height="106" rx="6" fill="#C82333" stroke="#1A2238" strokeWidth="3" />
            <circle cx="6.5" cy="112" r="5" fill="#FFFDF7" stroke="#1A2238" strokeWidth="2.5" />
          </g>
        </svg>
      );

    case "gouache-art":
      return (
        <svg viewBox="0 0 360 220" className="w-full h-auto" aria-hidden="true">
          <rect width="360" height="220" rx="14" fill="#FDF6E7" />
          <circle cx="245" cy="115" r="76" fill="#E8A838" opacity="0.28" />
          {/* Painted Cotton Sheet */}
          <rect x="155" y="24" width="166" height="172" rx="10" fill="#FFFDF7" stroke="#1A2238" strokeWidth="3.5" />
          <circle cx="238" cy="106" r="48" fill="#2A7B76" stroke="#1A2238" strokeWidth="3" />
          <polygon
            points="238,68 247,94 274,94 252,110 260,136 238,120 216,136 224,110 202,94 229,94"
            fill="#E8A838"
            stroke="#1A2238"
            strokeWidth="2.5"
          />
          <circle cx="238" cy="106" r="10" fill="#C82333" stroke="#1A2238" strokeWidth="2.5" />
          {/* Wooden Palette */}
          <path
            d="M36,118 C22,74 56,36 112,36 C164,36 190,68 184,112 C178,154 140,178 106,168 C88,162 86,144 68,144 C48,144 46,150 36,118 Z"
            fill="#E8A838"
            stroke="#1A2238"
            strokeWidth="3.5"
          />
          <circle cx="68" cy="84" r="14" fill="#C82333" stroke="#1A2238" strokeWidth="2.5" />
          <circle cx="114" cy="68" r="14" fill="#2A7B76" stroke="#1A2238" strokeWidth="2.5" />
          <circle cx="148" cy="104" r="14" fill="#FFFDF7" stroke="#1A2238" strokeWidth="2.5" />
          <circle cx="116" cy="136" r="12" fill="#1A2238" />
        </svg>
      );

    default:
      // paper-cut-illustrations
      return (
        <svg viewBox="0 0 360 220" className="w-full h-auto" aria-hidden="true">
          <rect width="360" height="220" rx="14" fill="#FDF6E7" />
          {/* Layered Shadowbox */}
          <rect x="40" y="24" width="212" height="172" rx="12" fill="#1A2238" stroke="#1A2238" strokeWidth="3.5" />
          <rect x="52" y="36" width="188" height="148" rx="6" fill="#2A7B76" />
          {/* Layer 2 Hills */}
          <path d="M52,148 Q110,108 168,144 T240,136 L240,184 L52,184 Z" fill="#E8A838" stroke="#1A2238" strokeWidth="2.5" />
          {/* Layer 3 Hills */}
          <path d="M52,164 Q124,132 196,162 T240,158 L240,184 L52,184 Z" fill="#C82333" stroke="#1A2238" strokeWidth="2.5" />
          {/* Paper-Cut Hot Air Balloon */}
          <circle cx="146" cy="86" r="28" fill="#FFFDF7" stroke="#1A2238" strokeWidth="3" />
          <path d="M146,58 Q160,86 146,114 M146,58 Q132,86 146,114" fill="none" stroke="#C82333" strokeWidth="3" />
          <rect x="138" y="120" width="16" height="12" rx="2" fill="#E8A838" stroke="#1A2238" strokeWidth="2.5" />
          {/* Craft Scissors */}
          <g transform="translate(274, 52) rotate(12)">
            <path d="M16,66 L44,12 M44,66 L16,12" stroke="#1A2238" strokeWidth="6" strokeLinecap="round" />
            <circle cx="14" cy="78" r="11" fill="none" stroke="#C82333" strokeWidth="5" />
            <circle cx="46" cy="78" r="11" fill="none" stroke="#C82333" strokeWidth="5" />
          </g>
        </svg>
      );
  }
}
