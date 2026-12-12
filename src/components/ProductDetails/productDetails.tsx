"use client";

import { mockTrips, Trip } from "@/data/trips";
import Image from "@/components/common/AppImage";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useBooking } from "@/hooks/useBooking";
import { useCompare } from "@/context/CompareContext";
import TripCard from "@/components/TripCard";
import { generateTripPDF } from "@/lib/generatePDF";
import {
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  FileDown,
  GitCompareArrows,
  Hotel,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Utensils,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type Props = {
  trip: Trip;
};

export default function ProductDetails({ trip }: Props) {
  const { addBooking } = useBooking();
  const { toggleCompare, isInCompare } = useCompare();
  const navigate = useNavigate();

  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState("");
  const [added, setAdded] = useState(false);
  const [openDays, setOpenDays] = useState<number[]>(
    trip.itinerary.slice(0, 2).map((d) => d.day),
  );

  const compared = isInCompare(trip.slug);

  const relatedTrips = mockTrips
    .filter((t) => t.slug !== trip.slug && t.slug !== "bali-adventure-1")
    .slice(0, 3);

  const handleAddToBooking = () => {
    for (let i = 0; i < travelers; i++) {
      addBooking({
        slug: trip.slug,
        title: trip.title,
        price: trip.price,
        unit: trip.unit,
        image: trip.image,
        duration: trip.duration,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const handleBookNow = () => {
    addBooking({
      slug: trip.slug,
      title: trip.title,
      price: trip.price,
      unit: trip.unit,
      image: trip.image,
      duration: trip.duration,
    });
    navigate({ to: "/booking" });
  };

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };

  const expandAllDays = () => {
    if (openDays.length === trip.itinerary.length) {
      setOpenDays([]);
    } else {
      setOpenDays(trip.itinerary.map((d) => d.day));
    }
  };

  const estimatedSubtotal = trip.price * travelers;

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-[var(--text-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--brand-primary)]">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link to="/packages" className="hover:text-[var(--brand-primary)]">
          Packages
        </Link>
        <ChevronRight size={14} />
        <span className="text-[var(--text-primary)] font-medium truncate">
          {trip.title}
        </span>
      </nav>

      {/* Main 2-Column Layout */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Gallery & Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Hero Image */}
          <div className="relative h-[300px] sm:h-[420px] rounded-3xl overflow-hidden border border-[var(--border-subtle)] shadow-md">
            <Image
              src={trip.image}
              alt={trip.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {trip.badge && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-primary)] text-white">
                  {trip.badge}
                </span>
              )}
              {trip.region && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-slate-900">
                  {trip.region}
                </span>
              )}
              {trip.category && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/55 backdrop-blur-sm text-white">
                  {trip.category}
                </span>
              )}
            </div>

            <div className="absolute bottom-5 left-5 right-5 text-white">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-200 mb-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} className="text-sky-300" />
                  {trip.locationLabel}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={14} className="text-sky-300" />
                  {trip.duration}
                </span>
                {trip.rating && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      {trip.rating.toFixed(1)} ({trip.reviewsCount || 85} reviews)
                    </span>
                  </>
                )}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold">{trip.title}</h1>
            </div>
          </div>

          {/* Quick Spec Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <Hotel size={18} className="text-[var(--brand-primary)] mb-1.5" />
              <span className="text-xs text-[var(--text-muted)] block">Stay</span>
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {trip.hotelStars || 4}-Star Hotels
              </span>
            </div>
            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <Utensils size={18} className="text-[var(--brand-primary)] mb-1.5" />
              <span className="text-xs text-[var(--text-muted)] block">Meals</span>
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {trip.mealsIncluded || "Daily Breakfast"}
              </span>
            </div>
            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <Car size={18} className="text-[var(--brand-primary)] mb-1.5" />
              <span className="text-xs text-[var(--text-muted)] block">Transfers</span>
              <span className="text-sm font-bold text-[var(--text-primary)]">
                Airport &amp; Tours
              </span>
            </div>
            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <Clock size={18} className="text-[var(--brand-primary)] mb-1.5" />
              <span className="text-xs text-[var(--text-muted)] block">Duration</span>
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {trip.duration}
              </span>
            </div>
          </div>

          {/* Overview */}
          {trip.shortDescription && (
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <h2 className="text-xl font-bold mb-2 text-[var(--text-primary)]">
                Trip Overview
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {trip.shortDescription}
              </p>
            </div>
          )}

          {/* Tour Highlights */}
          {trip.highlights.length > 0 && (
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <h2 className="text-xl font-bold mb-4 text-[var(--text-primary)]">
                Tour Highlights
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {trip.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check
                      size={16}
                      className="text-[var(--brand-primary)] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Inclusions & Exclusions */}
          {(trip.inclusions.length > 0 || trip.exclusions.length > 0) && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                <h2 className="text-lg font-bold mb-4 text-emerald-600 dark:text-emerald-400">
                  What&apos;s Included
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {trip.inclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                <h2 className="text-lg font-bold mb-4 text-rose-600 dark:text-rose-400">
                  What&apos;s Excluded
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {trip.exclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <X size={15} className="text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Day-wise Itinerary Accordion */}
          {trip.itinerary.length > 0 && (
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">
                    Day-by-Day Itinerary
                  </h2>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Click any day to expand or collapse details
                  </p>
                </div>
                <button
                  type="button"
                  onClick={expandAllDays}
                  className="text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
                >
                  {openDays.length === trip.itinerary.length
                    ? "Collapse All"
                    : "Expand All"}
                </button>
              </div>

              <div className="space-y-3">
                {trip.itinerary.map((day) => {
                  const isOpen = openDays.includes(day.day);
                  return (
                    <div
                      key={day.day}
                      className="rounded-xl border border-[var(--border-subtle)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(day.day)}
                        className="w-full px-4 py-3.5 bg-[var(--surface-subtle)] flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--brand-primary)] text-white text-xs font-bold shrink-0">
                            Day {day.day}
                          </span>
                          <span className="font-semibold text-sm sm:text-base text-[var(--text-primary)]">
                            {day.title}
                          </span>
                        </div>
                        <ChevronDown
                          size={17}
                          className={`text-[var(--text-muted)] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 py-4 text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--surface-elevated)]">
                          {day.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Sticky Booking Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 shadow-lg space-y-5">
            <div className="pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-[var(--text-primary)]">
                  ₹{trip.price.toLocaleString()}
                </span>
                {trip.originalPrice && trip.originalPrice > trip.price && (
                  <span className="text-sm text-[var(--text-muted)] line-through">
                    ₹{trip.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Per {trip.unit} (exclusive of applicable taxes)
              </p>
            </div>

            {/* Travelers Selector */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-semibold text-[var(--text-primary)] block">
                    {trip.unit === "couple" ? "Couples" : "Travelers"}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    Adjust quantity for price estimate
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-7 text-center font-bold text-sm">
                    {travelers}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--text-muted)] block mb-1.5">
                  Preferred Departure Date
                </label>
                <div className="relative">
                  <Calendar
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                  />
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>
                  ₹{trip.price.toLocaleString()} × {travelers} {trip.unit}
                </span>
                <span className="font-semibold">
                  ₹{estimatedSubtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[var(--text-muted)]">
                <span>Estimated GST / Tax (10%)</span>
                <span>₹{Math.round(estimatedSubtotal * 0.1).toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)] flex justify-between font-bold text-[var(--text-primary)]">
                <span>Estimated Total</span>
                <span className="text-[var(--brand-primary)]">
                  ₹{Math.round(estimatedSubtotal * 1.1).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleBookNow}
                className="w-full py-3.5 rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm hover:opacity-95 transition shadow-sm cursor-pointer"
              >
                Book This Package Now
              </button>

              <button
                type="button"
                onClick={handleAddToBooking}
                className={`w-full py-3 rounded-xl font-semibold text-sm border transition cursor-pointer ${
                  added
                    ? "bg-emerald-500/15 border-emerald-500 text-emerald-600 dark:text-emerald-400"
                    : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                }`}
              >
                {added ? "✓ Added to Trip Cart" : "Add to Trip Cart"}
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => toggleCompare(trip)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    compared
                      ? "bg-[var(--brand-soft)] border-[var(--brand-primary)] text-[var(--brand-primary)]"
                      : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <GitCompareArrows size={14} />
                  <span>{compared ? "Comparing" : "Compare"}</span>
                </button>

                <a
                  href={`https://wa.me/919334222448?text=${encodeURIComponent(
                    `Hi Njoy Holidayz! I am interested in "${trip.title}" (${trip.duration}) for ${travelers} ${trip.unit}.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 transition"
                >
                  <FaWhatsapp size={14} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => void generateTripPDF(trip)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] transition cursor-pointer"
              >
                <FileDown size={14} />
                <span>Download Itinerary PDF</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <ShieldCheck size={16} className="text-emerald-500 shrink-0" />
              <span>Customizable dates &amp; hotels • Dedicated travel advisor</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Packages */}
      {relatedTrips.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Similar Packages You May Like
            </h2>
            <Link
              to="/packages"
              className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTrips.map((rel) => (
              <TripCard key={rel.slug} trip={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
