"use client";

import { BadgeCheck, Globe2, Headphones, Wallet } from "lucide-react";

const features = [
  {
    icon: <Wallet size={22} />,
    title: "Transparent Pricing",
    text: "Competitive rates with crystal-clear inclusions and zero hidden charges at checkout.",
  },
  {
    icon: <Headphones size={22} />,
    title: "24/7 On-Trip Support",
    text: "Dedicated travel advisors reachable on call and WhatsApp throughout your journey.",
  },
  {
    icon: <Globe2 size={22} />,
    title: "120+ Global Destinations",
    text: "Tailored domestic India getaways and international tours crafted by destination specialists.",
  },
  {
    icon: <BadgeCheck size={22} />,
    title: "5,000+ Happy Travelers",
    text: "Trusted by solo explorers, honeymooners, families, and corporate teams since day one.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-[var(--surface-subtle)]/50 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)] mb-2">
            The Njoy Standard
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Why Travel with Njoy Holidayz
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
            Thoughtful itineraries, verified partners, and personal care from your first search to your flight home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-[var(--text-primary)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
