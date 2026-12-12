"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import {
  Check,
  Clock,
  GitCompareArrows,
  Hotel,
  MapPin,
  Star,
  Utensils,
} from "lucide-react";
import type { Trip } from "@/data/trips";
import { useCompare } from "@/context/CompareContext";

interface TripCardProps {
  trip: Trip;
}

export default function TripCard({ trip }: TripCardProps) {
  const { toggleCompare, isInCompare } = useCompare();
  const compared = isInCompare(trip.slug);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(trip);
  };

  return (
    <Link
      to="/product/$slug"
      params={{ slug: trip.slug }}
      className="group flex flex-col h-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm hover:shadow-xl transition-all duration-300"
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden bg-slate-200">
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          loading="lazy"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

        {/* Top Left Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {trip.badge && (
            <span className="bg-[var(--brand-primary)] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
              {trip.badge}
            </span>
          )}
          {trip.region && (
            <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {trip.region}
            </span>
          )}
        </div>

        {/* Top Right Rating & Compare */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {trip.rating && (
            <span className="inline-flex items-center gap-1 bg-slate-950/75 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              {trip.rating.toFixed(1)}
            </span>
          )}
        </div>

        {/* Bottom Location & Duration on Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
          <div className="flex items-center gap-1 text-xs font-medium bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <MapPin size={12} className="text-sky-300 shrink-0" />
            <span className="truncate">{trip.locationLabel}</span>
          </div>

          <div className="flex items-center gap-1 text-xs font-medium bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full shrink-0">
            <Clock size={12} className="text-sky-300" />
            <span>{trip.duration}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2">
            {trip.title}
          </h3>
        </div>

        {trip.shortDescription && (
          <p className="text-xs sm:text-sm text-[var(--text-muted)] line-clamp-2 mb-4">
            {trip.shortDescription}
          </p>
        )}

        {/* Quick Inclusions */}
        <div className="flex flex-wrap gap-2 mb-4">
          {trip.hotelStars && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
              <Hotel size={12} className="text-[var(--brand-primary)]" />
              {trip.hotelStars}★ Stay
            </span>
          )}
          {trip.mealsIncluded && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)]">
              <Utensils size={12} className="text-[var(--brand-primary)]" />
              {trip.mealsIncluded}
            </span>
          )}
          {trip.category && (
            <span className="inline-flex items-center text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--brand-soft)] text-[var(--brand-primary)]">
              {trip.category}
            </span>
          )}
        </div>

        {/* Footer Price & Actions */}
        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] flex items-end justify-between gap-3">
          <div>
            {trip.originalPrice && trip.originalPrice > trip.price && (
              <div className="text-xs text-[var(--text-muted)] line-through">
                ₹{trip.originalPrice.toLocaleString()}
              </div>
            )}
            <div className="text-xl font-extrabold text-[var(--text-primary)]">
              ₹{trip.price.toLocaleString()}
              <span className="text-xs font-normal text-[var(--text-muted)]">
                {" "}
                / {trip.unit}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCompareClick}
              title={compared ? "Remove from comparison" : "Add to compare"}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                compared
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400"
                  : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
              }`}
            >
              {compared ? <Check size={13} /> : <GitCompareArrows size={13} />}
              <span>{compared ? "Added" : "Compare"}</span>
            </button>

            <span className="inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--brand-primary)] text-white group-hover:opacity-95 transition">
              {trip.buttonLabel || "Explore"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
