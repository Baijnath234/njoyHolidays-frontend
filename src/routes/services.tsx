import { createFileRoute } from "@tanstack/react-router";
import NavBar from "@/components/Layout/nabar";
import Services from "@/components/welcome/Services";
import Footer from "@/components/Layout/Footer";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <div>
        <NavBar />
      </div>
      <div>
        <Services />
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}
