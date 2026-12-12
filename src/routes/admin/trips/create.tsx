import { createFileRoute } from "@tanstack/react-router";
import PackageForm from "@/components/admin/PackageForm";

export const Route = createFileRoute("/admin/trips/create")({
  component: CreateTripPage,
});

function CreateTripPage() {
  return <PackageForm mode="create" />;
}
