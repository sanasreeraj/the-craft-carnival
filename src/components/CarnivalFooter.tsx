import Link from "next/link";
import { MapPin, Phone, Calendar, Clock, Ticket } from "lucide-react";
import { CARNIVAL_INFO } from "@/lib/carnival-data";

export function CarnivalFooter() {
  const whatsappQuickUrl = `https://wa.me/${CARNIVAL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello! I'd like to know more about The Craft Carnival workshop (25–31 Dec)."
  )}`;

  return (
    <footer className="mt-20 bg-[#1A2238] text-[#FDF6E7] border-t-[4px] border-[#E8A838]">
      <div className="h-3 w-full carnival-stripes-thin" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-2xl text-[#E8A838] mb-2">
            {CARNIVAL_INFO.title}
          </h3>
          <p className="text-sm text-[#FDF6E7]/80 leading-relaxed">
            A 7-day hands-on vintage fairground craft experience hosted by{" "}
            <strong className="text-[#E8A838]">{CARNIVAL_INFO.hosts}</strong>.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-serif-vintage text-lg font-bold text-[#E8A838]">
            Workshop Schedule &amp; Venue
          </h4>
          <p className="flex items-center gap-2.5 text-[#FDF6E7]/90">
            <Calendar className="w-4 h-4 text-[#E8A838] shrink-0" />
            <span>{CARNIVAL_INFO.dates}</span>
          </p>
          <p className="flex items-center gap-2.5 text-[#FDF6E7]/90">
            <Clock className="w-4 h-4 text-[#E8A838] shrink-0" />
            <span>{CARNIVAL_INFO.time}</span>
          </p>
          <p className="flex items-start gap-2.5 text-[#FDF6E7]/90">
            <MapPin className="w-4 h-4 text-[#E8A838] shrink-0 mt-0.5" />
            <span>{CARNIVAL_INFO.location}</span>
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-serif-vintage text-lg font-bold text-[#E8A838]">
            Contact us
          </h4>
          <a
            href={`tel:${CARNIVAL_INFO.contactDisplay.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 text-[#FDF6E7] hover:text-[#E8A838] transition-colors font-semibold"
          >
            <Phone className="w-4 h-4 text-[#E8A838] shrink-0" />
            <span>{CARNIVAL_INFO.contactDisplay}</span>
          </a>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/apply"
              className="ticket-btn inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#E8A838] text-[#1A2238] font-extrabold"
            >
              <Ticket className="w-4 h-4" />
              <span>Register at /apply</span>
            </Link>
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A7B76] text-[#FDF6E7] font-bold border-2 border-[#FDF6E7]/60 hover:border-[#E8A838] transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FDF6E7]/15 py-4 px-4 text-center text-xs text-[#FDF6E7]/75 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
        <span>© 2026 The Craft Carnival • Developed by Sana Sreeraj</span>
        <span className="inline-flex items-center gap-2.5">
          <a
            href="https://www.linkedin.com/in/sana-sreeraj/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sana Sreeraj on LinkedIn"
            title="LinkedIn"
            className="text-[#FDF6E7]/85 hover:text-[#E8A838] transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/iamsanasreeraj/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Sana Sreeraj on Instagram"
            title="Instagram"
            className="text-[#FDF6E7]/85 hover:text-[#E8A838] transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
            </svg>
          </a>
        </span>
      </div>
    </footer>
  );
}
