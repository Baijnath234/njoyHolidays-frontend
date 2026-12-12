"use client";

import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, MapPin, Search, Users, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import HotelCard, { HotelCardData } from "@/components/common/HotelCard";
import { curatedHotels } from "@/data/travelServices";

interface HotelSearchProps {
  initialCity?: string;
  initialCheckIn?: string;
}

const HotelSearch = ({ initialCity = "", initialCheckIn = "" }: HotelSearchProps) => {
  const [cityQuery, setCityQuery] = useState(initialCity);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults, 1 Room");
  const [regionFilter, setRegionFilter] = useState<"All" | "Domestic" | "International">("All");
  const [selectedHotel, setSelectedHotel] = useState<HotelCardData | null>(null);
  const [enquirySent, setEnquirySent] = useState(false);

  const filteredHotels = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return curatedHotels.filter((h) => {
      const matchesRegion = regionFilter === "All" || h.region === regionFilter;
      const matchesQuery =
        !q ||
        h.city.toLowerCase().includes(q) ||
        h.country.toLowerCase().includes(q) ||
        h.name.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [cityQuery, regionFilter]);

  const handleRequestStay = (e: React.FormEvent) => {
    e.preventDefault();
    setEnquirySent(true);
    setTimeout(() => {
      setEnquirySent(false);
      setSelectedHotel(null);
    }, 2200);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search Bar */}
      <div className="-mt-20 relative z-20 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-xl p-5 sm:p-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4 relative">
            <MapPin
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="City, destination, or hotel name..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            />
          </div>

          <div className="md:col-span-2 relative">
            <Calendar
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              aria-label="Check-in date"
              className="w-full pl-9 pr-2 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="md:col-span-2 relative">
            <Calendar
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              aria-label="Check-out date"
              className="w-full pl-9 pr-2 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="md:col-span-2 relative">
            <Users
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            >
              <option>1 Adult, 1 Room</option>
              <option>2 Adults, 1 Room</option>
              <option>2 Adults, 1 Child</option>
              <option>4 Adults, 2 Rooms</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => {}}
              className="w-full h-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
            >
              <Search size={16} />
              <span>Search Hotels</span>
            </button>
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["All", "Domestic", "International"] as const).map((region) => (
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

          <span className="text-xs text-[var(--text-muted)]">
            Showing {filteredHotels.length} curated properties
          </span>
        </div>
      </div>

      {/* Hotel Grid */}
      {filteredHotels.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-12 text-center">
          <h3 className="text-xl font-bold mb-2">No matching properties found</h3>
          <p className="text-sm text-[var(--text-muted)] mb-5">
            Try clearing your search or contact our hotel desk for custom property rates in any city.
          </p>
          <button
            type="button"
            onClick={() => {
              setCityQuery("");
              setRegionFilter("All");
            }}
            className="px-5 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold cursor-pointer"
          >
            Show All Hotels
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onSelect={(h) => setSelectedHotel(h)}
            />
          ))}
        </div>
      )}

      {/* Hotel Request Modal */}
      {selectedHotel && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Request Stay at {selectedHotel.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {selectedHotel.city}
                  {selectedHotel.country ? `, ${selectedHotel.country}` : ""} •{" "}
                  {guests}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotel(null)}
                className="p-1.5 rounded-full hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {enquirySent ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={44} className="text-emerald-500 mx-auto mb-3" />
                <h4 className="font-bold text-lg">Stay Request Received!</h4>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  Our hotel concierge will send you the best available room rate shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestStay} className="space-y-3.5 mt-5">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
                >
                  Get Best Room Quote
                </button>
                <a
                  href={`https://wa.me/919334222448?text=${encodeURIComponent(
                    `Hi Njoy Holidayz! I want to check room availability at ${selectedHotel.name} (${selectedHotel.city}) for ${guests}${checkIn ? ` from ${checkIn}` : ""}.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 transition"
                >
                  <FaWhatsapp size={15} />
                  <span>Instant WhatsApp Check</span>
                </a>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default HotelSearch;
