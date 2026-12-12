"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import { Check, GitCompareArrows, MapPin, Star, X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";

export default function CompareDrawer() {
  const {
    compareList,
    isCompareOpen,
    setIsCompareOpen,
    removeCompare,
    clearCompare,
  } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <>
      {/* Sticky Bottom Compare Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]/95 backdrop-blur-xl shadow-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
            <GitCompareArrows size={16} className="text-[var(--brand-primary)]" />
            <span>Compare ({compareList.length}/3)</span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {compareList.map((item) => (
              <div
                key={item.slug}
                className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)]"
              >
                <span className="max-w-[120px] truncate">{item.title}</span>
                <button
                  type="button"
                  onClick={() => removeCompare(item.slug)}
                  aria-label={`Remove ${item.title}`}
                  className="p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-1.5 cursor-pointer"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => setIsCompareOpen(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition cursor-pointer"
          >
            Compare Now
          </button>
        </div>
      </div>

      {/* Comparison Modal */}
      {isCompareOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsCompareOpen(false)}
        >
          <div
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
              <div>
                <h2 className="text-2xl font-bold">Compare Tour Packages</h2>
                <p className="text-sm text-[var(--text-muted)]">
                  Side-by-side overview of pricing, duration, stays, and inclusions
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                className="p-2 rounded-full border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full min-w-[640px] text-left border-collapse">
                <thead>
                  <tr>
                    <th className="w-40 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] align-top">
                      Package
                    </th>
                    {compareList.map((trip) => (
                      <th key={trip.slug} className="p-3 align-top">
                        <div className="rounded-2xl border border-[var(--border-subtle)] overflow-hidden bg-[var(--surface-subtle)]">
                          <div className="relative h-32 w-full">
                            <Image
                              src={trip.image}
                              alt={trip.title}
                              fill
                              className="object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeCompare(trip.slug)}
                              className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <div className="p-3">
                            <h3 className="font-bold text-sm line-clamp-1">
                              {trip.title}
                            </h3>
                            <p className="text-xs text-[var(--text-muted)] flex items-center gap-1 mt-1">
                              <MapPin size={11} />
                              {trip.locationLabel}
                            </p>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-sm">
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Price
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4 font-bold text-base text-[var(--brand-primary)]">
                        ₹{trip.price.toLocaleString()}{" "}
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          / {trip.unit}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Duration
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        {trip.duration}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Category & Region
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        {trip.category || "Tour"} • {trip.region || trip.location}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Rating
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Star size={14} className="fill-amber-400 text-amber-400" />
                          {trip.rating ? trip.rating.toFixed(1) : "4.8"}
                          {trip.reviewsCount ? (
                            <span className="text-xs font-normal text-[var(--text-muted)]">
                              ({trip.reviewsCount})
                            </span>
                          ) : null}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Hotel Tier
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        {trip.hotelStars ? `${trip.hotelStars}-Star Hotels` : "4-Star Hotels"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Meals
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        {trip.mealsIncluded || "Daily Breakfast"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)]">
                      Transfers
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                          <Check size={14} />
                          {trip.transfersIncluded === false
                            ? "On Request"
                            : "Airport & Sightseeing"}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-semibold text-[var(--text-muted)] align-top">
                      Top Highlights
                    </td>
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-3.5 px-4 align-top">
                        <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                          {(trip.highlights.length > 0
                            ? trip.highlights.slice(0, 3)
                            : ["Curated guided sightseeing", "Handpicked stays"]
                          ).map((h, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Check size={12} className="text-[var(--brand-primary)] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 px-4" />
                    {compareList.map((trip) => (
                      <td key={trip.slug} className="py-4 px-4">
                        <Link
                          to="/product/$slug"
                          params={{ slug: trip.slug }}
                          onClick={() => setIsCompareOpen(false)}
                          className="inline-flex w-full justify-center items-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition"
                        >
                          View & Book Package
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
