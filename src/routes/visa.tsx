import { createFileRoute } from "@tanstack/react-router";
import Visa from "@/components/welcome/Visa";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import PageHero from "@/components/common/PageHero";

export const Route = createFileRoute("/visa")({
  component: VisaPage,
});

function VisaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <PageHero
          eyebrow="Visa Consultancy Services"
          title="Global Visa & Passport Support"
          subtitle="Check processing timelines, required documents, and get dedicated filing assistance for tourist, business, and student visas."
          backgroundImage="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=80"
        />
        <Visa />
      </main>
      <Footer />
    </div>
  );
}
