"use client";

import Image from "@/components/common/AppImage";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Globe2, Search } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import TripCard from "@/components/TripCard";
import { mockTrips } from "@/data/trips";

type Country = {
  id: number;
  Title: string;
  Continent: string;
  Image: string;
};

const continents = [
  "Asia",
  "Europe",
  "Americas",
  "Africa",
  "Oceania",
] as const;

const International = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [activeTab, setActiveTab] = useState<(typeof continents)[number]>("Asia");
  const [countryQuery, setCountryQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const internationalPackages = useMemo(
    () =>
      mockTrips.filter(
        (t) => t.region === "International" && t.slug !== "bali-adventure-1",
      ),
    [],
  );

  useEffect(() => {
    const fetchCountries = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,region,flags",
        );
        const data = await res.json();
        if (Array.isArray(data)) {
          const formatted: Country[] = data.map(
            (
              c: {
                name: { common: string };
                region: string;
                flags: { png: string };
              },
              index: number,
            ) => ({
              id: index,
              Title: c.name.common,
              Continent: c.region,
              Image: c.flags.png,
            }),
          );
          setCountries(formatted.sort((a, b) => a.Title.localeCompare(b.Title)));
        }
      } catch (error) {
        console.error("Failed to load countries:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    return countries.filter(
      (c) =>
        c.Continent === activeTab &&
        (!q || c.Title.toLowerCase().includes(q)),
    );
  }, [countries, activeTab, countryQuery]);

  return (
    <>
      <PageHero
        eyebrow="Global Holiday Experiences"
        title="International Tour Destinations"
        subtitle="Discover curated overseas packages across Asia, the Middle East, Europe, and tropical islands with complete visa support."
        backgroundImage="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=80"
      />

      {/* Curated International Packages */}
      <section className="py-16 bg-[var(--surface-subtle)]/50 border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Featured Overseas Packages
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Top International Tours
              </h2>
            </div>
            <Link
              to="/packages"
              search={{ region: "International" } as any}
              className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              Filter &amp; compare all international →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {internationalPackages.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      {/* Global Country Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Globe2 className="text-[var(--brand-primary)]" size={26} />
              <span>Global Destination &amp; Visa Directory</span>
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Planning a custom trip to a specific country? Select any country to request a custom quote or visa assistance.
            </p>
          </div>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              value={countryQuery}
              onChange={(e) => setCountryQuery(e.target.value)}
              placeholder="Search country..."
              className="pl-9 pr-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            />
          </div>
        </div>

        {/* Continent Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {continents.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                activeTab === tab
                  ? "bg-[var(--brand-primary)] text-white"
                  : "bg-[var(--surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-subtle)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="h-36 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] animate-pulse"
              />
            ))}
          </div>
        ) : filteredCountries.length === 0 ? (
          <div className="p-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-center text-sm text-[var(--text-muted)]">
            No countries matched &ldquo;{countryQuery}&rdquo; in {activeTab}. Try another continent or reach out for custom planning.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredCountries.slice(0, 36).map((item) => (
              <Link
                key={item.id}
                to="/contact"
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <div className="relative w-full h-24 overflow-hidden bg-slate-100">
                  <Image
                    src={item.Image}
                    alt={item.Title}
                    fill
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5 text-center">
                  <span className="font-semibold text-xs text-[var(--text-primary)] line-clamp-1">
                    {item.Title}
                  </span>
                  <span className="block text-[10px] text-[var(--brand-primary)] mt-0.5">
                    Enquire →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default International;
