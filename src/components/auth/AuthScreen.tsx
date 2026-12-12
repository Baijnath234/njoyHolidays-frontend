"use client";

import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import Image from "@/components/common/AppImage";
import LogoImg from "../../../public/asset/images/NjoyHolidays_logo.png";
import HeroTravelImg from "../../../public/asset/images/Maldives.jpg";
import { API_CONFIG, API_ENDPOINTS, getFullUrl } from "@/config/api";
import { useTheme } from "@/context/ThemeContext";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

interface AuthScreenProps {
  initialMode?: "login" | "register";
}

interface FormData {
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface ErrorType {
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  form?: string;
}

export default function AuthScreen({ initialMode = "login" }: AuthScreenProps) {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isLightTheme = theme === "light" || theme === "sunset";

  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<ErrorType>({});

  const validate = () => {
    const newErrors: ErrorType = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    }
    if (!isLogin && !formData.username.trim()) {
      newErrors.username = "Full name is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!isLogin && formData.password.length < 6) {
      newErrors.password = "Use at least 6 characters";
    }
    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});
    setSuccessMsg(null);

    try {
      if (!isLogin) {
        const res = await fetch(
          getFullUrl(API_ENDPOINTS.AUTH.REGISTER, API_CONFIG.BASE_URL),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.username.trim(),
              email: formData.email.trim(),
              phone: formData.phone.trim(),
              password: formData.password,
              role: "USER",
            }),
          },
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Registration failed");

        setSuccessMsg("Account created successfully! Please sign in below.");
        setIsLogin(true);
      } else {
        const res = await fetch(
          getFullUrl(API_ENDPOINTS.AUTH.LOGIN, API_CONFIG.BASE_URL),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: formData.email.trim(),
              password: formData.password,
            }),
          },
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Invalid credentials");

        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("role", data.user.role);
        sessionStorage.setItem("njoyWelcomeLoginTrigger", "true");

        if (data.user?.role === "ADMIN") {
          navigate({ to: "/admin" });
        } else {
          navigate({ to: "/" });
        }
      }
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : "Unable to connect to authentication service",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const switchMode = (loginMode: boolean) => {
    setIsLogin(loginMode);
    setErrors({});
    setSuccessMsg(null);
  };

  const inputClass =
    "w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] transition";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-5xl rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-2xl grid lg:grid-cols-12"
        >
          {/* Left Brand Visual Column */}
          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[600px] flex flex-col justify-between p-7 sm:p-9 text-white overflow-hidden">
            <Image
              src={HeroTravelImg}
              alt="Maldives Lagoon"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#040c1e]/92 via-[#092140]/82 to-[#0284c7]/75" />

            {/* Top Logo */}
            <div className="relative z-10 flex items-center justify-between">
              <Link to="/" className="inline-block">
                <div className="relative w-44 h-12">
                  <Image
                    src={LogoImg}
                    alt="Njoy Holidayz"
                    fill
                    priority
                    className="object-contain object-left"
                  />
                </div>
              </Link>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/15 backdrop-blur-md border border-white/20 text-sky-200">
                <Sparkles size={12} className="text-amber-300" />
                Trusted Travel
              </span>
            </div>

            {/* Middle Value Story */}
            <div className="relative z-10 my-6 lg:my-0 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Let&apos;s Njoy Every Mile Together.
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                Access curated holiday packages, download itinerary quotes, manage bookings, and connect with your travel concierge.
              </p>

              <ul className="hidden sm:space-y-3 sm:block text-xs sm:text-sm text-slate-100">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-sky-300 shrink-0" />
                  <span>120+ domestic &amp; international destinations</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-sky-300 shrink-0" />
                  <span>Transparent pricing with zero hidden fees</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-sky-300 shrink-0" />
                  <span>24/7 WhatsApp &amp; visa assistance</span>
                </li>
              </ul>
            </div>

            {/* Bottom Social Proof */}
            <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="font-semibold text-white">4.9</span>
                <span className="text-slate-300">Google Rating</span>
              </div>
              <span className="text-sky-200 font-medium">5,000+ Travelers</span>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            {/* Compact Logo & Heading */}
            <div className="mb-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="relative w-36 h-10">
                  <Image
                    src={LogoImg}
                    alt="Njoy Holidayz"
                    fill
                    className={`object-contain object-left ${
                      isLightTheme
                        ? "invert hue-rotate-180 contrast-125 brightness-95"
                        : ""
                    }`}
                  />
                </div>

                {/* Segmented Toggle */}
                <div className="inline-flex p-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => switchMode(true)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      isLogin
                        ? "bg-[var(--brand-primary)] text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode(false)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      !isLogin
                        ? "bg-[var(--brand-primary)] text-white shadow-sm"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                {isLogin ? "Welcome back, traveler" : "Create your account"}
              </h1>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                {isLogin
                  ? "Sign in to continue planning and tracking your trips."
                  : "Join Njoy Holidayz for personalized itineraries & bookings."}
              </p>
            </div>

            {successMsg && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {errors.form && (
              <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-medium">
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                      />
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        placeholder="Rahul Sharma"
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    {errors.username && (
                      <p className="text-rose-500 text-xs mt-1">
                        {errors.username}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                      />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        placeholder="+91 9876543210"
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="you@example.com"
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                {errors.email && (
                  <p className="text-rose-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">
                    Password
                  </label>
                  {isLogin && (
                    <Link
                      to="/forgot-password"
                      className="text-xs font-semibold text-[var(--brand-primary)] hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  )}
                </div>

                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    placeholder="Enter your password"
                    onChange={handleChange}
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-rose-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                    />
                    <input
                      type={showConfirm ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      placeholder="Re-enter password"
                      onChange={handleChange}
                      className={`${inputClass} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((p) => !p)}
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-rose-500 text-xs mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 shadow-sm transition disabled:opacity-50 cursor-pointer mt-2"
              >
                <span>
                  {loading
                    ? "Please wait..."
                    : isLogin
                      ? "Sign In to Njoy Holidayz"
                      : "Create My Account"}
                </span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-emerald-500" />
                <span>Encrypted &amp; secure authentication</span>
              </div>

              <button
                type="button"
                onClick={() => switchMode(!isLogin)}
                className="font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                {isLogin
                  ? "Don't have an account? Sign Up"
                  : "Already registered? Sign In"}
              </button>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
