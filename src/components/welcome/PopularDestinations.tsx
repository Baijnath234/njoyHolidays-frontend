"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import CountUp from "react-countup";
import { ArrowUpRight } from "lucide-react";

import Maldives from "../../../public/asset/images/Maldives.jpg";
import Dubai3 from "../../../public/asset/images/Dubai3.jpg";
import Singapore from "../../../public/asset/images/Singapore.jpg";
import Thailand from "../../../public/asset/images/Thailand.jpg";
import Goa from "../../../public/asset/images/Goa.jpg";
import Kashmir from "../../../public/asset/images/JammuKashmir.jpg";
import Ladakh from "../../../public/asset/images/Ladakh.jpg";

const smallDestinations = [
  {
    img: Dubai3,
    name: "Dubai",
    tag: "From ₹41,999",
    query: "Dubai",
  },
  {
    img: Singapore,
    name: "Singapore",
    tag: "From ₹49,999",
    query: "Singapore",
  },
  {
    img: Thailand,
    name: "Thailand",
    tag: "From ₹32,999",
    query: "Thailand",
  },
  {
    img: Kashmir,
    name: "Kashmir",
    tag: "From ₹18,999",
    query: "Kashmir",
  },
  {
    img: Goa,
    name: "Goa",
    tag: "From ₹11,999",
    query: "Goa",
  },
  {
    img: Ladakh,
    name: "Ladakh",
    tag: "From ₹22,999",
    query: "Ladakh",
  },
];

const stats = [
  { value: 5000, suffix: "+", label: "Happy Travelers" },
  { value: 3500, suffix: "+", label: "Curated Trips Completed" },
  { value: 120, suffix: "+", label: "Global Destinations" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
];

export default function PopularDestinations() {
  return (
    <>
      {/* Destinations Bento Grid */}
      <section className="py-20 bg-[var(--surface-page)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Explore by Region
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Iconic Travel Destinations
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
                From tropical island lagoons to Himalayan high passes, discover your next favorite place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/domestic"
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-subtle)] transition"
              >
                Domestic India
              </Link>
              <Link
                to="/international"
                className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition"
              >
                International
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Featured Large Card */}
            <Link
              to="/packages"
              search={{ q: "Maldives" } as any}
              className="sm:col-span-2 lg:row-span-2 relative min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden group border border-[var(--border-subtle)] shadow-sm"
            >
              <Image
                src={Maldives}
                alt="Maldives"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <div className="absolute top-4 left-4 bg-white/90 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                Honeymoon Favorite
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold">Maldives</h3>
                  <p className="text-sm text-slate-200 mt-1">
                    Overwater villas &amp; coral lagoons • From ₹1,09,999 / couple
                  </p>
                </div>
                <span className="p-2.5 rounded-full bg-white/20 backdrop-blur-md group-hover:bg-[var(--brand-primary)] transition">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>

            {/* Small Destination Cards */}
            {smallDestinations.map((dest) => (
              <Link
                key={dest.name}
                to="/packages"
                search={{ q: dest.query } as any}
                className="relative h-[210px] rounded-2xl overflow-hidden group border border-[var(--border-subtle)] shadow-sm"
              >
                <Image
                  src={dest.img}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h3 className="text-lg font-bold">{dest.name}</h3>
                    <span className="text-xs text-sky-300 font-semibold">
                      {dest.tag}
                    </span>
                  </div>
                  <span className="p-1.5 rounded-full bg-white/15 backdrop-blur-md group-hover:bg-[var(--brand-primary)] transition">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Travel Metrics */}
      <section className="py-16 bg-[var(--surface-subtle)] border-y border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Every Year at Njoy Holidayz
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-2">
              Consistent service quality and dedicated on-trip support across every departure
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-center shadow-sm"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-[var(--brand-primary)]">
                  <CountUp end={stat.value} duration={2.2} enableScrollSpy scrollSpyOnce />
                  {stat.suffix}
                </div>
                <p className="text-xs sm:text-sm font-medium text-[var(--text-muted)] mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
