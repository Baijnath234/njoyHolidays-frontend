import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/trips/edit/$id")({
  component: EditTripPage,
});

function EditTripPage() {
  const { id } = Route.useParams();
  return <div>Edit page for {id}</div>;
}
