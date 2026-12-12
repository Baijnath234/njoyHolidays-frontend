"use client";

import PageHero from "@/components/common/PageHero";
import SummarVacation from "./SummarVacation";
import WinterVacation from "./WinterVacation";
import VacationCategories from "./VacationCateogies";
import Footer from "../Layout/Footer";
import { Link } from "@tanstack/react-router";

const VacationSection = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <PageHero
        eyebrow="Seasonal Getaways"
        title="Discover Your Next Vacation"
        subtitle="Summer beaches, snowy mountain retreats, and curated travel experiences tailored to your mood."
        backgroundImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80"
      >
        <Link
          to="/packages"
          className="inline-flex items-center px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition"
        >
          Browse All Packages
        </Link>
      </PageHero>

      <main className="flex-1">
        <SummarVacation />
        <WinterVacation />
        <VacationCategories />
      </main>

      <Footer />
    </div>
  );
};

export default VacationSection;
