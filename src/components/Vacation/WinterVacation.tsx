"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import { MapPin, Snowflake } from "lucide-react";

const winterTrips = [
  {
    title: "Kashmir Winter Paradise",
    location: "Kashmir, India",
    image: "https://images.unsplash.com/photo-1608889175631-4d6ef4d6d0c5?auto=format&fit=crop&w=900&q=80",
    price: "₹18,999",
    to: "/product/kashmir-paradise-retreat",
  },
  {
    title: "Leh & Pangong Expedition",
    location: "Ladakh, India",
    image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=900&q=80",
    price: "₹22,999",
    to: "/product/ladakh-high-altitude-expedition",
  },
  {
    title: "Swiss Alps Snow Tour",
    location: "Switzerland",
    image: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=900&q=80",
    price: "₹1,24,999",
    to: "/product/paris-swiss-romance",
  },
  {
    title: "Royal Rajasthan Winter",
    location: "Jaipur & Udaipur",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    price: "₹21,499",
    to: "/product/rajasthan-royal-heritage",
  },
];

export default function WinterVacation() {
  return (
    <section className="py-16 bg-[var(--surface-subtle)]/50 border-y border-[var(--border-subtle)]">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
              <Snowflake size={14} /> Winter Escapes
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              Winter Vacation Specials
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Snowy peaks, desert heritage trails, and cozy alpine stays.
            </p>
          </div>
          <Link
            to="/packages"
            className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
          >
            View all winter deals →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {winterTrips.map((trip) => (
            <Link
              key={trip.title}
              to={trip.to as any}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm hover:shadow-xl transition"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={trip.image}
                  alt={trip.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {trip.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-1">
                  <MapPin size={12} className="text-[var(--brand-primary)]" />
                  {trip.location}
                </p>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-subtle)]">
                  <span className="font-bold text-[var(--brand-primary)]">
                    {trip.price}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] text-white">
                    Explore
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
