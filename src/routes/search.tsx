import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Compass,
  Hotel,
  MapPin,
  Plane,
  Search,
  Stamp,
} from "lucide-react";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import { searchContent, SearchResult } from "@/data/searchData";

type SearchParams = {
  q?: string;
};

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  component: SearchPage,
});

function SearchPage() {
  const navigate = useNavigate();
  const { q = "" } = Route.useSearch();
  const [searchInput, setSearchInput] = useState(q);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  useEffect(() => {
    setSearchInput(q);
  }, [q]);

  const results = useMemo<SearchResult[]>(() => {
    if (!q.trim()) return [];
    const base = searchContent(q);
    if (categoryFilter === "all") return base;
    return base.filter((item) => item.category === categoryFilter);
  }, [q, categoryFilter]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "destination":
        return <MapPin size={18} />;
      case "service":
        return <Plane size={18} />;
      case "package":
        return <Compass size={18} />;
      case "page":
        return <Hotel size={18} />;
      default:
        return <Stamp size={18} />;
    }
  };

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate({ to: "/search", search: { q: searchInput.trim() } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 pt-28 pb-20 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[var(--brand-soft)] text-[var(--brand-primary)] mb-3">
            Sitewide Travel Search
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Search Destinations, Packages &amp; Services
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-muted)]">
            Find tour packages, flight booking, hotels, and visa guides instantly.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 mb-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 shadow-sm"
        >
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Bali, Dubai, Kashmir, flights, hotels, visa..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition cursor-pointer"
          >
            Search
          </button>
        </form>

        {q && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <p className="text-sm text-[var(--text-muted)]">
              Found{" "}
              <span className="font-bold text-[var(--text-primary)]">
                {results.length}
              </span>{" "}
              results for &ldquo;{q}&rdquo;
            </p>

            <div className="flex flex-wrap gap-1.5">
              {["all", "package", "destination", "service", "page"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-[var(--brand-primary)] text-white"
                      : "bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {q && results.length === 0 ? (
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-12 text-center">
            <Search size={40} className="mx-auto text-[var(--text-muted)] mb-3" />
            <h2 className="text-xl font-bold mb-2">No Results Found</h2>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Nothing matched &ldquo;{q}&rdquo;. Browse all packages or contact us for a custom trip.
            </p>
            <Link
              to="/packages"
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold"
            >
              Browse All Packages
            </Link>
          </div>
        ) : q && results.length > 0 ? (
          <div className="space-y-3.5">
            {results.map((result) => (
              <Link
                key={result.id}
                to={result.href as any}
                className="group block rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5 hover:border-[var(--brand-primary)]/40 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0 mt-0.5">
                      {getCategoryIcon(result.category)}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)] transition-colors">
                          {result.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--surface-subtle)] text-[var(--text-muted)]">
                          {result.category}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-muted)]">
                        {result.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[var(--brand-primary)] shrink-0 mt-2 group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <h2 className="text-lg font-bold mb-4 text-center">
              Popular Travel Searches
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                "Maldives",
                "Dubai",
                "Bali",
                "Kashmir",
                "Visa",
                "Flights",
                "Hotels",
                "Kerala",
                "Ladakh",
              ].map((term) => (
                <Link
                  key={term}
                  to="/search"
                  search={{ q: term }}
                  className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-center text-sm font-semibold hover:border-[var(--brand-primary)]/40 hover:text-[var(--brand-primary)] transition"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
