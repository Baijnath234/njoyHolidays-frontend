import { createFileRoute } from "@tanstack/react-router";
import Hotel from "@/components/Hotels/Hotel";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

type HotelsSearch = {
  city?: string;
  checkIn?: string;
};

export const Route = createFileRoute("/hotels")({
  validateSearch: (search: Record<string, unknown>): HotelsSearch => ({
    city: typeof search.city === "string" ? search.city : undefined,
    checkIn: typeof search.checkIn === "string" ? search.checkIn : undefined,
  }),
  component: HotelsPage,
});

function HotelsPage() {
  const { city, checkIn } = Route.useSearch();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <Hotel initialCity={city} initialCheckIn={checkIn} />
      </main>
      <Footer />
    </div>
  );
}
