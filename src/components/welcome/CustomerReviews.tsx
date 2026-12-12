"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from "lucide-react";

const GOOGLE_REVIEW_URL = "https://g.page/r/CbKa2yipvreHEAE/review";

const reviews = [
  {
    name: "Star World Team",
    trip: "All-India Group Tour",
    date: "2 months ago",
    text: "Best travel agency for pan-India tour packages. Their itinerary coordination, transport, and staff responsiveness were top-notch from start to finish.",
  },
  {
    name: "Pooja Kushwaha",
    trip: "Luxury Cruise & Family Stay",
    date: "3 months ago",
    text: "Everything went smoothly on our trip! We had zero issues with airport transfers, hotels, or cruise check-ins. Highly recommended.",
  },
  {
    name: "Nitesham Verma",
    trip: "Bali Adventure Package",
    date: "4 months ago",
    text: "Great experience and well within our budget. From beginning to end, the holiday planning and local guides made it effortless.",
  },
  {
    name: "Rini Mathew",
    trip: "Kerala & Backwaters",
    date: "5 months ago",
    text: "Thank you so much for a wonderful holiday. Seamless houseboat stay and prompt support throughout with Njoy Holidayz.",
  },
  {
    name: "Ankit Raj",
    trip: "Dubai Luxury & Desert Safari",
    date: "6 months ago",
    text: "Visa, flights, Burj Khalifa tickets, and desert safari were arranged seamlessly. Best rates and reliable WhatsApp assistance anytime.",
  },
  {
    name: "Sneha Agarwal",
    trip: "Kashmir & Gulmarg Retreat",
    date: "7 months ago",
    text: "Loved our Dal Lake houseboat stay and Gulmarg day trip. Everything matched the promised itinerary with zero hidden surprises.",
  },
];

function GoogleBadgeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const totalPages = Math.ceil(reviews.length / pageSize);

  const visibleReviews = reviews.slice(
    page * pageSize,
    page * pageSize + pageSize,
  );

  const handlePrev = () => {
    setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  };

  const handleNext = () => {
    setPage((p) => (p === totalPages - 1 ? 0 : p + 1));
  };

  return (
    <section className="py-20 bg-[var(--surface-page)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section Header + Verified Google Rating Summary */}
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 sm:p-8 mb-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] mb-3">
              <GoogleBadgeIcon size={15} />
              <span>Verified Google Reviews</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              What Our Travelers Say
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-1.5">
              Real feedback from families, couples, and corporate groups who traveled with Njoy Holidayz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {/* Rating Score Block */}
            <div className="flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
              <div className="text-3xl font-extrabold text-[var(--text-primary)]">
                4.9
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 font-medium">
                  Google Customer Rating
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 shadow-sm transition shrink-0"
            >
              <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                <GoogleBadgeIcon size={14} />
              </span>
              <span>Review Us on Google</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={15}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                    <GoogleBadgeIcon size={13} />
                    <span>Google</span>
                  </span>
                </div>

                <div className="relative">
                  <Quote
                    size={18}
                    className="text-[var(--brand-primary)]/25 mb-2"
                  />
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center font-bold text-sm shrink-0">
                    {review.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-[var(--text-primary)] truncate">
                      {review.name}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {review.trip}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination & Controls */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx)}
                aria-label={`Show review page ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  page === idx
                    ? "w-8 bg-[var(--brand-primary)]"
                    : "w-2.5 bg-[var(--border-subtle)] hover:bg-[var(--text-muted)]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand-primary)] transition cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--brand-primary)] transition cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
