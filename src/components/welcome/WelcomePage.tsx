"use client";

import Image from "@/components/common/AppImage";
import { motion } from "framer-motion";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Calendar,
  Compass,
  Hotel,
  MapPin,
  Plane,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Stamp,
} from "lucide-react";
import Banner1 from "../../../public/asset/images/Dadra.jpg";

type HeroTab = "packages" | "flights" | "hotels" | "visa";

const trendingDestinations = [
  { label: "Bali", q: "Bali" },
  { label: "Dubai", q: "Dubai" },
  { label: "Maldives", q: "Maldives" },
  { label: "Kashmir", q: "Kashmir" },
  { label: "Kerala", q: "Kerala" },
  { label: "Ladakh", q: "Ladakh" },
];

export default function WelcomePage({
  onReplayIntro,
}: {
  onReplayIntro?: () => void;
}) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<HeroTab>("packages");
  const [packageQuery, setPackageQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState("All");

  const [flightFrom, setFlightFrom] = useState("");
  const [flightTo, setFlightTo] = useState("");
  const [flightDate, setFlightDate] = useState("");

  const [hotelCity, setHotelCity] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");

  const [visaCountry, setVisaCountry] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "packages") {
      if (packageQuery.trim()) {
        navigate({ to: "/packages", search: { q: packageQuery.trim(), region: regionFilter !== "All" ? regionFilter : undefined } as any });
      } else {
        navigate({ to: "/packages", search: (regionFilter !== "All" ? { region: regionFilter } : {}) as any });
      }
      return;
    }
    if (activeTab === "flights") {
      navigate({
        to: "/flight",
        search: {
          from: flightFrom || undefined,
          to: flightTo || undefined,
          date: flightDate || undefined,
        } as any,
      });
      return;
    }
    if (activeTab === "hotels") {
      navigate({
        to: "/hotels",
        search: {
          city: hotelCity || undefined,
          checkIn: hotelCheckIn || undefined,
        } as any,
      });
      return;
    }
    navigate({
      to: "/visa",
      search: { country: visaCountry || undefined } as any,
    });
  };

  const tabs: { id: HeroTab; label: string; icon: React.ReactNode }[] = [
    { id: "packages", label: "Tour Packages", icon: <Compass size={16} /> },
    { id: "flights", label: "Flights", icon: <Plane size={16} /> },
    { id: "hotels", label: "Hotels", icon: <Hotel size={16} /> },
    { id: "visa", label: "Visa Help", icon: <Stamp size={16} /> },
  ];

  return (
    <section className="relative pt-20 overflow-hidden">
      {/* Hero Background Wrapper */}
      <div className="relative min-h-[600px] lg:min-h-[650px] flex items-center py-14 sm:py-20">
        <Image
          src={Banner1}
          alt="Scenic coastal destination"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/85" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Top Trust Pill & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto text-white mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/15 backdrop-blur-md border border-white/20 text-sky-200 mb-5">
              <Sparkles size={14} className="text-sky-300" />
              Curated Domestic &amp; International Travel
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Discover Your Next{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-200">
                Unforgettable Escape
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
              Explore handpicked tour packages, compare itineraries and transparent pricing, and book flights, hotels, and visas in one seamless platform.
            </p>
          </motion.div>

          {/* Multi-Service Search Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-[var(--surface-elevated)]/95 backdrop-blur-xl shadow-2xl p-3 sm:p-5 text-[var(--text-primary)]"
          >
            {/* Tabs */}
            <div className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] pb-3 mb-4">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      active
                        ? "bg-[var(--brand-primary)] text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Form */}
            <form onSubmit={handleSubmit}>
              {activeTab === "packages" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-6 relative">
                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                    />
                    <input
                      type="text"
                      value={packageQuery}
                      onChange={(e) => setPackageQuery(e.target.value)}
                      placeholder="Where do you want to go? (e.g., Bali, Kashmir, Dubai)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <select
                      value={regionFilter}
                      onChange={(e) => setRegionFilter(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    >
                      <option value="All">All Regions</option>
                      <option value="Domestic">Domestic (India)</option>
                      <option value="International">International</option>
                    </select>
                  </div>
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition shadow-sm cursor-pointer"
                    >
                      <Search size={16} />
                      <span>Find Packages</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "flights" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-3">
                    <input
                      type="text"
                      value={flightFrom}
                      onChange={(e) => setFlightFrom(e.target.value)}
                      placeholder="From city (e.g., Delhi)"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <input
                      type="text"
                      value={flightTo}
                      onChange={(e) => setFlightTo(e.target.value)}
                      placeholder="To city (e.g., Dubai)"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3 relative">
                    <Calendar
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                    />
                    <input
                      type="date"
                      value={flightDate}
                      onChange={(e) => setFlightDate(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition shadow-sm cursor-pointer"
                    >
                      <Plane size={16} />
                      <span>Search Flights</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "hotels" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-6 relative">
                    <Hotel
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                    />
                    <input
                      type="text"
                      value={hotelCity}
                      onChange={(e) => setHotelCity(e.target.value)}
                      placeholder="City or resort name (e.g., Dubai, Goa, Udaipur)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <input
                      type="date"
                      value={hotelCheckIn}
                      onChange={(e) => setHotelCheckIn(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition shadow-sm cursor-pointer"
                    >
                      <Search size={16} />
                      <span>Search Hotels</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "visa" && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-9 relative">
                    <Stamp
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                    />
                    <input
                      type="text"
                      value={visaCountry}
                      onChange={(e) => setVisaCountry(e.target.value)}
                      placeholder="Destination country for visa (e.g., Dubai, Schengen, Singapore, Vietnam)"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
                    />
                  </div>
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition shadow-sm cursor-pointer"
                    >
                      <ShieldCheck size={16} />
                      <span>Check Visa Info</span>
                    </button>
                  </div>
                </div>
              )}
            </form>

            {/* Trending Destinations Strip */}
            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[var(--text-muted)]">
                  Trending:
                </span>
                {trendingDestinations.map((dest) => (
                  <Link
                    key={dest.label}
                    to="/packages"
                    search={{ q: dest.q } as any}
                    className="px-3 py-1 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--brand-soft)] text-[var(--text-secondary)] hover:text-[var(--brand-primary)] font-medium transition"
                  >
                    {dest.label}
                  </Link>
                ))}
              </div>
              <span className="text-[var(--text-muted)] hidden sm:inline">
                Zero hidden fees • 24/7 concierge support
              </span>
            </div>
          </motion.div>

          {onReplayIntro && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-sky-100 border border-white/15 backdrop-blur-md transition cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Replay Welcome Animation</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
