"use client";

import { useMemo, useState } from "react";
import TripCard from "../TripCard";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Hotel, Plane, Stamp } from "lucide-react";
import { mockTrips } from "@/data/trips";
import { getMergedPackages } from "@/lib/packageStore";

const servicePillars = [
  {
    title: "Curated Tour Packages",
    desc: "Handcrafted domestic & international itineraries with clear pricing and flexible stays.",
    icon: <Compass size={22} />,
    to: "/packages",
    cta: "Browse Packages",
  },
  {
    title: "Flight Ticketing",
    desc: "Competitive domestic and international airfares with instant rescheduling support.",
    icon: <Plane size={22} />,
    to: "/flight",
    cta: "Search Flights",
  },
  {
    title: "Hotels & Resorts",
    desc: "Verified 4-star and 5-star beachfront, heritage, and mountain properties worldwide.",
    icon: <Hotel size={22} />,
    to: "/hotels",
    cta: "Explore Stays",
  },
  {
    title: "Visa & Passport Help",
    desc: "End-to-end documentation checks, appointments, and fast-track tourist & business visas.",
    icon: <Stamp size={22} />,
    to: "/visa",
    cta: "Check Requirements",
  },
];

const quickFilters = ["All", "International", "Domestic", "Honeymoon", "Adventure"] as const;

export default function Exploer() {
  const [selectedFilter, setSelectedFilter] = useState<(typeof quickFilters)[number]>("All");

  const visibleTrips = useMemo(() => {
    const uniqueTrips = getMergedPackages();
    if (selectedFilter === "All") return uniqueTrips.slice(0, 6);
    if (selectedFilter === "International" || selectedFilter === "Domestic") {
      return uniqueTrips.filter((t) => t.region === selectedFilter).slice(0, 6);
    }
    return uniqueTrips.filter((t) => t.category === selectedFilter).slice(0, 6);
  }, [selectedFilter]);

  return (
    <>
      {/* Travel Services Strip */}
      <section className="py-16 border-b border-[var(--border-subtle)] bg-[var(--surface-page)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Complete Travel Ecosystem
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Everything You Need for a Seamless Trip
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              <span>About Njoy Holidayz</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicePillars.map((item) => (
              <Link
                key={item.title}
                to={item.to as any}
                className="group p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--brand-primary)]/40 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-4 group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 flex-1">
                  {item.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)]">
                  {item.cta}
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tour Packages with Filter & Compare */}
      <section className="py-20 bg-[var(--surface-subtle)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Handpicked Packages
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Popular Tour Packages
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
                Compare transparent pricing, stays, and day-by-day itineraries. Select &ldquo;Compare&rdquo; on up to 3 packages to evaluate side by side.
              </p>
            </div>

            {/* Category Quick Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {quickFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedFilter === filter
                      ? "bg-[var(--brand-primary)] text-white shadow-sm"
                      : "bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold shadow-md hover:opacity-95 transition"
            >
              <span>Browse All {mockTrips.length - 1} Packages &amp; Filter</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
