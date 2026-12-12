"use client";

import HotelCard from "../common/HotelCard";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { curatedHotels } from "@/data/travelServices";

const HotelBooking = () => {
  const featuredHotels = curatedHotels.slice(0, 3);

  return (
    <section className="py-20 bg-[var(--surface-subtle)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
              Handpicked Stays
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Hotels &amp; Luxury Resorts
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
              Curated resorts, heritage palaces, and city-center hotels matched to your budget and itinerary.
            </p>
          </div>
          <Link
            to="/hotels"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand-primary)] transition shrink-0"
          >
            <span>Explore All Hotels</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotelBooking;
