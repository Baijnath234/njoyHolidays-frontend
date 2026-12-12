import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CalendarDays,
  Edit3,
  Eye,
  Layers,
  MapPin,
  PackagePlus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { API_ENDPOINTS, API_CONFIG } from "@/config/api";
import { Trip } from "@/data/trips";
import {
  deletePackageRecord,
  getMergedPackages,
} from "@/lib/packageStore";

export const Route = createFileRoute("/admin/trips/")({
  component: AdminTrips,
});

function AdminTrips() {
  const { data, status, reload } = useApi<any[]>(
    API_ENDPOINTS.PACKAGES.GET_ALL,
    {
      baseUrl: API_CONFIG.PACKAGES_API_URL,
      skipAuth: true,
    },
  );

  const [refreshTick, setRefreshTick] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<
    "All" | "Domestic" | "International"
  >("All");
  const [itineraryFilter, setItineraryFilter] = useState<
    "All" | "Configured" | "Incomplete"
  >("All");
  const [previewTrip, setPreviewTrip] = useState<Trip | null>(null);
  const [confirmDeleteTrip, setConfirmDeleteTrip] = useState<Trip | null>(
    null,
  );
  const [deleting, setDeleting] = useState(false);

  const allTrips = useMemo<Trip[]>(() => {
    void refreshTick;
    return getMergedPackages(
      status === "success" && Array.isArray(data) ? data : null,
    );
  }, [data, status, refreshTick]);

  const filteredTrips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allTrips.filter((trip) => {
      const matchesQ =
        !q ||
        trip.title.toLowerCase().includes(q) ||
        trip.locationLabel.toLowerCase().includes(q) ||
        trip.location.toLowerCase().includes(q) ||
        (trip.category || "").toLowerCase().includes(q);

      const matchesRegion =
        regionFilter === "All" || trip.region === regionFilter;

      const dayCount = trip.itinerary?.length || 0;
      const matchesItinerary =
        itineraryFilter === "All" ||
        (itineraryFilter === "Configured" ? dayCount > 0 : dayCount === 0);

      return matchesQ && matchesRegion && matchesItinerary;
    });
  }, [allTrips, searchQuery, regionFilter, itineraryFilter]);

  const totalItineraryDays = useMemo(
    () =>
      allTrips.reduce((sum, trip) => sum + (trip.itinerary?.length || 0), 0),
    [allTrips],
  );

  const handleDelete = async (trip: Trip) => {
    setDeleting(true);
    try {
      await deletePackageRecord(trip.slug, trip.id || trip._id);
      setConfirmDeleteTrip(null);
      setRefreshTick((t) => t + 1);
      reload();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Packages &amp; Itineraries
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create, edit, delete, and inspect day-wise itineraries for all tour packages.
          </p>
        </div>

        <Link
          to="/admin/trips/create"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition shadow-sm"
        >
          <PackagePlus size={16} />
          Add New Package
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Packages
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {allTrips.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Active in catalog</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Itinerary Days
          </p>
          <p className="mt-2 text-3xl font-bold text-sky-600">
            {totalItineraryDays}
          </p>
          <p className="mt-1 text-xs text-slate-500">Day-wise plans configured</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Domestic Packages
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">
            {allTrips.filter((t) => t.region === "Domestic").length}
          </p>
          <p className="mt-1 text-xs text-slate-500">India destinations</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            International Packages
          </p>
          <p className="mt-2 text-3xl font-bold text-violet-600">
            {allTrips.filter((t) => t.region !== "Domestic").length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Global destinations</p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search package title, destination, or category..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
            {(["All", "Domestic", "International"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegionFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  regionFilter === r
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <select
            value={itineraryFilter}
            onChange={(e) => setItineraryFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
          >
            <option value="All">All Itineraries</option>
            <option value="Configured">Has Itinerary</option>
            <option value="Incomplete">Missing Itinerary</option>
          </select>
        </div>
      </div>

      {/* Packages Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="p-4">Package</th>
              <th className="p-4">Destination</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Price</th>
              <th className="p-4">Itinerary Usage</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTrips.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-10 text-center text-slate-500">
                  No packages matched your filter. Try clearing the search or{" "}
                  <Link
                    to="/admin/trips/create"
                    className="text-sky-600 font-semibold hover:underline"
                  >
                    create a new package
                  </Link>
                  .
                </td>
              </tr>
            ) : (
              filteredTrips.map((trip) => {
                const dayCount = trip.itinerary?.length || 0;
                return (
                  <tr key={trip.slug} className="hover:bg-slate-50/80">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            typeof trip.image === "string"
                              ? trip.image
                              : trip.image.src
                          }
                          alt={trip.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0 bg-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900">
                            {trip.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {trip.region || "International"}
                            </span>
                            {trip.category && (
                              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">
                                {trip.category}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-sky-600 shrink-0" />
                        <span>{trip.locationLabel}</span>
                      </div>
                    </td>

                    <td className="p-4 text-slate-600">{trip.duration}</td>

                    <td className="p-4 font-bold text-slate-900">
                      ₹{trip.price.toLocaleString()}
                      <span className="text-xs font-normal text-slate-500">
                        /{trip.unit}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => setPreviewTrip(trip)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                          dayCount > 0
                            ? "bg-violet-50 text-violet-700 hover:bg-violet-100"
                            : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                        }`}
                      >
                        <Layers size={13} />
                        <span>
                          {dayCount > 0
                            ? `${dayCount} Days Itinerary`
                            : "No Itinerary"}
                        </span>
                      </button>
                    </td>

                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to="/admin/trips/$slug"
                          params={{ slug: trip.slug }}
                          title="View Details"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 hover:border-sky-200 transition"
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          to="/admin/trips/edit/$id"
                          params={{ id: trip.id || trip.slug }}
                          title="Edit Package & Itinerary"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-200 transition"
                        >
                          <Edit3 size={15} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteTrip(trip)}
                          title="Delete Package"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 transition cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Itinerary Preview Drawer/Modal */}
      {previewTrip && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewTrip(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full mb-2">
                  <CalendarDays size={13} />
                  Itinerary Usage Preview
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {previewTrip.title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {previewTrip.locationLabel} • {previewTrip.duration} •{" "}
                  {previewTrip.itinerary.length} Configured Days
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTrip(null)}
                className="p-2 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {previewTrip.itinerary.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                No itinerary days added yet. Click &ldquo;Edit Itinerary&rdquo; below to build a day-by-day schedule.
              </div>
            ) : (
              <div className="space-y-3">
                {previewTrip.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-sky-600 text-white text-xs font-bold">
                        Day {day.day}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900">
                        {day.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {day.description || "No description provided."}
                    </p>
                    {(day.hotelName || day.mealPlan || day.transport) && (
                      <div className="flex flex-wrap gap-2 mt-2.5 text-[11px] text-slate-500">
                        {day.hotelName && (
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                            Stay: {day.hotelName}
                          </span>
                        )}
                        {day.mealPlan && (
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                            Meals: {day.mealPlan}
                          </span>
                        )}
                        {day.transport && (
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-200">
                            Transport: {day.transport}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex justify-end gap-2.5">
              <Link
                to="/admin/trips/edit/$id"
                params={{ id: previewTrip.id || previewTrip.slug }}
                onClick={() => setPreviewTrip(null)}
                className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
              >
                Edit Itinerary
              </Link>
              <Link
                to="/product/$slug"
                params={{ slug: previewTrip.slug }}
                onClick={() => setPreviewTrip(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                View on Storefront ↗
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteTrip && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmDeleteTrip(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900">
              Delete &ldquo;{confirmDeleteTrip.title}&rdquo;?
            </h3>
            <p className="text-sm text-slate-600">
              This removes the package and its {confirmDeleteTrip.itinerary.length}-day itinerary from your Admin Catalog and Storefront.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteTrip(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => handleDelete(confirmDeleteTrip)}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
              >
                {deleting ? "Deleting..." : "Delete Package"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
