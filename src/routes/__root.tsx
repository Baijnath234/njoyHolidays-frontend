import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { BookingProvider } from "@/context/BookingContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { CompareProvider } from "@/context/CompareContext";
import CompareDrawer from "@/components/common/CompareDrawer";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

function RootLayout() {
  return (
    <BookingProvider>
      <ThemeProvider>
        <CompareProvider>
          <Outlet />
          <CompareDrawer />
          {import.meta.env.DEV && (
            <TanStackRouterDevtools position="bottom-right" />
          )}
        </CompareProvider>
      </ThemeProvider>
    </BookingProvider>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--surface-page)] text-[var(--text-primary)] px-6 text-center">
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--brand-soft)] text-[var(--brand-primary)] mb-4">
        404 Error
      </span>
      <h1 className="text-4xl md:text-5xl font-bold mb-3">Page Not Found</h1>
      <p className="text-[var(--text-muted)] max-w-md mb-8">
        The destination or page you are looking for could not be found. Let&apos;s get you back on track.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          to="/"
          className="bg-[var(--brand-primary)] text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Back to Home
        </Link>
        <Link
          to="/packages"
          className="border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--text-primary)] px-6 py-3 rounded-xl font-semibold hover:bg-[var(--surface-subtle)] transition"
        >
          Browse Packages
        </Link>
      </div>
    </div>
  );
}
