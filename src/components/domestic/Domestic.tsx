"use client";

import Image from "@/components/common/AppImage";
import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import TripCard from "@/components/TripCard";
import { mockTrips } from "@/data/trips";

import AndhraPradesh from "../../../public/asset/images/AndhraPradesh.jpg";
import ArunachalPradesh from "../../../public/asset/images/Arunachal Pradesh.jpg";
import Assam from "../../../public/asset/images/Assam.jpg";
import Bihar from "../../../public/asset/images/Bihar.jpg";
import Chhattisgarh from "../../../public/asset/images/Chhattisgarh.jpg";
import Goa from "../../../public/asset/images/Goa.jpg";
import Gujarat from "../../../public/asset/images/Gujarat.jpg";
import HimachalPradesh from "../../../public/asset/images/Himachal Pradesh.jpg";
import Jharkhand from "../../../public/asset/images/Jharkhand.jpg";
import Karnataka from "../../../public/asset/images/Karnataka.jpg";
import Kerala from "../../../public/asset/images/Kerala.jpg";
import MadhyaPradesh from "../../../public/asset/images/Madhya Pradesh.jpg";
import Maharashtra from "../../../public/asset/images/Maharashtra.jpg";
import Manipur from "../../../public/asset/images/Manipur.jpg";
import Meghalaya from "../../../public/asset/images/Meghalaya.jpg";
import Mizoram from "../../../public/asset/images/Mizoram.jpg";
import Nagaland from "../../../public/asset/images/Nagaland.jpg";
import Odisha from "../../../public/asset/images/Odisha.jpg";
import Punjab from "../../../public/asset/images/Punjab.jpg";
import Rajasthan from "../../../public/asset/images/Rajasthan.jpg";
import Sikkim from "../../../public/asset/images/Sikkim.jpg";
import TamilNadu from "../../../public/asset/images/TamilNadu.jpg";
import Telangana from "../../../public/asset/images/Telangana.jpg";
import Tripura from "../../../public/asset/images/Tripura.jpg";
import UttarPradesh from "../../../public/asset/images/UttarPradesh.jpg";
import Uttarakhand from "../../../public/asset/images/Uttarakhand.jpg";
import Andaman from "../../../public/asset/images/Andaman.jpg";
import Chandigarh from "../../../public/asset/images/Chandigarh.jpg";
import Dadra from "../../../public/asset/images/Dadra.jpg";
import Delhi from "../../../public/asset/images/Delhi.jpg";
import JammuKashmir from "../../../public/asset/images/JammuKashmir.jpg";
import Ladakh from "../../../public/asset/images/Ladakh.jpg";
import Lakshadweep from "../../../public/asset/images/Lakshadweep.jpg";
import Puducherry from "../../../public/asset/images/Puducherry.jpg";
import WestBengal from "../../../public/asset/images/WestBengal.jpg";
import type { StaticImageData } from "@/components/common/AppImage";

type Destination = {
  Title: string;
  Image: StaticImageData;
  regionTag: string;
};

const states: Destination[] = [
  { Title: "Andhra Pradesh", Image: AndhraPradesh, regionTag: "South India" },
  { Title: "Arunachal Pradesh", Image: ArunachalPradesh, regionTag: "North East" },
  { Title: "Assam", Image: Assam, regionTag: "North East" },
  { Title: "Bihar", Image: Bihar, regionTag: "East India" },
  { Title: "Chhattisgarh", Image: Chhattisgarh, regionTag: "Central India" },
  { Title: "Goa", Image: Goa, regionTag: "West Coast" },
  { Title: "Gujarat", Image: Gujarat, regionTag: "West India" },
  { Title: "Himachal Pradesh", Image: HimachalPradesh, regionTag: "Himalayas" },
  { Title: "Jharkhand", Image: Jharkhand, regionTag: "East India" },
  { Title: "Karnataka", Image: Karnataka, regionTag: "South India" },
  { Title: "Kerala", Image: Kerala, regionTag: "South India" },
  { Title: "Madhya Pradesh", Image: MadhyaPradesh, regionTag: "Central India" },
  { Title: "Maharashtra", Image: Maharashtra, regionTag: "West India" },
  { Title: "Manipur", Image: Manipur, regionTag: "North East" },
  { Title: "Meghalaya", Image: Meghalaya, regionTag: "North East" },
  { Title: "Mizoram", Image: Mizoram, regionTag: "North East" },
  { Title: "Nagaland", Image: Nagaland, regionTag: "North East" },
  { Title: "Odisha", Image: Odisha, regionTag: "East India" },
  { Title: "Punjab", Image: Punjab, regionTag: "North India" },
  { Title: "Rajasthan", Image: Rajasthan, regionTag: "Royal Heritage" },
  { Title: "Sikkim", Image: Sikkim, regionTag: "North East" },
  { Title: "Tamil Nadu", Image: TamilNadu, regionTag: "South India" },
  { Title: "Telangana", Image: Telangana, regionTag: "South India" },
  { Title: "Tripura", Image: Tripura, regionTag: "North East" },
  { Title: "Uttar Pradesh", Image: UttarPradesh, regionTag: "North India" },
  { Title: "Uttarakhand", Image: Uttarakhand, regionTag: "Himalayas" },
  { Title: "West Bengal", Image: WestBengal, regionTag: "East India" },
];

