import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { useFetch } from "@/hooks/useApi";
import { API_ENDPOINTS } from "@/config/api";
import { useTheme } from "@/context/ThemeContext";
import Image from "@/components/common/AppImage";
import LogoImg from "../../public/asset/images/NjoyHolidays_logo.png";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPassword,
});

function ForgotPassword() {
  const { theme } = useTheme();
  const isLightTheme = theme === "light" || theme === "sunset";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { makeRequest } = useFetch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);

    if (!email.trim()) {
      setErrorMsg("Please enter your registered email address.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await makeRequest<any>(
        API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
        "POST",
        { username: email.trim() },
      );

      if (error) {
        throw new Error(error);
      }

      setStatusMsg("Password reset instructions have been sent to your email.");
      setEmail("");
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Unable to send reset link right now.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16">
        <div className="w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-8 shadow-xl">
          <div className="flex justify-center mb-5">
            <div className="relative w-40 h-11">
              <Image
                src={LogoImg}
                alt="Njoy Holidayz"
                fill
                className={`object-contain ${
                  isLightTheme
                    ? "invert hue-rotate-180 contrast-125 brightness-95"
                    : ""
                }`}
              />
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-extrabold">Forgot Password</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Enter your email address and we&apos;ll send a reset link.
            </p>
          </div>

          {statusMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <div className="text-center mt-6 pt-5 border-t border-[var(--border-subtle)]">
            <Link
              to="/signIn"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              <ArrowLeft size={15} />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
