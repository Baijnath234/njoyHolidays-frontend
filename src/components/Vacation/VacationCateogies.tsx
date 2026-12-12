"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";

const categories = [
  {
    title: "Relaxation & Beach",
    category: "Beach",
    description: "Beachfront resorts, tropical lagoons, and rejuvenating island spas.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Adventure & Trekking",
    category: "Adventure",
    description: "High-altitude passes, water sports, and curated wilderness expeditions.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cultural & Heritage",
    category: "Cultural",
    description: "Historic palaces, temple trails, and guided local cultural immersions.",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Honeymoon & Romance",
    category: "Honeymoon",
    description: "Overwater villas, candlelight dining, and intimate private getaways.",
    image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Family Holidays",
    category: "Family",
    description: "Theme parks, wildlife safaris, and kid-friendly resort itineraries.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Luxury Escapes",
    category: "Luxury",
    description: "5-star hotels, private chauffeur transfers, and VIP experiences.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  },
];

export default function VacationCategories() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
          Travel Styles
        </p>
        <h2 className="text-3xl font-bold text-[var(--text-primary)]">
          Choose Your Vacation Style
        </h2>
        <p className="text-sm text-[var(--text-muted)] mt-2 max-w-2xl mx-auto">
          Filter packages directly by the kind of holiday experience you have in mind.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.title}
            to="/packages"
            search={{ category: cat.category } as any}
            className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition h-64"
          >
            <Image
              src={cat.image}
              alt={cat.title}
              fill
              className="object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-xl font-bold text-white">{cat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-1.5">
                {cat.description}
              </p>
              <span className="mt-4 w-fit bg-sky-500 group-hover:bg-sky-400 text-slate-950 font-semibold px-4 py-1.5 rounded-full text-xs transition">
                Browse {cat.category} →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
