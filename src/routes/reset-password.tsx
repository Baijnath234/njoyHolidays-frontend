import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Lock } from "lucide-react";
import { API_CONFIG, API_ENDPOINTS, getFullUrl } from "@/config/api";
import { useTheme } from "@/context/ThemeContext";
import Image from "@/components/common/AppImage";
import LogoImg from "../../public/asset/images/NjoyHolidays_logo.png";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

type ResetPasswordSearch = {
  token?: string;
};

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>): ResetPasswordSearch => ({
    token: typeof search.token === "string" ? search.token : undefined,
  }),
  component: ResetPasswordForm,
});

function ResetPasswordForm() {
  const { token } = Route.useSearch();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isLightTheme = theme === "light" || theme === "sunset";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!password || !confirmPassword) {
      setErrorMsg("Please fill in both password fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        getFullUrl(API_ENDPOINTS.AUTH.RESET_PASSWORD, API_CONFIG.BASE_URL),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token, newPassword: password }),
        },
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Password reset failed");

      setSuccessMsg("Password updated! Redirecting to Sign In...");
      setTimeout(() => navigate({ to: "/signIn" }), 1200);
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : "Password reset failed",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]";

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
            <h1 className="text-2xl font-extrabold">Reset Password</h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Choose a new password for your Njoy Holidayz account.
            </p>
          </div>

          {successMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleReset} className="space-y-4">
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="password"
                placeholder="New Password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className={inputClass}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Updating..." : "Update Password"}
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
