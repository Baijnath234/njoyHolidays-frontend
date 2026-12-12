"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Calendar, Clock, Plane, Search } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useFetch } from "@/hooks/useApi";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { sampleFlights, SampleFlight } from "@/data/travelServices";

interface Itinerary {
  legs: {
    departure: string;
    arrival: string;
    carriers: {
      marketing: {
        name: string;
      }[];
    };
  }[];
  price: {
    formatted: string;
  };
}

interface FlightSearchProps {
  initialFrom?: string;
  initialTo?: string;
  initialDate?: string;
}

export default function FlightSearch({
  initialFrom = "",
  initialTo = "",
  initialDate = "",
}: FlightSearchProps) {
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">("oneway");
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [departureDate, setDepartureDate] = useState(initialDate);
  const [returnDate, setReturnDate] = useState("");
  const [cabin, setCabin] = useState("Economy");
  const [liveFlights, setLiveFlights] = useState<SampleFlight[] | null>(null);
  const [loading, setLoading] = useState(false);
  const { makeRequest } = useFetch();

  const swapCities = () => {
    setFrom(to);
    setTo(from);
  };

  const displayedFlights = useMemo(() => {
    if (liveFlights && liveFlights.length > 0) return liveFlights;
    const f = from.trim().toLowerCase();
    const t = to.trim().toLowerCase();
    const matches = sampleFlights.filter((item) => {
      const mFrom =
        !f ||
        item.from.toLowerCase().includes(f) ||
        item.fromCode.toLowerCase().includes(f);
      const mTo =
        !t ||
        item.to.toLowerCase().includes(t) ||
        item.toCode.toLowerCase().includes(t);
      return mFrom && mTo;
    });
    return matches.length > 0 ? matches : sampleFlights;
  }, [liveFlights, from, to]);

  const searchFlights = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !API_CONFIG.RAPIDAPI_KEY ||
      API_CONFIG.RAPIDAPI_KEY === "YOUR_RAPIDAPI_KEY"
    ) {
      setLiveFlights(null);
      return;
    }

    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        originSkyId: from || "DEL",
        destinationSkyId: to || "DXB",
        originEntityId: "27544008",
        destinationEntityId: "27537542",
        date: departureDate || new Date().toISOString().split("T")[0],
        returnDate,
        cabinClass: cabin.toLowerCase(),
        adults: "1",
        sortBy: "best",
        currency: "INR",
        market: "en-US",
        countryCode: "IN",
      }).toString();

      const { data, error } = await makeRequest<any>(
        `${API_ENDPOINTS.FLIGHTS.SEARCH}?${queryParams}`,
        "GET",
        undefined,
        {
          baseUrl: API_CONFIG.FLIGHT_API_URL,
          skipAuth: true,
          headers: {
            "X-RapidAPI-Key": API_CONFIG.RAPIDAPI_KEY,
            "X-RapidAPI-Host": API_CONFIG.RAPIDAPI_HOST,
          },
        },
      );

      if (!error && data?.data?.itineraries) {
        const mapped: SampleFlight[] = (data.data.itineraries as Itinerary[]).map(
          (item, idx) => ({
            id: `live-${idx}`,
            airline: item.legs[0]?.carriers?.marketing[0]?.name || "Airline",
            code: "LIVE",
            from: from || "Origin",
            fromCode: (from || "ORI").slice(0, 3).toUpperCase(),
            to: to || "Destination",
            toCode: (to || "DST").slice(0, 3).toUpperCase(),
            departure: item.legs[0]?.departure?.slice(11, 16) || "09:00",
            arrival: item.legs[0]?.arrival?.slice(11, 16) || "12:00",
            duration: "Direct",
            stops: "1 Stop / Direct",
            cabin,
            price: Number(String(item.price?.formatted || "12500").replace(/\D/g, "")) || 12500,
            type: "International",
          }),
        );
        setLiveFlights(mapped);
      }
    } catch {
      setLiveFlights(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search Card */}
      <form
        onSubmit={searchFlights}
        className="-mt-20 relative z-20 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-xl p-5 sm:p-6 mb-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-subtle)]">
          <div className="flex gap-2">
            {[
              { id: "oneway", label: "One Way" },
              { id: "roundtrip", label: "Round Trip" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTripType(t.id as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  tripType === t.id
                    ? "bg-[var(--brand-primary)] text-white"
                    : "bg-[var(--surface-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <select
            value={cabin}
            onChange={(e) => setCabin(e.target.value)}
            className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-xs font-semibold text-[var(--text-primary)]"
          >
            <option>Economy</option>
            <option>Premium Economy</option>
            <option>Business</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-3">
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="From (e.g., Delhi, Mumbai)"
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={swapCities}
              aria-label="Swap origin and destination"
              className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] hover:bg-[var(--brand-soft)] text-[var(--brand-primary)] transition cursor-pointer"
            >
              <ArrowLeftRight size={16} />
            </button>
          </div>

          <div className="md:col-span-3">
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="To (e.g., Dubai, Goa, Bangkok)"
              className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className={tripType === "roundtrip" ? "md:col-span-2 relative" : "md:col-span-3 relative"}>
            <Calendar
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
            />
            <input
              type="date"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          {tripType === "roundtrip" && (
            <div className="md:col-span-2 relative">
              <Calendar
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
              />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-sm text-[var(--text-primary)]"
              />
            </div>
          )}

          <div className={tripType === "roundtrip" ? "md:col-span-12 lg:col-span-1" : "md:col-span-2"}>
            <button
              type="submit"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
            >
              <Search size={16} />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Popular Route Quick Filters */}
        <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[var(--text-muted)]">Popular routes:</span>
          {[
            { f: "Delhi", t: "Goa" },
            { f: "Mumbai", t: "Dubai" },
            { f: "Delhi", t: "Srinagar" },
            { f: "Mumbai", t: "Singapore" },
            { f: "Kolkata", t: "Bangkok" },
          ].map((r) => (
            <button
              key={`${r.f}-${r.t}`}
              type="button"
              onClick={() => {
                setFrom(r.f);
                setTo(r.t);
              }}
              className="px-3 py-1 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--brand-soft)] text-[var(--text-secondary)] hover:text-[var(--brand-primary)] font-medium transition cursor-pointer"
            >
              {r.f} → {r.t}
            </button>
          ))}
        </div>
      </form>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            {loading ? "Searching best fares..." : "Available Flight Deals"}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Indicative fares shown below. Confirm live seat availability &amp; group discounts directly with our flight desk.
          </p>
        </div>
      </div>

      {/* Flight Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {displayedFlights.map((flight) => (
          <div
            key={flight.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 sm:p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center">
                  <Plane size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[var(--text-primary)]">
                    {flight.airline}
                  </h3>
                  <span className="text-xs text-[var(--text-muted)]">
                    {flight.code} • {flight.cabin} • {flight.type}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xl font-extrabold text-[var(--brand-primary)]">
                  ₹{flight.price.toLocaleString()}
                </div>
                <span className="text-[11px] text-[var(--text-muted)]">per adult</span>
              </div>
            </div>

            <div className="grid grid-cols-3 items-center gap-2 py-3 px-4 rounded-xl bg-[var(--surface-subtle)] text-center">
              <div>
                <div className="text-lg font-bold text-[var(--text-primary)]">
                  {flight.departure}
                </div>
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {flight.from} ({flight.fromCode})
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="text-[11px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
                  <Clock size={11} />
                  {flight.duration}
                </span>
                <div className="w-full h-[1px] bg-[var(--border-subtle)] my-1.5 relative">
                  <span className="absolute left-1/2 -translate-x-1/2 -top-1 w-2 h-2 rounded-full bg-[var(--brand-primary)]" />
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {flight.stops}
                </span>
              </div>

              <div>
                <div className="text-lg font-bold text-[var(--text-primary)]">
                  {flight.arrival}
                </div>
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {flight.to} ({flight.toCode})
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`https://wa.me/919334222448?text=${encodeURIComponent(
                  `Hi Njoy Holidayz! I want to book ${flight.airline} (${flight.code}) from ${flight.from} to ${flight.to}${departureDate ? ` on ${departureDate}` : ""}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[var(--brand-primary)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition"
              >
                <FaWhatsapp size={15} />
                <span>Lock This Fare on WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
