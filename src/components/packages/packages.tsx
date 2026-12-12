"use client";

import { useEffect, useMemo, useState } from "react";
import TripCard from "../TripCard";
import PageHero from "@/components/common/PageHero";
import { useApi } from "@/hooks/useApi";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { mockTrips as defaultMockTrips, Trip } from "@/data/trips";
import { useCompare } from "@/context/CompareContext";
import { getMergedPackages } from "@/lib/packageStore";
import {
  GitCompareArrows,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";

export const mockTrips: Trip[] = defaultMockTrips;

interface PackagesProps {
  initialQuery?: string;
  initialRegion?: string;
  initialCategory?: string;
}

const regions = ["All", "Domestic", "International"] as const;
const categories = [
  "All",
  "Honeymoon",
  "Adventure",
  "Family",
  "Luxury",
  "Beach",
  "Cultural",
] as const;

const Packages = ({
  initialQuery = "",
  initialRegion = "All",
  initialCategory = "All",
}: PackagesProps) => {
  const { data, status } = useApi<any[]>(API_ENDPOINTS.PACKAGES.GET_ALL, {
    baseUrl: API_CONFIG.PACKAGES_API_URL,
    skipAuth: true,
  });

  const { compareList, setIsCompareOpen } = useCompare();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [regionFilter, setRegionFilter] = useState(initialRegion || "All");
  const [categoryFilter, setCategoryFilter] = useState(initialCategory || "All");
  const [maxBudget, setMaxBudget] = useState<number>(200000);
  const [sortBy, setSortBy] = useState<
    "recommended" | "price-asc" | "price-desc" | "rating" | "duration"
  >("recommended");

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (initialRegion) setRegionFilter(initialRegion);
  }, [initialRegion]);

  useEffect(() => {
    if (initialCategory) setCategoryFilter(initialCategory);
  }, [initialCategory]);

  const allPackages = useMemo<Trip[]>(() => {
    return getMergedPackages(
      status === "success" && Array.isArray(data) ? data : null,
    );
  }, [data, status]);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = allPackages.filter((trip) => {
      const matchesQuery =
        !q ||
        trip.title.toLowerCase().includes(q) ||
        trip.locationLabel.toLowerCase().includes(q) ||
        trip.location.toLowerCase().includes(q) ||
        (trip.shortDescription || "").toLowerCase().includes(q) ||
        (trip.category || "").toLowerCase().includes(q);

      const matchesRegion =
        regionFilter === "All" || trip.region === regionFilter;

      const matchesCategory =
        categoryFilter === "All" || trip.category === categoryFilter;

      const matchesBudget = trip.price <= maxBudget;

      return matchesQuery && matchesRegion && matchesCategory && matchesBudget;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating")
      sorted.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
    if (sortBy === "duration")
      sorted.sort((a, b) => (a.days || 5) - (b.days || 5));

    return sorted;
  }, [allPackages, searchQuery, regionFilter, categoryFilter, maxBudget, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setRegionFilter("All");
    setCategoryFilter("All");
    setMaxBudget(200000);
    setSortBy("recommended");
  };

  return (
    <>
      <PageHero
        eyebrow="Curated Tour Packages"
        title="Explore & Compare Holiday Packages"
        subtitle="Filter by destination, travel style, or budget—and compare up to 3 packages side by side before booking."
        backgroundImage="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search & Filter Toolbar */}
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 sm:p-6 shadow-sm mb-10 space-y-5">
          {/* Top Row: Search + Budget + Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destination, package, or theme..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>

            <div className="md:col-span-4 flex flex-col gap-1">
              <div className="flex justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>Max Budget</span>
                <span className="font-bold text-[var(--brand-primary)]">
                  {maxBudget >= 200000
                    ? "Any Budget"
                    : `Up to ₹${maxBudget.toLocaleString()}`}
                </span>
              </div>
              <input
                type="range"
                min={15000}
                max={200000}
                step={5000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-[var(--brand-primary)] cursor-pointer"
              />
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-[var(--text-muted)] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Shortest Duration</option>
              </select>
            </div>
          </div>

          {/* Filter Pills Row */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mr-1">
                Region:
              </span>
              {regions.map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    regionFilter === region
                      ? "bg-[var(--brand-primary)] text-white"
                      : "bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--brand-soft)]"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mr-1">
                Style:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-[var(--brand-primary)] text-white"
                      : "bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--brand-soft)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Meta & Compare Trigger */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-sm text-[var(--text-muted)]">
            Showing{" "}
            <span className="font-bold text-[var(--text-primary)]">
              {filteredPackages.length}
            </span>{" "}
            curated {filteredPackages.length === 1 ? "package" : "packages"}
          </p>

          <div className="flex items-center gap-3">
            {(searchQuery ||
              regionFilter !== "All" ||
              categoryFilter !== "All" ||
              maxBudget < 200000) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw size={13} />
                <span>Reset Filters</span>
              </button>
            )}

            {compareList.length > 0 && (
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--brand-soft)] text-[var(--brand-primary)] border border-[var(--brand-primary)]/20 cursor-pointer"
              >
                <GitCompareArrows size={14} />
                <span>Compare Selected ({compareList.length}/3)</span>
              </button>
            )}
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-12 text-center">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              No matching packages found
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Try clearing your filters or increasing your budget range to explore more options.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold cursor-pointer"
            >
              Show All Packages
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pb-12">
            {filteredPackages.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Packages;
