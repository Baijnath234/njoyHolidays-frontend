import { createFileRoute } from "@tanstack/react-router";
import International from "@/components/International/International";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";

export const Route = createFileRoute("/international")({
  component: InternationalPage,
});

function InternationalPage() {
  return (
    <div>
      <NavBar />
      <International />
      <Footer />
    </div>
  );
}
