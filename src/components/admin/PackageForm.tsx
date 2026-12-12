"use client";

import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  Check,
  FileDown,
  Image as ImageIcon,
  Layers,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { ItineraryDay, Trip, TripCategory, TripRegion } from "@/data/trips";
import { savePackageRecord, toSlug } from "@/lib/packageStore";
import { generateTripPDF } from "@/lib/generatePDF";

interface PackageFormProps {
  mode: "create" | "edit";
  initialTrip?: Trip;
  editingKey?: string;
}

const imagePresets = [
  {
    label: "Bali Beach",
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Dubai Skyline",
    url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Maldives Lagoon",
    url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Kashmir Mountains",
    url: "https://images.unsplash.com/photo-1608889175631-4d6ef4d6d0c5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Kerala Backwaters",
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
  },
  {
    label: "Europe / Alps",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
];

const categories: TripCategory[] = [
  "Adventure",
  "Honeymoon",
  "Family",
  "Luxury",
  "Beach",
  "Cultural",
];

function ListEditor({
  title,
  placeholder,
  items,
  onChange,
}: {
  title: string;
  placeholder: string;
  items: string[];
  onChange: (next: string[]) => void;
}) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onChange([...items, trimmed]);
    setDraft("");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
        <span className="text-xs font-medium text-slate-500">
          {items.length} items
        </span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <button
          type="button"
          onClick={addItem}
          className="px-3.5 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition cursor-pointer inline-flex items-center gap-1"
        >
          <Plus size={14} />
          Add
        </button>
      </div>

      {items.length > 0 && (
        <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700"
            >
              <span className="flex items-center gap-2 min-w-0">
                <Check size={13} className="text-emerald-600 shrink-0" />
                <span className="truncate">{item}</span>
              </span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-slate-400 hover:text-rose-600 shrink-0 cursor-pointer"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function PackageForm({
  mode,
  initialTrip,
  editingKey,
}: PackageFormProps) {
  const navigate = useNavigate();

  const [title, setTitle] = useState(initialTrip?.title || "");
  const [slug, setSlug] = useState(initialTrip?.slug || "");
  const [slugManual, setSlugManual] = useState(Boolean(initialTrip?.slug));
  const [destination, setDestination] = useState(initialTrip?.location || "");
  const [locationLabel, setLocationLabel] = useState(
    initialTrip?.locationLabel || "",
  );
  const [region, setRegion] = useState<TripRegion>(
    initialTrip?.region || "International",
  );
  const [category, setCategory] = useState<TripCategory>(
    initialTrip?.category || "Adventure",
  );
  const [nights, setNights] = useState<number>(initialTrip?.nights ?? 4);
  const [days, setDays] = useState<number>(initialTrip?.days ?? 5);
  const [price, setPrice] = useState<number>(initialTrip?.price || 29999);
  const [originalPrice, setOriginalPrice] = useState<number>(
    initialTrip?.originalPrice || 0,
  );
  const [unit, setUnit] = useState(initialTrip?.unit || "person");
  const [hotelStars, setHotelStars] = useState<number>(
    initialTrip?.hotelStars || 4,
  );
  const [mealsIncluded, setMealsIncluded] = useState(
    initialTrip?.mealsIncluded || "Daily Breakfast",
  );
  const [flightsIncluded, setFlightsIncluded] = useState<boolean>(
    Boolean(initialTrip?.flightsIncluded),
  );
  const [transfersIncluded, setTransfersIncluded] = useState<boolean>(
    initialTrip?.transfersIncluded !== false,
  );
  const [badge, setBadge] = useState(initialTrip?.badge || "Curated");
  const [noOfPersons, setNoOfPersons] = useState(
    initialTrip?.noOfPersons || "2",
  );
  const [imageUrl, setImageUrl] = useState<string>(
    typeof initialTrip?.image === "string"
      ? initialTrip.image
      : imagePresets[0].url,
  );
  const [shortDescription, setShortDescription] = useState(
    initialTrip?.shortDescription || "",
  );
  const [highlights, setHighlights] = useState<string[]>(
    initialTrip?.highlights || [
      "Airport pickup and drop by private AC vehicle",
      "Guided signature sightseeing tours",
    ],
  );
  const [inclusions, setInclusions] = useState<string[]>(
    initialTrip?.inclusions || [
      "Handpicked hotel accommodation",
      "Daily breakfast",
      "All sightseeing transfers",
    ],
  );
  const [exclusions, setExclusions] = useState<string[]>(
    initialTrip?.exclusions || [
      "Airfare (unless specified)",
      "Personal expenses & travel insurance",
    ],
  );
  const [itinerary, setItinerary] = useState<ItineraryDay[]>(
    initialTrip?.itinerary?.length
      ? initialTrip.itinerary
      : [
          {
            day: 1,
            title: "Arrival & Resort Check-In",
            description:
              "Airport welcome, private transfer to your hotel, check-in and evening leisure.",
            hotelName: "4-Star Boutique Resort",
            roomType: "Deluxe Room",
            mealPlan: "CPAI (Breakfast)",
            transport: "Private Sedan / SUV",
          },
          {
            day: 2,
            title: "City Highlights & Cultural Tour",
            description:
              "Breakfast at hotel followed by guided sightseeing of iconic landmarks.",
            hotelName: "4-Star Boutique Resort",
            roomType: "Deluxe Room",
            mealPlan: "CPAI (Breakfast)",
            transport: "Private Sedan / SUV",
          },
        ],
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManual) {
      setSlug(toSlug(val));
    }
  };

  const updateDay = <K extends keyof ItineraryDay>(
    index: number,
    field: K,
    value: ItineraryDay[K],
  ) => {
    setItinerary((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const addDay = () => {
    const nextDayNum = itinerary.length + 1;
    setItinerary((prev) => [
      ...prev,
      {
        day: nextDayNum,
        title: `Day ${nextDayNum} Exploration`,
        description: "",
        hotelName: `${hotelStars}-Star Hotel`,
        roomType: "Deluxe Room",
        mealPlan: mealsIncluded,
        transport: "Private AC Cab",
      },
    ]);
  };

  const removeDay = (index: number) => {
    setItinerary((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((item, idx) => ({ ...item, day: idx + 1 })),
    );
  };

  const moveDay = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= itinerary.length) return;
    const copy = [...itinerary];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setItinerary(copy.map((item, idx) => ({ ...item, day: idx + 1 })));
  };

  const generateDaysFromDuration = () => {
    const count = Math.max(1, Math.min(20, Number(days) || 1));
    const next: ItineraryDay[] = Array.from({ length: count }, (_, idx) => {
      const existing = itinerary[idx];
      if (existing) return { ...existing, day: idx + 1 };
      if (idx === 0) {
        return {
          day: 1,
          title: `Arrival in ${destination || "Destination"}`,
          description: "Airport pickup, hotel check-in and evening relaxation.",
          hotelName: `${hotelStars}-Star Hotel`,
          roomType: "Deluxe Room",
          mealPlan: mealsIncluded,
          transport: "Private Transfer",
        };
      }
      if (idx === count - 1) {
        return {
          day: count,
          title: "Check-out & Departure",
          description:
            "Breakfast at hotel, check-out, and transfer to airport for departure.",
          hotelName: "",
          roomType: "",
          mealPlan: "Breakfast",
          transport: "Airport Drop",
        };
      }
      return {
        day: idx + 1,
        title: `Day ${idx + 1} Sightseeing & Experiences`,
        description:
          "Guided local tour and curated experiences as per package schedule.",
        hotelName: `${hotelStars}-Star Hotel`,
        roomType: "Deluxe Room",
        mealPlan: mealsIncluded,
        transport: "Private AC Cab",
      };
    });
    setItinerary(next);
  };

  const buildTripObject = (): Trip => ({
    id: initialTrip?.id,
    _id: initialTrip?._id,
    slug: toSlug(slug || title) || `package-${Date.now()}`,
    title: title.trim(),
    image:
      typeof initialTrip?.image === "object" && !imageUrl
        ? initialTrip.image
        : imageUrl || imagePresets[0].url,
    locationLabel: locationLabel.trim() || destination.trim(),
    duration: `${nights} Nights / ${days} Days`,
    days,
    nights,
    location: destination.trim(),
    region,
    category,
    rating: initialTrip?.rating || 4.8,
    reviewsCount: initialTrip?.reviewsCount || 24,
    hotelStars,
    mealsIncluded,
    flightsIncluded,
    transfersIncluded,
    noOfPersons,
    badge: badge.trim(),
    originalPrice: originalPrice > price ? originalPrice : undefined,
    price: Number(price) || 0,
    unit,
    buttonLabel: "View Package",
    shortDescription: shortDescription.trim(),
    highlights,
    inclusions,
    exclusions,
    itinerary: itinerary.map((d, idx) => ({ ...d, day: idx + 1 })),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    if (!title.trim()) {
      setError("Package title is required.");
      return;
    }
    if (!destination.trim()) {
      setError("Destination is required.");
      return;
    }
    if (price <= 0) {
      setError("Please enter a valid package price.");
      return;
    }
    if (itinerary.length === 0) {
      setError("Please add at least 1 itinerary day.");
      return;
    }

    setSaving(true);
    try {
      const tripObj = buildTripObject();
      const { savedToApi } = await savePackageRecord(tripObj, editingKey);

      setStatusMessage(
        savedToApi
          ? "Package & itinerary saved to backend API and synced with storefront!"
          : "Package & itinerary saved locally and synced across Admin & Storefront!",
      );

      setTimeout(() => {
        navigate({ to: "/admin/trips" });
      }, 900);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save package.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleExportPdf = () => {
    const tripObj = buildTripObject();
    void generateTripPDF(tripObj);
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500";
  const labelClass = "block text-xs font-semibold text-slate-600 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 mb-2">
            <Layers size={13} />
            {mode === "create" ? "New Package & Itinerary" : "Edit Package"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {mode === "create"
              ? "Create Tour Package"
              : `Edit: ${initialTrip?.title || "Package"}`}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Configure package pricing, media, inclusions, and a day-by-day itinerary.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
          >
            <FileDown size={16} />
            Export PDF
          </button>

          <Link
            to="/admin/trips"
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700 transition disabled:opacity-50 cursor-pointer shadow-sm"
          >
            {saving
              ? "Saving..."
              : mode === "create"
                ? "Publish Package"
                : "Save Changes"}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {statusMessage && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700 font-medium">
          {statusMessage}
        </div>
      )}

      {/* Section 1: Core Package Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <h2 className="text-lg font-bold text-slate-900">
          1. Package Overview &amp; Pricing
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Package Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g., Bali Tropical & Temple Escape"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugManual(true);
                setSlug(e.target.value);
              }}
              placeholder="bali-tropical-escape"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Destination Country / State *</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Indonesia or Kashmir, India"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Display Location Label</label>
            <input
              type="text"
              value={locationLabel}
              onChange={(e) => setLocationLabel(e.target.value)}
              placeholder="e.g., Ubud & Nusa Dua, Bali"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Badge Tag</label>
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="e.g., Bestseller, Top Rated"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as TripRegion)}
              className={inputClass}
            >
              <option value="International">International</option>
              <option value="Domestic">Domestic (India)</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Travel Style / Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TripCategory)}
              className={inputClass}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>Nights</label>
              <input
                type="number"
                min={0}
                value={nights}
                onChange={(e) => setNights(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Days</label>
              <input
                type="number"
                min={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Selling Price (₹) *</label>
            <input
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Original Price (₹, optional)</label>
            <input
              type="number"
              min={0}
              value={originalPrice}
              onChange={(e) => setOriginalPrice(Number(e.target.value))}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className={inputClass}
              >
                <option value="person">per person</option>
                <option value="couple">per couple</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Default Pax</label>
              <input
                type="text"
                value={noOfPersons}
                onChange={(e) => setNoOfPersons(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Hotel Tier</label>
            <select
              value={hotelStars}
              onChange={(e) => setHotelStars(Number(e.target.value))}
              className={inputClass}
            >
              <option value={3}>3-Star Hotels</option>
              <option value={4}>4-Star Hotels</option>
              <option value={5}>5-Star Luxury Resorts</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Meals Included</label>
            <input
              type="text"
              value={mealsIncluded}
              onChange={(e) => setMealsIncluded(e.target.value)}
              placeholder="e.g., Daily Breakfast"
              className={inputClass}
            />
          </div>

          <div className="flex items-end gap-4 pb-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={transfersIncluded}
                onChange={(e) => setTransfersIncluded(e.target.checked)}
                className="rounded border-slate-300 text-sky-600"
              />
              Transfers Included
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={flightsIncluded}
                onChange={(e) => setFlightsIncluded(e.target.checked)}
                className="rounded border-slate-300 text-sky-600"
              />
              Flights Included
            </label>
          </div>
        </div>

        {/* Cover Image + Short Description */}
        <div className="grid md:grid-cols-12 gap-4 pt-2">
          <div className="md:col-span-8 space-y-3">
            <div>
              <label className={labelClass}>Cover Image URL</label>
              <div className="relative">
                <ImageIcon
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className={`${inputClass} pl-9`}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {imagePresets.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-700 text-[11px] font-medium text-slate-600 transition cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Short Description</label>
              <textarea
                rows={3}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Compelling 1–2 sentence overview for package cards and detail hero..."
                className={inputClass}
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label className={labelClass}>Cover Preview</label>
            <div className="h-44 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs text-slate-400">No image URL</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Day-by-Day Itinerary Builder */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays size={18} className="text-sky-600" />
              <h2 className="text-lg font-bold text-slate-900">
                2. Day-by-Day Itinerary Builder
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700">
                {itinerary.length} / {days} Days Configured
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Build day-wise activities, hotel stays, meals, and transport used across package details &amp; PDF quotations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={generateDaysFromDuration}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-sky-200 bg-sky-50 text-sky-700 text-xs font-semibold hover:bg-sky-100 transition cursor-pointer"
            >
              <Sparkles size={14} />
              Sync to {days} Days
            </button>
            <button
              type="button"
              onClick={addDay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
            >
              <Plus size={14} />
              Add Day
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {itinerary.map((dayItem, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-bold">
                    Day {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-800 truncate">
                    {dayItem.title || "Untitled Day"}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveDay(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDay(index, 1)}
                    disabled={index === itinerary.length - 1}
                    title="Move down"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeDay(index)}
                    disabled={itinerary.length <= 1}
                    title="Delete day"
                    className="p-1.5 rounded-lg border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Day Title *</label>
                  <input
                    type="text"
                    value={dayItem.title}
                    onChange={(e) => updateDay(index, "title", e.target.value)}
                    placeholder={`e.g., Day ${index + 1} Sightseeing`}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>

                <div>
                  <label className={labelClass}>Hotel / Stay</label>
                  <input
                    type="text"
                    value={dayItem.hotelName || ""}
                    onChange={(e) =>
                      updateDay(index, "hotelName", e.target.value)
                    }
                    placeholder="e.g., Royal Orchid Resort"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Activities &amp; Description</label>
                <textarea
                  rows={2}
                  value={dayItem.description}
                  onChange={(e) =>
                    updateDay(index, "description", e.target.value)
                  }
                  placeholder="Describe tours, transfers, experiences, and check-in/out schedule..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className={labelClass}>Room Type</label>
                  <input
                    type="text"
                    value={dayItem.roomType || ""}
                    onChange={(e) =>
                      updateDay(index, "roomType", e.target.value)
                    }
                    placeholder="Deluxe / Water Villa"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label className={labelClass}>Meal Plan</label>
                  <input
                    type="text"
                    value={dayItem.mealPlan || ""}
                    onChange={(e) =>
                      updateDay(index, "mealPlan", e.target.value)
                    }
                    placeholder="CPAI / MAPAI / APAI"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
                <div>
                  <label className={labelClass}>Transport</label>
                  <input
                    type="text"
                    value={dayItem.transport || ""}
                    onChange={(e) =>
                      updateDay(index, "transport", e.target.value)
                    }
                    placeholder="Private Sedan / SUV / Speedboat"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Highlights, Inclusions, Exclusions */}
      <div className="grid md:grid-cols-3 gap-5">
        <ListEditor
          title="Tour Highlights"
          placeholder="Add a highlight..."
          items={highlights}
          onChange={setHighlights}
        />
        <ListEditor
          title="Inclusions"
          placeholder="Add an inclusion..."
          items={inclusions}
          onChange={setInclusions}
        />
        <ListEditor
          title="Exclusions"
          placeholder="Add an exclusion..."
          items={exclusions}
          onChange={setExclusions}
        />
      </div>
    </form>
  );
}
