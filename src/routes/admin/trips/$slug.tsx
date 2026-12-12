import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Edit3,
  ExternalLink,
  FileDown,
  Hotel,
  MapPin,
  Trash2,
  Utensils,
  X,
} from "lucide-react";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { deletePackageRecord, findPackageByIdOrSlug } from "@/lib/packageStore";
import { generateTripPDF } from "@/lib/generatePDF";

export const Route = createFileRoute("/admin/trips/$slug")({
  loader: async ({ params }) => {
    const { slug } = params;
    let apiData: any[] | null = null;

    try {
      const res = await fetch(
        `${API_CONFIG.PACKAGES_API_URL}${API_ENDPOINTS.PACKAGES.GET_ALL}`,
      );
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) apiData = json;
      }
    } catch {
      // Fallback to local/mock store
    }

    const trip = findPackageByIdOrSlug(slug, apiData);
    return { trip };
  },
  component: AdminTripDetails,
});

function AdminTripDetails() {
  const { trip } = Route.useLoaderData();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);

  if (!trip) {
    return (
      <div className="max-w-xl mx-auto mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 mb-2">
          Package Not Found
        </h1>
        <p className="text-sm text-slate-500 mb-5">
          This package may have been deleted or renamed.
        </p>
        <Link
          to="/admin/trips"
          className="inline-flex px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold"
        >
          Back to Packages
        </Link>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${trip.title}"?`)) return;
    setDeleting(true);
    await deletePackageRecord(trip.slug, trip.id || trip._id);
    navigate({ to: "/admin/trips" });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          to="/admin/trips"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Packages &amp; Itineraries
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void generateTripPDF(trip)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <FileDown size={15} />
            Export PDF
          </button>

          <Link
            to="/product/$slug"
            params={{ slug: trip.slug }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50"
          >
            <ExternalLink size={15} />
            Storefront View
          </Link>

          <Link
            to="/admin/trips/edit/$id"
            params={{ id: trip.id || trip.slug }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700"
          >
            <Edit3 size={15} />
            Edit Package &amp; Itinerary
          </Link>

          <button
            type="button"
            disabled={deleting}
            onClick={handleDelete}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs sm:text-sm font-semibold hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
          >
            <Trash2 size={15} />
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {/* Overview Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 h-52 rounded-2xl overflow-hidden bg-slate-200">
            <img
              src={
                typeof trip.image === "string" ? trip.image : trip.image.src
              }
              alt={trip.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-8 space-y-3">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700">
                {trip.region || "International"}
              </span>
              {trip.category && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-50 text-violet-700">
                  {trip.category}
                </span>
              )}
              {trip.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                  {trip.badge}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {trip.title}
            </h1>

            {trip.shortDescription && (
              <p className="text-sm text-slate-600">{trip.shortDescription}</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 flex items-center gap-1">
                  <MapPin size={12} /> Destination
                </span>
                <span className="font-bold text-slate-900 mt-1 block">
                  {trip.locationLabel}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock size={12} /> Duration
                </span>
                <span className="font-bold text-slate-900 mt-1 block">
                  {trip.duration}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500 flex items-center gap-1">
                  <Hotel size={12} /> Stay &amp; Meals
                </span>
                <span className="font-bold text-slate-900 mt-1 block">
                  {trip.hotelStars || 4}★ • {trip.mealsIncluded || "Breakfast"}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-slate-500">Rate</span>
                <span className="font-bold text-sky-700 text-sm mt-1 block">
                  ₹{trip.price.toLocaleString()} / {trip.unit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights, Inclusions, Exclusions */}
      <div className="grid md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900 mb-3">Highlights</h2>
          <ul className="space-y-2 text-xs text-slate-600">
            {trip.highlights.length === 0 ? (
              <li>No highlights added.</li>
            ) : (
              trip.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check size={14} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-emerald-700 mb-3">Inclusions</h2>
          <ul className="space-y-2 text-xs text-slate-600">
            {trip.inclusions.length === 0 ? (
              <li>No inclusions added.</li>
            ) : (
              trip.inclusions.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-rose-700 mb-3">Exclusions</h2>
          <ul className="space-y-2 text-xs text-slate-600">
            {trip.exclusions.length === 0 ? (
              <li>No exclusions added.</li>
            ) : (
              trip.exclusions.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <X size={14} className="text-rose-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Day-by-Day Itinerary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-sky-600" />
            <h2 className="text-lg font-bold text-slate-900">
              Day-Wise Itinerary ({trip.itinerary.length} Days)
            </h2>
          </div>
          <Link
            to="/admin/trips/edit/$id"
            params={{ id: trip.id || trip.slug }}
            className="text-xs font-semibold text-sky-600 hover:underline"
          >
            Modify Itinerary →
          </Link>
        </div>

        {trip.itinerary.length === 0 ? (
          <p className="text-sm text-slate-500">
            No itinerary days configured yet.
          </p>
        ) : (
          <div className="space-y-3">
            {trip.itinerary.map((day) => (
              <div
                key={day.day}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-600 text-white text-xs font-bold">
                    Day {day.day}
                  </span>
                  <h3 className="font-bold text-sm text-slate-900">
                    {day.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600">{day.description}</p>
                {(day.hotelName || day.roomType || day.mealPlan || day.transport) && (
                  <div className="flex flex-wrap gap-2 mt-3 text-xs text-slate-600">
                    {day.hotelName && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                        <Hotel size={12} className="text-sky-600" />
                        {day.hotelName}
                        {day.roomType ? ` (${day.roomType})` : ""}
                      </span>
                    )}
                    {day.mealPlan && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                        <Utensils size={12} className="text-sky-600" />
                        {day.mealPlan}
                      </span>
                    )}
                    {day.transport && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                        {day.transport}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
