"use client";

import Image, { StaticImageData } from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import { MapPin, Star } from "lucide-react";

export interface HotelCardData {
  id?: string;
  image: string | StaticImageData;
  name: string;
  city: string;
  country?: string;
  rating: number;
  stars?: number;
  pricePerNight?: number;
  amenities?: string[];
  tag?: string;
}

export default function HotelCard({
  hotel,
  onSelect,
}: {
  hotel: HotelCardData;
  onSelect?: (hotel: HotelCardData) => void;
}) {
  return (
    <div className="group flex flex-col h-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-200">
        <Image
          src={hotel.image}
          alt={hotel.name}
          fill
          loading="lazy"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

        {hotel.tag && (
          <span className="absolute top-3 left-3 bg-[var(--brand-primary)] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {hotel.tag}
          </span>
        )}

        <div className="absolute top-3 right-3 bg-slate-950/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full flex items-center gap-1 text-xs font-semibold">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span>{hotel.rating.toFixed(1)}</span>
        </div>

        <div className="absolute bottom-3 left-3 right-3 text-white">
          <h3 className="text-lg font-bold leading-snug line-clamp-1">
            {hotel.name}
          </h3>
          <div className="flex items-center gap-1 text-xs text-slate-200 mt-0.5">
            <MapPin size={12} className="text-sky-300 shrink-0" />
            <span>
              {hotel.city}
              {hotel.country ? `, ${hotel.country}` : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {hotel.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
              >
                {amenity}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          {hotel.pricePerNight ? (
            <div>
              <span className="text-lg font-extrabold text-[var(--text-primary)]">
                ₹{hotel.pricePerNight.toLocaleString()}
              </span>
              <span className="text-xs text-[var(--text-muted)]"> / night</span>
            </div>
          ) : (
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Best Rate Guaranteed
            </span>
          )}

          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(hotel)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition cursor-pointer"
            >
              Request Stay
            </button>
          ) : (
            <Link
              to="/hotels"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition"
            >
              Explore Stays
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
