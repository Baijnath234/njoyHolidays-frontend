import { createFileRoute } from "@tanstack/react-router";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import PageHero from "@/components/common/PageHero";
import WhyChooseUs from "@/components/welcome/WhyChooseUs";
import ContactCTA from "@/components/welcome/ContactCTA";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Hotel, Info, PlaneTakeoff, Stamp } from "lucide-react";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const allServices = [
  {
    title: "Domestic India Tours",
    description:
      "Explore Kashmir, Kerala, Goa, Ladakh, Rajasthan & North East India with curated stays and local transport.",
    icon: <Compass size={22} />,
    link: "/domestic",
  },
  {
    title: "International Holidays",
    description:
      "Tailored overseas packages across Dubai, Bali, Maldives, Singapore, Thailand, Vietnam & Europe.",
    icon: <Compass size={22} />,
    link: "/international",
  },
  {
    title: "Flight Ticketing",
    description:
      "Competitive domestic and international airfares with 24/7 rescheduling and group fare support.",
    icon: <PlaneTakeoff size={22} />,
    link: "/flight",
  },
  {
    title: "Hotels & Resorts",
    description:
      "Handpicked 4-star & 5-star properties, heritage havelis, and beachfront resorts matched to your budget.",
    icon: <Hotel size={22} />,
    link: "/hotels",
  },
  {
    title: "Visa Consultancy",
    description:
      "Hassle-free tourist, business, and student visa documentation checks, filing, and appointments.",
    icon: <Stamp size={22} />,
    link: "/visa",
  },
  {
    title: "Custom Trip Planning",
    description:
      "Talk to our specialists for corporate offsites, honeymoons, and tailor-made multi-city itineraries.",
    icon: <Info size={22} />,
    link: "/contact",
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1">
        <PageHero
          eyebrow="What We Offer"
          title="End-to-End Travel Services"
          subtitle="From flights and hotels to visa assistance and custom holiday packages—everything you need for effortless travel."
          backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((service) => (
              <Link
                key={service.title}
                to={service.link as any}
                className="group p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--brand-primary)]/40 hover:shadow-xl transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-5 group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {service.title}
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1 mb-5">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)]">
                  <span>Explore Service</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <WhyChooseUs />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}
