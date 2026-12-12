import { createFileRoute, Link } from "@tanstack/react-router";
import { Trip } from "@/data/trips";
import ProductDetails from "@/components/ProductDetails/productDetails";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { findPackageByIdOrSlug } from "@/lib/packageStore";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params }) => {
    const { slug } = params;
    let apiData: any[] | null = null;

    try {
      const res = await fetch(
        `${API_CONFIG.PACKAGES_API_URL}${API_ENDPOINTS.PACKAGES.GET_ALL}`,
      );
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) {
          apiData = json;
        }
      }
    } catch {
      // Fall back to curated + local admin packages
    }

    const trip: Trip | undefined = findPackageByIdOrSlug(slug, apiData);
    return { trip };
  },
  component: ProductPage,
});

function ProductPage() {
  const { trip } = Route.useLoaderData();

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
        <NavBar />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-32 text-center">
          <h1 className="text-3xl font-bold mb-3">Package Not Found</h1>
          <p className="text-[var(--text-muted)] mb-6">
            The tour package you requested is unavailable or may have been updated.
          </p>
          <Link
            to="/packages"
            className="px-6 py-3 rounded-full bg-[var(--brand-primary)] text-white font-semibold text-sm"
          >
            Browse All Packages
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />
      <main className="flex-1">
        <ProductDetails trip={trip} />
      </main>
      <Footer />
    </div>
  );
}
