"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import { MapPin, Sun } from "lucide-react";

const destinations = [
  {
    title: "Goa Beach Escape",
    location: "Goa, India",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    price: "₹11,999",
    slug: "goa-beach-villa-getaway",
  },
  {
    title: "Bali Island Tour",
    location: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1544642899-f0d6e5f6ed6f?auto=format&fit=crop&w=900&q=80",
    price: "₹45,999",
    slug: "bali-adventure-2",
  },
  {
    title: "Paris & Swiss Alps",
    location: "France & Switzerland",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    price: "₹1,24,999",
    slug: "paris-swiss-romance",
  },
  {
    title: "Dubai Luxury Trip",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    price: "₹41,999",
    slug: "dubai-luxury-escape",
  },
];

export default function SummerVacation() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-500 mb-2">
            <Sun size={14} /> Summer Specials
          </span>
          <h2 className="text-3xl font-bold text-[var(--text-primary)]">
            Summer Vacation Specials
          </h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Sunlit beaches, cool alpine escapes, and island resorts curated for peak season.
          </p>
        </div>
        <Link
          to="/packages"
          className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
        >
          View all packages →
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((place) => (
          <Link
            key={place.slug}
            to="/product/$slug"
            params={{ slug: place.slug }}
            className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm hover:shadow-xl transition"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={place.image}
                alt={place.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            <div className="p-5">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {place.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-[var(--brand-primary)]" />
                {place.location}
              </p>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-subtle)]">
                <span className="font-bold text-[var(--brand-primary)]">
                  {place.price}
                </span>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[var(--brand-soft)] text-[var(--brand-primary)]">
                  Explore
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
