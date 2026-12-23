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
          <p className="text-sm text-[#FDF6E7]/80 leading-relaxed mb-4">
            A 7-day hands-on vintage fairground craft experience hosted by{" "}
            <strong className="text-[#E8A838]">{CARNIVAL_INFO.hosts}</strong>.
          </p>
          <span className="inline-block px-3 py-1 rounded-md bg-[#C82333] border-2 border-[#E8A838] text-xs font-extrabold uppercase tracking-wider">
            Ages {CARNIVAL_INFO.ages} • Price: {CARNIVAL_INFO.price}
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-serif-vintage text-lg font-bold text-[#E8A838]">
            Fairground Schedule &amp; Venue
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
            Ringmaster Contact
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

      <div className="border-t border-[#FDF6E7]/15 py-4 text-center text-xs text-[#FDF6E7]/60">
        © 2026 The Craft Carnival • Hosted by {CARNIVAL_INFO.hosts} •{" "}
        {CARNIVAL_INFO.location}
      </div>
    </footer>
  );
}
