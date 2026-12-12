"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { API_CONFIG } from "@/config/api";

interface ContactFormProps {
  title?: string;
  buttonLabel?: string;
  showVisaFields?: boolean;
}

const ContactForm = ({
  title = "Send an Enquiry",
  buttonLabel = "Send Message",
  showVisaFields = false,
}: ContactFormProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [visaType, setVisaType] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const formEndpoint = API_CONFIG.FORM_ENDPOINT;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formTitle: title,
          fullName,
          email,
          phone,
          country,
          visaType,
          message,
          page: showVisaFields ? "Visa Page" : "Contact Page",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit your enquiry right now. Please try WhatsApp or phone.");
      }

      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setCountry("");
      setVisaType("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred. Please try again.",
      );
    }
  };

  const inputClass =
    "w-full p-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]";

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-sm p-6 sm:p-8 space-y-4"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
        {title}
      </h2>

      {status === "success" && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 p-4 text-sm flex items-center gap-2">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>Your enquiry was sent successfully. Our travel desk will contact you soon.</span>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 p-4 text-sm">
          {errorMessage}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name *"
          className={inputClass}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address *"
          className={inputClass}
        />
      </div>

      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone / WhatsApp Number"
        className={inputClass}
      />

      {showVisaFields && (
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Destination Country"
            className={inputClass}
          />
          <input
            type="text"
            value={visaType}
            onChange={(e) => setVisaType(e.target.value)}
            placeholder="Visa Type (Tourist, Business, Student)"
            className={inputClass}
          />
        </div>
      )}

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        placeholder="Tell us about your travel dates, destination, or requirements *"
        className={inputClass}
      />

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[var(--brand-primary)] text-white py-3.5 px-4 rounded-xl font-semibold text-sm hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
      >
        {status === "loading" ? "Sending..." : buttonLabel}
      </button>
    </form>
  );
};

export default ContactForm;
