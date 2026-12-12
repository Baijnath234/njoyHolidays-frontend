"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, X } from "lucide-react";
import Image from "@/components/common/AppImage";
import LogoImg from "../../../public/asset/images/NjoyHolidays_logo.png";

interface WelcomeIntroProps {
  visible: boolean;
  onComplete: () => void;
}

function CloudBank({
  flip = false,
  opacity = 0.85,
}: {
  flip?: boolean;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 360 140"
      fill="none"
      className={`w-full h-auto ${flip ? "-scale-x-100" : ""}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M44 122h272c26 0 44-16 44-36 0-18-14-33-34-36-6-21-26-36-50-36-18 0-34 8-44 21-9-8-22-13-36-13-29 0-53 20-56 47-5-2-10-3-16-3-25 0-46 17-46 38 0 7 2 13 6 18Z"
        fill="url(#smoothCloudGrad)"
      />
      <defs>
        <linearGradient
          id="smoothCloudGrad"
          x1="180"
          y1="10"
          x2="180"
          y2="130"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.42" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PlanetCrest() {
  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
      <svg
        viewBox="0 0 140 140"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="globeSphere" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#bae6fd" />
            <stop offset="38%" stopColor="#0ea5e9" />
            <stop offset="78%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
          <clipPath id="globeMask">
            <circle cx="70" cy="70" r="44" />
          </clipPath>
        </defs>

        {/* Soft Radial Halo (no CSS blur filter for smooth 60fps) */}
        <circle cx="70" cy="70" r="56" fill="rgba(56, 189, 248, 0.14)" />

        {/* Back Orbital Ring */}
        <ellipse
          cx="70"
          cy="70"
          rx="62"
          ry="18"
          transform="rotate(-16 70 70)"
          stroke="rgba(186, 230, 253, 0.38)"
          strokeWidth="2"
          fill="none"
        />

        {/* Planet Body */}
        <circle cx="70" cy="70" r="44" fill="url(#globeSphere)" />

        {/* Continents & Shine */}
        <g clipPath="url(#globeMask)">
          <path
            d="M36 48c10-8 24-4 27 6 3 9-5 17-3 26 2 8 12 12 9 20-3 10-20 12-29 3-11-11-14-44-4-55Z"
            fill="url(#landGrad)"
            opacity="0.92"
          />
          <path
            d="M78 34c11-4 25 6 28 18 3 13-5 29-18 32-10 3-17-6-17-16 0-12-5-29 7-34Z"
            fill="url(#landGrad)"
            opacity="0.9"
          />
          <path
            d="M58 24c8-3 17 1 19 8 2 5-6 9-14 8-7-1-10-12-5-16Z"
            fill="#fef08a"
            opacity="0.82"
          />
          <ellipse
            cx="52"
            cy="46"
            rx="19"
            ry="11"
            transform="rotate(-24 52 46)"
            fill="rgba(255, 255, 255, 0.24)"
          />
        </g>

        {/* Crisp Rim */}
        <circle
          cx="70"
          cy="70"
          r="44"
          stroke="rgba(224, 242, 254, 0.65)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Front Golden Ring Arc */}
        <path
          d="M 11 87 A 62 18 -16 0 0 129 53"
          stroke="rgba(253, 224, 71, 0.88)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Tiny Plane on Orbit Tip */}
        <path
          d="M126 49l7-3-3 6-1.5-2-2.5-1Z"
          fill="#fef08a"
        />
      </svg>
    </div>
  );
}

export default function WelcomeIntro({
  visible,
  onComplete,
}: WelcomeIntroProps) {
  useEffect(() => {
    if (!visible) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", handleKey);

    const timer = setTimeout(() => {
      onComplete();
    }, 4500);

    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(timer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="welcome-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden flex flex-col items-center justify-center px-4 select-none"
          style={{
            background:
              "radial-gradient(circle at 50% 62%, #0c4a6e 0%, #092140 48%, #040c1e 100%)",
          }}
        >
          {/* Subtle Warm Horizon Glow (radial gradient, zero heavy CSS blur) */}
          <motion.div
            initial={{ opacity: 0.2, scale: 0.85 }}
            animate={{ opacity: 0.85, scale: 1.05 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(56,189,248,0.22) 0%, rgba(251,191,36,0.08) 32%, transparent 65%)",
              willChange: "transform, opacity",
            }}
          />

          {/* Parting Left Cloud Bank */}
          <motion.div
            initial={{ x: -30, y: -20, opacity: 0.9 }}
            animate={{ x: -210, y: 10, opacity: 0.18 }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[22%] left-[8%] sm:left-[18%] w-64 sm:w-80 pointer-events-none z-20"
            style={{ willChange: "transform, opacity" }}
          >
            <CloudBank opacity={0.85} />
          </motion.div>

          {/* Parting Right Cloud Bank */}
          <motion.div
            initial={{ x: 30, y: -35, opacity: 0.9 }}
            animate={{ x: 210, y: 8, opacity: 0.18 }}
            transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[20%] right-[8%] sm:right-[18%] w-64 sm:w-80 pointer-events-none z-20"
            style={{ willChange: "transform, opacity" }}
          >
            <CloudBank flip opacity={0.82} />
          </motion.div>

          {/* Soft Foreground Cloud Wisp Gliding Away */}
          <motion.div
            initial={{ x: -120, y: 0, opacity: 0.75 }}
            animate={{ x: 260, y: -15, opacity: 0 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute top-[38%] left-1/2 -translate-x-1/2 w-72 sm:w-96 pointer-events-none z-40"
            style={{ willChange: "transform, opacity" }}
          >
            <CloudBank opacity={0.7} />
          </motion.div>

          {/* Top Skip Button */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute top-5 right-5 z-50 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition cursor-pointer"
          >
            <span>Skip Intro</span>
            <X size={14} />
          </button>

          {/* Center Landing Stage */}
          <div className="relative z-30 flex flex-col items-center text-center max-w-lg w-full">
            {/* Planet Landing Pedestal */}
            <div className="relative w-36 h-36 flex items-center justify-center mb-2">
              {/* Target Dock Ring */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute w-32 h-32 rounded-full border border-sky-300/25 bg-sky-400/5"
              />

              {/* Landing Pulse Ring (CSS-timed at 1.75s without state re-render) */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: [0.85, 1.55], opacity: [0, 0.75, 0] }}
                transition={{
                  delay: 1.65,
                  duration: 1.1,
                  times: [0, 0.25, 1],
                  ease: "easeOut",
                }}
                className="absolute w-32 h-32 rounded-full border-2 border-amber-300/80 pointer-events-none"
                style={{ willChange: "transform, opacity" }}
              />

              {/* Curved Parabolic Flight -> Smooth Dock into Logo */}
              <motion.div
                initial={{ x: -240, y: -210, scale: 1.45, rotate: -28, opacity: 0 }}
                animate={{ x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  x: { duration: 1.85, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 1.85, ease: [0.45, 0, 0.55, 1] },
                  scale: { duration: 1.85, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 1.85, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.45, ease: "easeOut" },
                }}
                style={{ willChange: "transform, opacity" }}
              >
                {/* Gentle perpetual float after settling */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    delay: 1.9,
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ willChange: "transform" }}
                >
                  <PlanetCrest />
                </motion.div>
              </motion.div>
            </div>

            {/* Brand Logo & Tagline Lockup (choreographed smoothly after touchdown) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="relative w-64 sm:w-80 h-16 sm:h-20 mb-2">
                <Image
                  src={LogoImg}
                  alt="Njoy Holidayz"
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-sky-200 mb-3">
                <Compass size={13} className="text-amber-300" />
                <span>Tours • Flights • Hotels • Visa</span>
              </div>

              <p className="text-sm sm:text-base text-slate-200 max-w-md mb-6">
                Explore curated domestic and international escapes with transparent pricing and 24/7 travel support.
              </p>

              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 font-bold text-sm shadow-lg hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>Enter Njoy Holidayz</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>
          </div>

          {/* Smooth Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.5, ease: "linear" }}
              className="h-full origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300"
              style={{ willChange: "transform" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
