import { createFileRoute } from "@tanstack/react-router";
import International from "@/components/International/International";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";

export const Route = createFileRoute("/international")({
  component: InternationalPage,
});

function InternationalPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <International />
      </main>
      <Footer />
    </div>
  );
}
