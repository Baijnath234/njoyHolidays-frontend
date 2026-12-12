"use client";

import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  PlaneTakeoff,
  RefreshCw,
} from "lucide-react";
import ContactForm from "@/components/common/ContactForm";
import { visaGuides } from "@/data/travelServices";

const visaServices = [
  {
    title: "Tourist Visa",
    description:
      "Complete tourist visa checklist, form filing, cover letters, and embassy appointment booking.",
    icon: <PlaneTakeoff size={22} />,
    accent: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  },
  {
    title: "Business Visa",
    description:
      "Fast-track corporate travel documentation, invitation verification, and multi-entry filings.",
    icon: <Briefcase size={22} />,
    accent: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
  },
  {
    title: "Student Visa",
    description:
      "Guidance for university visa documentation, financial affidavits, and interview preparation.",
    icon: <GraduationCap size={22} />,
    accent: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Visa Extension",
    description:
      "Compliant renewal and stay-extension support with proactive deadline tracking.",
    icon: <RefreshCw size={22} />,
    accent: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  },
];

const Visa = ({ compact = false }: { compact?: boolean }) => {
  return (
    <section
      className={`${compact ? "py-20" : "py-14"} bg-[var(--surface-subtle)]/50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
              Visa Consultancy
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Hassle-Free Visa Assistance
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
              Accurate documentation reviews, transparent fees, and dedicated visa specialists for 50+ destinations.
            </p>
          </div>
          {compact && (
            <Link
              to="/visa"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 transition shrink-0"
            >
              <span>Check Visa Requirements</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>

        {/* 4 Visa Service Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visaServices.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm hover:shadow-md transition"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.accent}`}
              >
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Full Visa Page Extras: Popular Country Visa Guides + Consultation Form */}
        {!compact && (
          <>
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                Popular Visa Processing Timelines &amp; Checklists
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-8">
                Quick reference for top destinations. Reach out for customized document lists.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visaGuides.map((guide) => (
                  <div
                    key={guide.country}
                    className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h4 className="text-lg font-bold text-[var(--text-primary)]">
                          {guide.country}
                        </h4>
                        <p className="text-xs text-[var(--text-muted)]">
                          {guide.visaType}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--brand-soft)] text-[var(--brand-primary)] shrink-0">
                        {guide.mode}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-[var(--border-subtle)] text-xs">
                      <div>
                        <span className="text-[var(--text-muted)] block">Processing</span>
                        <span className="font-semibold text-[var(--text-primary)] inline-flex items-center gap-1 mt-0.5">
                          <Clock size={11} className="text-[var(--brand-primary)]" />
                          {guide.processingTime}
                        </span>
                      </div>
                      <div>
                        <span className="text-[var(--text-muted)] block">Validity</span>
                        <span className="font-semibold text-[var(--text-primary)] mt-0.5 block">
                          {guide.validity}
                        </span>
                      </div>
                      <div>
                        <span className="text-[var(--text-muted)] block">Est. Fee</span>
                        <span className="font-bold text-[var(--brand-primary)] mt-0.5 block">
                          {guide.fee}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {guide.documents.map((doc) => (
                        <li key={doc} className="flex items-start gap-1.5">
                          <CheckCircle2
                            size={13}
                            className="text-emerald-500 shrink-0 mt-0.5"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 max-w-3xl mx-auto">
              <ContactForm
                title="Request Visa Consultation"
                buttonLabel="Submit Visa Enquiry"
                showVisaFields
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Visa;
