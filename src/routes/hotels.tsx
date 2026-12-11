import { createFileRoute } from "@tanstack/react-router";
import Hotel from "@/components/Hotels/Hotel";
import NavBar from "@/components/Layout/nabar";

export const Route = createFileRoute("/hotels")({
  component: HotelsPage,
});

function HotelsPage() {
  return (
    <div>
      <NavBar />
      <Hotel />
    </div>
  );
}
