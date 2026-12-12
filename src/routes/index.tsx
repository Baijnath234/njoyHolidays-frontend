import { createFileRoute } from "@tanstack/react-router";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";
import Exploer from "@/components/welcome/Explore";
import FlightBooking from "@/components/welcome/FlightBooking";
import HotelBooking from "@/components/welcome/HotelBooking";
import Visa from "@/components/welcome/Visa";
import WelcomePage from "@/components/welcome/WelcomePage";
import PopularDestinations from "@/components/welcome/PopularDestinations";
import CustomerReviews from "@/components/welcome/CustomerReviews";
import WhyChooseUs from "@/components/welcome/WhyChooseUs";
import ContactCTA from "@/components/welcome/ContactCTA";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1">
        <WelcomePage />
        <Exploer />
        <PopularDestinations />
        <HotelBooking />
        <FlightBooking />
        <Visa compact />
        <CustomerReviews />
        <WhyChooseUs />
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}
