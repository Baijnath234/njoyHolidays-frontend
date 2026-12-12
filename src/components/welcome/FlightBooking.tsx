"use client";

import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Headset, PlaneTakeoff } from "lucide-react";

const services = [
  {
    icon: <PlaneTakeoff size={22} />,
    title: "Domestic Airfares",
    text: "Competitive fares across India with flexible rescheduling and baggage options.",
  },
  {
    icon: <Clock size={22} />,
    title: "International Connections",
    text: "Seamless multi-city and round-trip international routes with leading global carriers.",
  },
  {
    icon: <Headset size={22} />,
    title: "24/7 Flight Concierge",
    text: "Direct support for seat selection, date changes, group bookings, and urgent cancellations.",
  },
];

export default function FlightBooking() {
  return (
    <section className="py-20 bg-[var(--surface-page)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-8 sm:p-12 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
                Air Travel Assistance
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                Smart Flight Search &amp; Ticketing
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-xl">
                Compare flight schedules and get assisted group or individual fares without hidden convenience markups.
              </p>
            </div>
            <Link
              to="/flight"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition shrink-0"
            >
              <span>Search Flights</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
