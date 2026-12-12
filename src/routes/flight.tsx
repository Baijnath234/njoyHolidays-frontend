import { createFileRoute } from "@tanstack/react-router";
import FlightTicket from "@/components/Flight/FlightTicket";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

type FlightSearchParams = {
  from?: string;
  to?: string;
  date?: string;
};

export const Route = createFileRoute("/flight")({
  validateSearch: (search: Record<string, unknown>): FlightSearchParams => ({
    from: typeof search.from === "string" ? search.from : undefined,
    to: typeof search.to === "string" ? search.to : undefined,
    date: typeof search.date === "string" ? search.date : undefined,
  }),
  component: FlightPage,
});

function FlightPage() {
  const { from, to, date } = Route.useSearch();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <FlightTicket initialFrom={from} initialTo={to} initialDate={date} />
      </main>
      <Footer />
    </div>
  );
}
