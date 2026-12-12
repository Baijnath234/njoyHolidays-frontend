"use client";

import { Link } from "@tanstack/react-router";
import { Phone, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-[var(--surface-page)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white p-8 sm:p-14 text-center shadow-xl border border-white/10">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-sky-500/20 text-sky-300 border border-sky-400/20 mb-4">
            Personalized Trip Planning
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Want a Custom Itinerary for Your Dates?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base mb-8">
            Tell us your dream destination, group size, and budget. Our travel experts will craft a tailored quote within hours.
          </p>

          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 px-6 py-3.5 rounded-full text-sm font-semibold transition"
            >
              <Send size={16} />
              <span>Request Custom Quote</span>
            </Link>

            <a
              href="https://wa.me/919334222448"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition"
            >
              <FaWhatsapp size={17} />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="tel:+919334222448"
              className="inline-flex items-center gap-2 border border-white/25 hover:bg-white/10 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition"
            >
              <Phone size={15} />
              <span>+91 9334222448</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
