import { createFileRoute } from "@tanstack/react-router";
import { useTheme } from "@/context/ThemeContext";
import { Check, Moon, Palette, Sun, Waves } from "lucide-react";
import NavBar from "@/components/Layout/nabar";
import Footer from "@/components/Layout/Footer";

type Theme = "light" | "dark" | "ocean" | "sunset";

const themes: {
  name: string;
  value: Theme;
  desc: string;
  swatch: string;
  icon: React.ReactNode;
}[] = [
  {
    name: "Crisp Light",
    value: "light",
    desc: "Clean editorial daylight palette",
    swatch: "bg-sky-500",
    icon: <Sun size={18} />,
  },
  {
    name: "Midnight Dark",
    value: "dark",
    desc: "Low-glare slate & sky blue accents",
    swatch: "bg-slate-900",
    icon: <Moon size={18} />,
  },
  {
    name: "Ocean Breeze",
    value: "ocean",
    desc: "Deep coastal navy & cyan tones",
    swatch: "bg-cyan-500",
    icon: <Waves size={18} />,
  },
  {
    name: "Warm Sunset",
    value: "sunset",
    desc: "Warm ivory & vibrant coral highlights",
    swatch: "bg-orange-500",
    icon: <Palette size={18} />,
  },
];

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-page)] text-[var(--text-primary)]">
      <NavBar />

      <main className="flex-1 pt-28 pb-20 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[var(--brand-soft)] text-[var(--brand-primary)] mb-3">
            Preferences
          </span>
          <h1 className="text-3xl font-extrabold mb-2">Appearance &amp; Theme</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Choose a color theme that suits your browsing environment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {themes.map((item) => {
            const active = theme === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setTheme(item.value)}
                className={`p-5 rounded-2xl border text-left transition flex items-start justify-between gap-4 cursor-pointer ${
                  active
                    ? "border-[var(--brand-primary)] bg-[var(--brand-soft)]/50 shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-subtle)]"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl ${item.swatch} text-white flex items-center justify-center shrink-0`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h2 className="font-bold text-base">{item.name}</h2>
                    <p className="text-xs text-[var(--text-muted)] mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {active && (
                  <span className="p-1.5 rounded-full bg-[var(--brand-primary)] text-white">
                    <Check size={14} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
