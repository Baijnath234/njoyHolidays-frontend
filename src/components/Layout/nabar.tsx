"use client";

import Image from "@/components/common/AppImage";
import { useEffect, useState } from "react";
import Images from "../../../public/asset/images/NjoyHolidays_logo.png";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Briefcase,
  GitCompareArrows,
  Menu,
  Moon,
  Palette,
  Search,
  Settings,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useBooking } from "@/hooks/useBooking";
import { useCompare } from "@/context/CompareContext";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { bookings } = useBooking();
  const { compareList, setIsCompareOpen } = useCompare();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const totalCartItems = bookings.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Packages", href: "/packages" },
    { label: "Domestic", href: "/domestic" },
    { label: "International", href: "/international" },
    { label: "Flights", href: "/flight" },
    { label: "Hotels", href: "/hotels" },
    { label: "Visa", href: "/visa" },
    { label: "Services", href: "/services" },
  ];

  const cycleTheme = () => {
    const order: Array<"light" | "dark" | "ocean" | "sunset"> = [
      "light",
      "dark",
      "ocean",
      "sunset",
    ];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  const isLightNavbar = theme === "light" || theme === "sunset";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? "shadow-sm backdrop-blur-xl" : "backdrop-blur-md"
      }`}
      style={{
        backgroundColor: "var(--surface-nav)",
        borderColor: "var(--surface-nav-border)",
        color: "var(--text-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center shrink-0 group">
          <div className="relative w-[156px] h-[40px]">
            <Image
              src={Images}
              alt="NjoyHolidayz Logo"
              fill
              priority
              className={`object-contain transition-transform duration-200 group-hover:scale-[1.02] ${
                isLightNavbar
                  ? "invert hue-rotate-180 contrast-125 brightness-95"
                  : ""
              }`}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.label}
                to={link.href as any}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--brand-soft)] text-[var(--brand-primary)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {compareList.length > 0 && (
            <button
              type="button"
              onClick={() => setIsCompareOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--brand-soft)] text-[var(--brand-primary)] border border-[var(--brand-primary)]/20 hover:opacity-90 transition cursor-pointer"
            >
              <GitCompareArrows size={14} />
              <span>Compare ({compareList.length})</span>
            </button>
          )}

          <Link
            to="/search"
            aria-label="Search destinations and packages"
            className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)]/40 transition"
          >
            <Search size={17} />
          </Link>

          <Link
            to="/booking"
            aria-label="Trip Cart"
            className="relative p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)]/40 transition"
          >
            <Briefcase size={17} />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--brand-warm)] text-white text-[10px] font-bold flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={cycleTheme}
            title={`Theme: ${theme} (click to switch)`}
            aria-label="Switch theme"
            className="hidden sm:inline-flex p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--brand-primary)] transition cursor-pointer"
          >
            {theme === "light" ? (
              <Sun size={17} />
            ) : theme === "dark" ? (
              <Moon size={17} />
            ) : (
              <Palette size={17} />
            )}
          </button>

          <Link
            to="/contact"
            className="hidden md:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-[var(--brand-primary)] text-white hover:opacity-95 shadow-sm transition"
          >
            Plan a Trip
          </Link>

          <Link
            to="/signIn"
            className="hidden xl:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition"
          >
            Sign In
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)]"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          className="lg:hidden border-t px-4 py-5 space-y-2 shadow-xl"
          style={{
            backgroundColor: "var(--surface-elevated)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--surface-subtle)]"
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href as any}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--surface-subtle)]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/about"
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--surface-subtle)]"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-[var(--surface-subtle)]"
            >
              Contact
            </Link>
          </div>

          <div className="pt-3 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <Link
              to="/signIn"
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold bg-[var(--brand-primary)] text-white"
            >
              Sign In
            </Link>
            <Link
              to="/signUp"
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)]"
            >
              Sign Up
            </Link>
            <Link
              to="/settings"
              aria-label="Theme Settings"
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-sm font-medium border border-[var(--border-subtle)]"
            >
              <Settings size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
