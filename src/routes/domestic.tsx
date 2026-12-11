import { createFileRoute } from "@tanstack/react-router";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";
import Domestic from "@/components/domestic/Domestic";

export const Route = createFileRoute("/domestic")({
  component: DomesticPage,
});

function DomesticPage() {
  return (
    <>
      <NavBar />
      <Domestic />
      <Footer />
    </>
  );
}
