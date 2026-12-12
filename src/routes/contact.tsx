import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import PageHero from "@/components/common/PageHero";
import ContactForm from "@/components/common/ContactForm";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1">
        <PageHero
          eyebrow="24/7 Travel Desk"
          title="Contact Njoy Holidayz"
          subtitle="Have a custom itinerary in mind? Reach out to our travel experts for tailored quotes, flight deals, or visa guidance."
          backgroundImage="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1800&q=80"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Reach Our Office</h2>
                <p className="text-sm text-[var(--text-muted)]">
                  Visit us in Ranchi or connect instantly over phone or WhatsApp.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="font-semibold block">Office Address</span>
                    <span className="text-[var(--text-muted)]">
                      8 J.J Road, Upper Bazar, Ranchi, Jharkhand
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="font-semibold block">Phone</span>
                    <a
                      href="tel:+919334222448"
                      className="text-[var(--text-muted)] hover:text-[var(--brand-primary)]"
                    >
                      +91 9334222448
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-semibold block">Email</span>
                    <a
                      href="mailto:holidayznjoy@gmail.com"
                      className="text-[var(--text-muted)] hover:text-[var(--brand-primary)]"
                    >
                      holidayznjoy@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-3">
                <a
                  href="tel:+919334222448"
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[var(--brand-primary)] text-white font-semibold text-sm hover:opacity-95 transition"
                >
                  <Phone size={15} />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919334222448"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-500 transition"
                >
                  <FaWhatsapp size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-7">
              <ContactForm />
            </div>
          </div>

          <div className="mt-12 rounded-3xl overflow-hidden border border-[var(--border-subtle)] shadow-sm">
            <iframe
              src="https://www.google.com/maps?q=Ranchi,upper-bazar,8-JJ-Road&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              loading="lazy"
              title="Njoy Holidayz Location"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
