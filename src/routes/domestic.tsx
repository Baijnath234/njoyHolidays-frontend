import { createFileRoute } from "@tanstack/react-router";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";
import Domestic from "@/components/domestic/Domestic";

export const Route = createFileRoute("/domestic")({
  component: DomesticPage,
});

function DomesticPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <Domestic />
      </main>
      <Footer />
    </div>
  );
}
