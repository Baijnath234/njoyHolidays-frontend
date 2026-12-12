import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { API_CONFIG, API_ENDPOINTS, getFullUrl } from "@/config/api";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

export const Route = createFileRoute("/signUp")({
  component: AuthForm,
});

interface FormData {
  username?: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
}

interface ErrorType {
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  form?: string;
}

function AuthForm() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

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

    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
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

    try {
      if (!isLogin) {
        const res = await fetch(
          getFullUrl(API_ENDPOINTS.AUTH.REGISTER, API_CONFIG.BASE_URL),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.username,
              email: formData.email,
              phone: formData.phone,
              password: formData.password,
              role: "USER",
            }),
          },
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Registration failed");
        setIsLogin(true);
      } else {
        const res = await fetch(
          getFullUrl(API_ENDPOINTS.AUTH.LOGIN, API_CONFIG.BASE_URL),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: formData.email,
              password: formData.password,
            }),
          },
        );

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Invalid credentials");

        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("role", data.user.role);

        if (data.user?.role === "ADMIN") {
          navigate({ to: "/admin" });
        } else {
          navigate({ to: "/" });
        }
      }
    } catch (error) {
      setErrors({
        form: error instanceof Error ? error.message : "Authentication failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 flex items-center justify-center px-4 pt-28 pb-16">
        <div className="w-full max-w-md rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-8 shadow-xl">
          <div className="text-center mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[var(--brand-soft)] text-[var(--brand-primary)] mb-3">
              Traveler Account
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {isLogin ? "Welcome Back" : "Create Your Account"}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {isLogin
                ? "Sign in to manage your bookings and saved trips"
                : "Register with Njoy Holidayz to start planning"}
            </p>
          </div>

          {errors.form && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
                className={inputClass}
              />
              {errors.email && (
                <p className="text-rose-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {!isLogin && (
              <>
                <input
                  type="text"
                  name="username"
                  placeholder="Full Name"
                  onChange={handleChange}
                  className={inputClass}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  onChange={handleChange}
                  className={inputClass}
                />
              </>
            )}

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className={inputClass}
              />
              {errors.password && (
                <p className="text-rose-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {!isLogin && (
              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  onChange={handleChange}
                  className={inputClass}
                />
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
              className="w-full py-3.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:opacity-95 transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="text-center mt-6 pt-5 border-t border-[var(--border-subtle)] space-y-2">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
              className="text-sm font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
            >
              {isLogin
                ? "New to Njoy Holidayz? Create an account"
                : "Already have an account? Sign In"}
            </button>

            {isLogin && (
              <div>
                <Link
                  to="/forgot-password"
                  className="text-xs text-[var(--text-muted)] hover:text-[var(--brand-primary)]"
                >
                  Forgot Password?
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