const territories: Destination[] = [
  { Title: "Andaman and Nicobar Islands", Image: Andaman, regionTag: "Islands" },
  { Title: "Chandigarh", Image: Chandigarh, regionTag: "North India" },
  { Title: "Dadra & Nagar Haveli and Daman & Diu", Image: Dadra, regionTag: "West Coast" },
  { Title: "Delhi (NCT)", Image: Delhi, regionTag: "Capital Region" },
  { Title: "Jammu & Kashmir", Image: JammuKashmir, regionTag: "Himalayas" },
  { Title: "Ladakh", Image: Ladakh, regionTag: "High Altitude" },
  { Title: "Lakshadweep", Image: Lakshadweep, regionTag: "Islands" },
  { Title: "Puducherry", Image: Puducherry, regionTag: "Coastal" },
];

const Domestic = () => {
  const [activeTab, setActiveTab] = useState<"all" | "states" | "territories">("all");
  const [query, setQuery] = useState("");

  const domesticPackages = useMemo(
    () => mockTrips.filter((t) => t.region === "Domestic"),
    [],
  );

  const destinations = useMemo(() => {
    const base =
      activeTab === "states"
        ? states
        : activeTab === "territories"
          ? territories
          : [...states, ...territories];

    if (!query.trim()) return base;
    const q = query.toLowerCase();
    return base.filter(
      (d) =>
        d.Title.toLowerCase().includes(q) ||
        d.regionTag.toLowerCase().includes(q),
    );
  }, [activeTab, query]);

  return (
    <>
      <PageHero
        eyebrow="Explore Incredible India"
        title="Domestic Tour Destinations"
        subtitle="From snowy Himalayan valleys and royal desert forts to serene Kerala backwaters and Andaman islands."
        backgroundImage="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1800&q=80"
      />

      {/* Featured Domestic Packages */}
      <section className="py-16 bg-[var(--surface-subtle)]/50 border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Ready-to-Book Itineraries
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Popular India Tour Packages
              </h2>
            </div>
            <Link
              to="/packages"
              search={{ region: "Domestic" } as any}
              className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              View all domestic packages →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {domesticPackages.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      {/* States & Territories Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Browse by State &amp; Union Territory
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Select any destination to view packages or request a custom itinerary.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter states or regions..."
                className="pl-9 pr-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>

            <div className="flex gap-1.5 bg-[var(--surface-subtle)] p-1 rounded-full border border-[var(--border-subtle)]">
              {[
                { id: "all", label: "All (35)" },
                { id: "states", label: "States (27)" },
                { id: "territories", label: "UTs (8)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[var(--brand-primary)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {destinations.map((item) => (
            <Link
              key={item.Title}
              to="/packages"
              search={{ q: item.Title.split(" ")[0] } as any}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative w-full h-40 overflow-hidden bg-slate-200">
                <Image
                  src={item.Image}
                  alt={item.Title}
                  fill
                  loading="lazy"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 bg-black/55 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {item.regionTag}
                </span>
                <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="p-3.5 text-center">
                <h3 className="font-semibold text-sm text-[var(--text-primary)] group-hover:text-[var(--brand-primary)] transition-colors line-clamp-1">
                  {item.Title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export default Domestic;
