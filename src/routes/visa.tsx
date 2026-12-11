import { createFileRoute } from "@tanstack/react-router";
import Visa from "@/components/welcome/Visa";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

export const Route = createFileRoute("/visa")({
  component: VisaPage,
});

function VisaPage() {
  return (
    <div>
      <NavBar />
      <Visa />
      <Footer />
    </div>
  );
}
