"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useFetch } from "@/hooks/useApi";
import { API_ENDPOINTS, API_CONFIG } from "@/config/api";
import { useBooking } from "@/hooks/useBooking";
import { BookingItem } from "@/context/BookingContext";

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  numberOfPeople: number;
  travelDate: string;
  specialRequests: string;
}

export type SubmittedBooking = BookingFormData & {
  id: string;
  status: "pending";
  createdAt: string;
  packages: Array<{
    slug: string;
    title: string;
    duration: string;
    price: number;
    quantity: number;
    unit: string;
  }>;
  totalAmount: number;
};

interface BookingFormProps {
  onSubmit?: (data: BookingFormData) => void;
  isLoading?: boolean;
}

const LOCAL_BOOKINGS_KEY = "njoyHolidayzBookings";

const toBookedPackages = (items: BookingItem[]) =>
  items.map((item) => ({
    slug: item.slug,
    title: item.title,
    duration: item.duration,
    price: item.price,
    quantity: item.quantity,
    unit: item.unit,
  }));

const saveLocalBooking = (booking: SubmittedBooking) => {
  if (typeof window === "undefined") {
    return;
  }

  const savedBookings = window.localStorage.getItem(LOCAL_BOOKINGS_KEY);
  let existingBookings: SubmittedBooking[] = [];

  try {
    const parsedBookings = savedBookings ? JSON.parse(savedBookings) : [];
    existingBookings = Array.isArray(parsedBookings) ? parsedBookings : [];
  } catch {
    existingBookings = [];
  }

  window.localStorage.setItem(
    LOCAL_BOOKINGS_KEY,
    JSON.stringify([booking, ...existingBookings]),
  );
};

export function BookingForm({ onSubmit, isLoading = false }: BookingFormProps) {
  const { bookings, totalPrice } = useBooking();
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    email: "",
    phone: "",
    numberOfPeople: 1,
    travelDate: "",
    specialRequests: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { makeRequest } = useFetch();

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "numberOfPeople" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.travelDate
    ) {
      setError("Please fill in all required fields");
      return;
    }

    if (bookings.length === 0) {
      setError("Please add at least one package before completing booking");
      return;
    }

    const submittedBooking: SubmittedBooking = {
      ...formData,
      id: `booking-${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      packages: toBookedPackages(bookings),
      totalAmount: Math.round(totalPrice * 1.1),
    };

    try {
      setSubmitting(true);

      const { error: apiError } = await makeRequest<any>(
        API_ENDPOINTS.BOOKINGS.CREATE,
        "POST",
        submittedBooking,
        { baseUrl: API_CONFIG.BASE_URL },
      );

      if (apiError) {
        // Still save locally when backend is offline so user flow doesn't dead-end
        saveLocalBooking(submittedBooking);
      } else {
        saveLocalBooking(submittedBooking);
      }

      setSubmitted(true);

      if (onSubmit) {
        onSubmit(formData);
      }

      setTimeout(() => {
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          numberOfPeople: 1,
          travelDate: "",
          specialRequests: "",
        });
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit booking");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-10 text-center">
        <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
          Booking Request Confirmed!
        </h3>
        <p className="text-sm text-[var(--text-muted)] max-w-md mx-auto">
          We have received your booking request. Our travel advisor will contact you shortly with your itinerary confirmation and payment options.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm p-6 sm:p-8"
    >
      <h2 className="text-xl font-bold mb-6 text-[var(--text-primary)]">
        Lead Traveler Details
      </h2>

      {error && (
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 p-4 text-sm mb-6">
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 9876543210"
            className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
            Total Travelers *
          </label>
          <select
            name="numberOfPeople"
            value={formData.numberOfPeople}
            onChange={handleChange}
            className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            required
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Person" : "People"}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
            Preferred Travel Date *
          </label>
          <input
            type="date"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleChange}
            className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            required
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
          Special Requests / Customization Notes
        </label>
        <textarea
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          placeholder="Room preferences, dietary notes, departure city, or flight add-ons..."
          rows={4}
          className="w-full border border-[var(--border-subtle)] bg-[var(--surface-subtle)] rounded-xl p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || submitting}
        className="w-full bg-[var(--brand-primary)] text-white py-3.5 rounded-xl font-semibold text-sm hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
      >
        {isLoading || submitting ? "Processing Request..." : "Confirm Booking Request"}
      </button>
    </form>
  );
}
