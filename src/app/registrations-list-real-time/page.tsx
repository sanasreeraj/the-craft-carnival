"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  Download,
  Search,
  Ticket,
  Users,
  IndianRupee,
  ArrowLeft,
  Radio,
  AlertCircle,
} from "lucide-react";
import { CRAFT_BOOTHS, calculateTotalFee } from "@/lib/carnival-data";

interface RegistrationRow {
  id: number;
  ticket_code: string;
  name: string;
  age: number;
  contact: string;
  interests: string[];
  created_at: string;
}

const POLL_INTERVAL_MS = 5000;

export default function RegistrationsLivePage() {
  const [registrations, setRegistrations] = useState<RegistrationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [search, setSearch] = useState("");
  const [craftFilter, setCraftFilter] = useState("ALL");

  const fetchList = useCallback(async () => {
    try {
      const res = await fetch("/api/registrations", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load registrations.");
        return;
      }
      setRegistrations(data.registrations ?? []);
      setLastUpdated(data.updatedAt ?? new Date().toISOString());
      setError(null);
    } catch {
      setError("Network error while fetching live registrations.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const handleManualRefresh = () => {
    setRefreshing(true);
    void fetchList();
  };

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      void fetchList();
    }, 0);
    if (!autoRefresh) {
      return () => clearTimeout(initialTimer);
    }
    const pollTimer = setInterval(() => {
      void fetchList();
    }, POLL_INTERVAL_MS);
    return () => {
      clearTimeout(initialTimer);
      clearInterval(pollTimer);
    };
  }, [autoRefresh, fetchList]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return registrations.filter((r) => {
      const matchesCraft =
        craftFilter === "ALL" ||
        (Array.isArray(r.interests) && r.interests.includes(craftFilter));
      if (!matchesCraft) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.ticket_code.toLowerCase().includes(q) ||
        r.contact.toLowerCase().includes(q)
      );
    });
  }, [registrations, search, craftFilter]);

  const stats = useMemo(() => {
    const totalRegistrations = filtered.length;
    const totalPasses = filtered.reduce(
      (sum, r) => sum + (Array.isArray(r.interests) ? r.interests.length : 0),
      0
    );
    const totalFee = filtered.reduce(
      (sum, r) => sum + calculateTotalFee(Array.isArray(r.interests) ? r.interests : []),
      0
    );
    return { totalRegistrations, totalPasses, totalFee };
  }, [filtered]);

  const handleExportCsv = () => {
    const headers = [
      "Ticket Code",
      "Name",
      "Age",
      "Contact",
      "Crafts",
      "Fee (INR)",
      "Registered At",
    ];
    const rows = filtered.map((r) => {
      const fee = calculateTotalFee(r.interests ?? []);
      const crafts = (r.interests ?? []).join(" | ");
      return [
        r.ticket_code,
        r.name,
        String(r.age),
        r.contact,
        crafts,
        String(fee),
        new Date(r.created_at).toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        }),
      ]
        .map((cell) => `"${cell.replace(/"/g, '""')}"`)
        .join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "craft-carnival-registrations.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-extrabold text-[#C82333] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to The Craft Carnival</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAutoRefresh((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-[#1A2238] text-xs font-extrabold cursor-pointer transition-colors ${
              autoRefresh
                ? "bg-[#2A7B76] text-[#FDF6E7]"
                : "bg-[#FFFDF7] text-[#1A2238]"
            }`}
          >
            <Radio
              className={`w-3.5 h-3.5 ${autoRefresh ? "animate-pulse text-[#E8A838]" : ""}`}
            />
            <span>{autoRefresh ? "LIVE (5s)" : "Live Paused"}</span>
          </button>

          <button
            type="button"
            onClick={handleManualRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-[#1A2238] bg-[#FFFDF7] text-xs font-extrabold hover:bg-[#E8A838]/30 transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="ticket-btn inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E8A838] text-[#1A2238] text-xs font-extrabold cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Header Banner */}
      <div className="carnival-card rounded-3xl overflow-hidden">
        <div className="bg-[#C82333] text-[#FDF6E7] px-6 py-5 border-b-[3px] border-[#1A2238] flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E8A838] block">
              Real-Time Ticket Ledger
            </span>
            <h1 className="font-display text-2xl sm:text-3xl">
              Live Registrations
            </h1>
          </div>
          {lastUpdated && (
            <span className="text-xs font-bold bg-[#1A2238] text-[#FDF6E7] px-3 py-1.5 rounded-lg border border-[#E8A838]/50">
              Updated:{" "}
              {new Date(lastUpdated).toLocaleTimeString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}
            </span>
          )}
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 sm:p-6 bg-[#FDF6E7] border-b-[3px] border-dashed border-[#1A2238]/25">
          <div className="bg-[#FFFDF7] border-2 border-[#1A2238] rounded-2xl p-4 shadow-[3px_3px_0_#1A2238] flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#C82333] text-[#FDF6E7] border-2 border-[#1A2238] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A2238]/70 block">
                Registrations
              </span>
              <span className="font-display text-2xl text-[#1A2238]">
                {stats.totalRegistrations}
              </span>
            </div>
          </div>

          <div className="bg-[#FFFDF7] border-2 border-[#1A2238] rounded-2xl p-4 shadow-[3px_3px_0_#1A2238] flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E8A838] text-[#1A2238] border-2 border-[#1A2238] flex items-center justify-center shrink-0">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A2238]/70 block">
                Craft Passes
              </span>
              <span className="font-display text-2xl text-[#1A2238]">
                {stats.totalPasses}
              </span>
            </div>
          </div>

          <div className="bg-[#FFFDF7] border-2 border-[#1A2238] rounded-2xl p-4 shadow-[3px_3px_0_#1A2238] flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#2A7B76] text-[#FDF6E7] border-2 border-[#1A2238] flex items-center justify-center shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A2238]/70 block">
                Total Fees
              </span>
              <span className="font-display text-2xl text-[#C82333]">
                ₹{stats.totalFee.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Search & Craft Filter */}
        <div className="p-5 sm:px-6 flex flex-col md:flex-row gap-3 bg-[#FFFDF7] border-b-2 border-[#1A2238]/15">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#1A2238]/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ticket code (TCC-...), or phone..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FDF6E7] border-2 border-[#1A2238] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#E8A838]"
            />
          </div>

          <select
            value={craftFilter}
            onChange={(e) => setCraftFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-[#FDF6E7] border-2 border-[#1A2238] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#E8A838]"
          >
            <option value="ALL">All Craft Booths</option>
            {CRAFT_BOOTHS.map((b) => (
              <option key={b.id} value={b.shortLabel}>
                {b.shortLabel}
              </option>
            ))}
          </select>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 bg-[#FFFDF7]">
          {error && (
            <div className="mb-4 flex items-start gap-2.5 p-4 rounded-2xl bg-[#C82333]/10 border-2 border-[#C82333] text-[#9E1B24] text-sm font-bold">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center font-bold text-[#1A2238]/70">
              Loading live registrations...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-display text-xl text-[#1A2238]">
                No registrations found yet
              </p>
              <p className="text-sm text-[#1A2238]/70">
                New sign-ups from <code>/apply</code> will appear here
                automatically.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b-[2.5px] border-[#1A2238] text-[11px] font-extrabold uppercase tracking-wider text-[#C82333]">
                    <th className="py-3 pr-4">Ticket</th>
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 pr-4">Age</th>
                    <th className="py-3 pr-4">Contact</th>
                    <th className="py-3 pr-4">Selected Crafts</th>
                    <th className="py-3 pr-4">Fee</th>
                    <th className="py-3">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A2238]/15">
                  {filtered.map((row) => {
                    const fee = calculateTotalFee(row.interests ?? []);
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-[#FDF6E7]/80 transition-colors"
                      >
                        <td className="py-3.5 pr-4 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-md bg-[#E8A838] border-2 border-[#1A2238] font-display text-xs text-[#1A2238]">
                            {row.ticket_code}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 font-extrabold text-[#1A2238]">
                          {row.name}
                        </td>
                        <td className="py-3.5 pr-4 font-semibold">
                          {row.age}
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap font-semibold">
                          <a
                            href={`tel:${row.contact.replace(/\s+/g, "")}`}
                            className="hover:text-[#C82333] hover:underline"
                          >
                            {row.contact}
                          </a>
                        </td>
                        <td className="py-3.5 pr-4">
                          <div className="flex flex-wrap gap-1.5">
                            {(row.interests ?? []).map((craft) => (
                              <span
                                key={craft}
                                className="px-2.5 py-0.5 rounded-full bg-[#FDF6E7] border border-[#1A2238] text-xs font-bold"
                              >
                                {craft}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap font-extrabold text-[#C82333]">
                          ₹{fee.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3.5 whitespace-nowrap text-xs font-semibold text-[#1A2238]/70">
                          {new Date(row.created_at).toLocaleString("en-IN", {
                            timeZone: "Asia/Kolkata",
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
