import { createFileRoute } from "@tanstack/react-router";
import NavBar from "@/components/Layout/nabar";
import Package from "@/components/packages/packages";
import Footer from "@/components/Layout/Footer";

type PackagesSearch = {
  q?: string;
  region?: string;
  category?: string;
};

export const Route = createFileRoute("/packages")({
  validateSearch: (search: Record<string, unknown>): PackagesSearch => ({
    q: typeof search.q === "string" ? search.q : undefined,
    region: typeof search.region === "string" ? search.region : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const { q, region, category } = Route.useSearch();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <Package
          initialQuery={q}
          initialRegion={region}
          initialCategory={category}
        />
      </main>
      <Footer />
    </div>
  );
}
