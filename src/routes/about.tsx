import { createFileRoute, Link } from "@tanstack/react-router";
import Image from "@/components/common/AppImage";
import owner from "../../public/asset/images/owner.jpeg";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import PageHero from "@/components/common/PageHero";
import WhyChooseUs from "@/components/welcome/WhyChooseUs";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1">
        <PageHero
          eyebrow="Our Story"
          title="About Njoy Holidayz"
          subtitle="We don't just book tickets—we craft thoughtful, seamless journeys tailored around your memories."
          backgroundImage="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1800&q=80"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative h-[380px] sm:h-[460px] rounded-3xl overflow-hidden border border-[var(--border-subtle)] shadow-lg">
              <Image src={owner} alt="Ketul Patel - Founder" fill className="object-cover" />
            </div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                Leadership &amp; Vision
              </span>
              <h2 className="text-3xl font-bold mt-2 mb-4">Meet the Founder</h2>
              <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                Founded by a passionate traveler and entrepreneur, Njoy Holidayz was built with a mission to simplify travel planning and deliver memorable journeys without hidden surprises.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                From Ranchi to destinations worldwide, our team pairs deep destination knowledge with personal 24/7 support so every family, couple, and group travels with confidence.
              </p>
              <p className="mt-6 text-lg font-bold text-[var(--brand-primary)]">
                — Ketul Patel, Founder
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm">
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-[var(--text-muted)] leading-relaxed">
                To provide transparent travel solutions with competitive pricing, responsive human support, and personalized itineraries for every traveler.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm">
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-[var(--text-muted)] leading-relaxed">
                To be India&apos;s most trusted boutique travel partner, delivering effortless domestic and international journeys.
              </p>
            </div>
          </div>
        </section>

        <WhyChooseUs />

        <section className="py-16 text-center px-4">
          <h2 className="text-3xl font-bold mb-3">Ready to Explore the World?</h2>
          <p className="text-[var(--text-muted)] mb-6">
            Let our travel desk plan your next unforgettable getaway.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/packages"
              className="px-7 py-3 rounded-full bg-[var(--brand-primary)] text-white font-semibold text-sm hover:opacity-95 transition"
            >
              Browse Packages
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-sm font-semibold hover:bg-[var(--surface-subtle)] transition"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
