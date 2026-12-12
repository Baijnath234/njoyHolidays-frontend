import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import Footer from "@/components/Layout/Footer";
import NavBar from "@/components/Layout/nabar";
import Exploer from "@/components/welcome/Explore";
import FlightBooking from "@/components/welcome/FlightBooking";
import HotelBooking from "@/components/welcome/HotelBooking";
import Visa from "@/components/welcome/Visa";
import WelcomeIntro from "@/components/welcome/WelcomeIntro";
import WelcomePage from "@/components/welcome/WelcomePage";
import PopularDestinations from "@/components/welcome/PopularDestinations";
import CustomerReviews from "@/components/welcome/CustomerReviews";
import WhyChooseUs from "@/components/welcome/WhyChooseUs";
import ContactCTA from "@/components/welcome/ContactCTA";

const WELCOME_SHOWN_KEY = "njoyWelcomeShown";
const WELCOME_LOGIN_TRIGGER_KEY = "njoyWelcomeLoginTrigger";

const shouldShowWelcomeOnMount = () => {
  if (typeof window === "undefined") return false;
  const fromLogin =
    window.sessionStorage.getItem(WELCOME_LOGIN_TRIGGER_KEY) === "true";
  if (fromLogin) {
    window.sessionStorage.removeItem(WELCOME_LOGIN_TRIGGER_KEY);
    window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "true");
    return true;
  }

  const alreadyShown =
    window.sessionStorage.getItem(WELCOME_SHOWN_KEY) === "true";
  if (!alreadyShown) {
    window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "true");
    return true;
  }

  return false;
};

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    shouldShowWelcomeOnMount(),
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(WELCOME_LOGIN_TRIGGER_KEY) === "true") {
      window.sessionStorage.removeItem(WELCOME_LOGIN_TRIGGER_KEY);
      window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "true");
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "true");
    }
    setShowIntro(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <WelcomeIntro visible={showIntro} onComplete={handleIntroComplete} />
      <NavBar />

      <main className="flex-1">
        <WelcomePage onReplayIntro={() => setShowIntro(true)} />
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
