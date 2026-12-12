import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";
import { BookingCart } from "@/components/Booking/BookingCart";
import { BookingForm } from "@/components/Booking/BookingForm";
import { useBooking } from "@/hooks/useBooking";

export const Route = createFileRoute("/booking")({
  component: BookingPage,
});

function BookingPage() {
  const { bookings, clearBookings } = useBooking();

  const handleBookingComplete = () => {
    setTimeout(() => {
      clearBookings();
    }, 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[var(--brand-soft)] text-[var(--brand-primary)] mb-3">
              Trip Checkout
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
              Complete Your Booking
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Review your selected packages and share traveler details to confirm your itinerary.
            </p>
          </div>

          {bookings.length === 0 ? (
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-12 text-center shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center mx-auto mb-5">
                <Briefcase size={30} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your trip cart is empty</h2>
              <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto mb-6">
                Explore our domestic and international tour packages, compare pricing, and add your favorite trip here.
              </p>
              <Link
                to="/packages"
                className="inline-flex items-center px-7 py-3 rounded-full bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition"
              >
                Browse Tour Packages
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="sticky top-24">
                  <BookingCart />
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <BookingForm onSubmit={handleBookingComplete} />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
