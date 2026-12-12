import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarCheck,
  ClipboardCheck,
  ExternalLink,
  LayoutDashboard,
  Map,
  Menu,
  PackagePlus,
  Users,
  X,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Packages & Itineraries", to: "/admin/trips", icon: Map },
  { label: "Create Package", to: "/admin/trips/create", icon: PackagePlus },
  { label: "Employee ERP & Reports", to: "/admin/erp", icon: ClipboardCheck },
  { label: "Bookings", to: "/admin/bookings", icon: CalendarCheck },
  { label: "Users & Staff", to: "/admin/users", icon: Users },
];

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-100 flex flex-col justify-between p-5 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">
                Njoy Holidayz
              </span>
              <h2 className="text-lg font-bold text-white">Admin Console</h2>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.to || pathname === "/admin/"
                : pathname === item.to ||
                  (item.to !== "/admin/trips" && pathname.startsWith(item.to)) ||
                  (item.to === "/admin/trips" &&
                    pathname.startsWith("/admin/trips") &&
                    pathname !== "/admin/trips/create");

              return (
                <Link
                  key={item.to}
                  to={item.to as any}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-sky-500 text-slate-950 font-semibold shadow-sm"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <Link
            to="/packages"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-sky-300 transition"
          >
            <span>Live Packages Store</span>
            <ExternalLink size={14} />
          </Link>
          <Link
            to="/"
            className="block text-center px-3.5 py-2 rounded-xl text-xs text-slate-400 hover:text-white transition"
          >
            ← Back to Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Mobile Bar */}
        <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg border border-slate-200 text-slate-700"
          >
            <Menu size={18} />
          </button>
          <span className="font-bold text-sm">Njoy Holidayz Admin</span>
          <Link
            to="/admin/trips/create"
            className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
          >
            + Package
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
