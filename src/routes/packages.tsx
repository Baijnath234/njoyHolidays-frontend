import { createFileRoute } from "@tanstack/react-router";
import NavBar from "@/components/Layout/nabar";
import Package from "@/components/packages/packages";
import Footer from "@/components/Layout/Footer";

export const Route = createFileRoute("/packages")({
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <div>
      <NavBar />
      <Package />
      <Footer />
    </div>
  );
}
