import { createFileRoute, Link } from "@tanstack/react-router";
import PackageForm from "@/components/admin/PackageForm";
import { API_CONFIG, API_ENDPOINTS } from "@/config/api";
import { findPackageByIdOrSlug } from "@/lib/packageStore";

export const Route = createFileRoute("/admin/trips/edit/$id")({
  loader: async ({ params }) => {
    const { id } = params;
    let apiData: any[] | null = null;

    try {
      const res = await fetch(
        `${API_CONFIG.PACKAGES_API_URL}${API_ENDPOINTS.PACKAGES.GET_ALL}`,
      );
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) apiData = json;
      }
    } catch {
      // Fallback to local/mock packages
    }

    const trip = findPackageByIdOrSlug(id, apiData);
    return { trip, id };
  },
  component: EditTripPage,
});

function EditTripPage() {
  const { trip, id } = Route.useLoaderData();

  if (!trip) {
    return (
      <div className="max-w-xl mx-auto mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 mb-2">
          Package Not Found
        </h1>
        <p className="text-sm text-slate-500 mb-5">
          We couldn&apos;t locate package &ldquo;{id}&rdquo; for editing.
        </p>
        <Link
          to="/admin/trips"
          className="inline-flex px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold"
        >
          Back to Packages
        </Link>
      </div>
    );
  }

  return <PackageForm mode="edit" initialTrip={trip} editingKey={id} />;
}
