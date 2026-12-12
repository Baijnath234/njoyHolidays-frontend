import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  CircleDollarSign,
  ClipboardCheck,
  ClipboardList,
  Edit3,
  Eye,
  Layers,
  Map,
  PackagePlus,
  Plane,
  RefreshCw,
  Users,
} from "lucide-react";
import { useMemo } from "react";
import { API_CONFIG, API_ENDPOINTS, getFullUrl } from "@/config/api";
import { useApi } from "@/hooks/useApi";
import { useAuthFetch } from "@/hooks/useAuthFetch";
import { getMergedPackages } from "@/lib/packageStore";
import {
  getMergedAttendance,
  getMergedEmployees,
  getMergedWorkReports,
  getTodayDateStr,
} from "@/lib/erpStore";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
};

type Booking = {
  id: string;
  fullName: string;
  numberOfPeople: number;
  travelDate: string;
  createdAt: string;
  status?: "pending" | "confirmed" | "cancelled";
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const getMonthLabel = (date: Date) =>
  date.toLocaleString("en-US", { month: "short" });

function AdminDashboard() {
  const {
    data: bookingsData,
    status: bookingsStatus,
    reload: reloadBookings,
  } = useApi<Booking[]>(API_ENDPOINTS.BOOKINGS.GET_ALL, {
    baseUrl: API_CONFIG.BASE_URL,
  });

  const {
    data: packagesData,
    status: packagesStatus,
    reload: reloadPackages,
  } = useApi<any[]>(API_ENDPOINTS.PACKAGES.GET_ALL, {
    baseUrl: API_CONFIG.PACKAGES_API_URL,
    skipAuth: true,
  });

  const {
    data: usersData,
    status: usersStatus,
    reload: reloadUsers,
  } = useAuthFetch<User[]>(
    getFullUrl(API_ENDPOINTS.USERS.GET_ALL, API_CONFIG.BASE_URL),
  );

  const bookings = useMemo(
    () => (Array.isArray(bookingsData) ? bookingsData : []),
    [bookingsData],
  );
  const users = useMemo(
    () => (Array.isArray(usersData) ? usersData : []),
    [usersData],
  );
  const mergedPackages = useMemo(
    () => getMergedPackages(Array.isArray(packagesData) ? packagesData : null),
    [packagesData],
  );
  const erpEmployees = useMemo(
    () => getMergedEmployees(Array.isArray(usersData) ? usersData : null),
    [usersData],
  );
  const erpAttendanceToday = useMemo(
    () => getMergedAttendance().filter((a) => a.date === getTodayDateStr()),
    [],
  );
  const erpWorkReports = useMemo(() => getMergedWorkReports(), []);

  const stats = useMemo(() => {
    const totalUsers = users.length;
    const activeUsers = users.filter((user) => user.isActive).length;
    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(
      (booking) => booking.status === "confirmed",
    ).length;
    const pendingBookings = bookings.filter(
      (booking) => !booking.status || booking.status === "pending",
    ).length;
    const totalTravelers = bookings.reduce(
      (sum, booking) => sum + (Number(booking.numberOfPeople) || 0),
      0,
    );
    const totalPackages = mergedPackages.length;
    const domesticCount = mergedPackages.filter(
      (p) => p.region === "Domestic",
    ).length;
    const internationalCount = mergedPackages.filter(
      (p) => p.region !== "Domestic",
    ).length;

    const totalItineraryDays = mergedPackages.reduce(
      (sum, pkg) => sum + (pkg.itinerary?.length || 0),
      0,
    );
    const packagesWithItinerary = mergedPackages.filter(
      (pkg) => (pkg.itinerary?.length || 0) > 0,
    ).length;
    const totalCatalogValue = mergedPackages.reduce(
      (sum, pkg) => sum + (Number(pkg.price) || 0),
      0,
    );

    return {
      activeUsers,
      confirmedBookings,
      pendingBookings,
      totalBookings,
      totalCatalogValue,
      totalItineraryDays,
      totalPackages,
      packagesWithItinerary,
      domesticCount,
      internationalCount,
      totalTravelers,
      totalUsers,
    };
  }, [bookings, mergedPackages, users]);

  const monthlyBookings = useMemo(() => {
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      return {
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: getMonthLabel(date),
        value: 0,
      };
    });

    bookings.forEach((booking) => {
      const date = new Date(booking.createdAt || booking.travelDate);
      if (Number.isNaN(date.getTime())) return;
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const month = months.find((item) => item.key === key);
      if (month) month.value += 1;
    });

    return months;
  }, [bookings]);

  const maxMonthlyBookings = Math.max(
    ...monthlyBookings.map((item) => item.value),
    1,
  );
  const confirmedPercent = stats.totalBookings
    ? Math.round((stats.confirmedBookings / stats.totalBookings) * 100)
    : 0;
  const pendingPercent = stats.totalBookings
    ? Math.round((stats.pendingBookings / stats.totalBookings) * 100)
    : 0;
  const cancelledPercent = Math.max(
    0,
    100 - confirmedPercent - pendingPercent,
  );
  const isLoading =
    bookingsStatus === "loading" ||
    packagesStatus === "loading" ||
    usersStatus === "loading";

  const summaryCards = [
    {
      label: "Total Packages",
      value: stats.totalPackages,
      helper: `${stats.domesticCount} Domestic • ${stats.internationalCount} Intl`,
      to: "/admin/trips" as const,
      icon: Map,
      color: "bg-sky-50 text-sky-700",
    },
    {
      label: "Itinerary Usage",
      value: `${stats.totalItineraryDays} Days`,
      helper: `${stats.packagesWithItinerary}/${stats.totalPackages} packages configured`,
      to: "/admin/trips" as const,
      icon: Layers,
      color: "bg-violet-50 text-violet-700",
    },
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      helper: `${stats.totalTravelers} travellers`,
      to: "/admin/bookings" as const,
      icon: CalendarDays,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Total Users",
      value: stats.totalUsers,
      helper: `${stats.activeUsers} active accounts`,
      to: "/admin/users" as const,
      icon: Users,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Catalog Value",
      value: `₹${currencyFormatter.format(stats.totalCatalogValue)}`,
      helper: "Combined base package rates",
      to: "/admin/trips/create" as const,
      icon: CircleDollarSign,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Njoy Holidayz Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create, edit, and delete tour packages, track day-wise itinerary usage, and monitor bookings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/trips/create"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition"
          >
            <PackagePlus size={16} />
            + Create Package
          </Link>

          <button
            type="button"
            onClick={() => {
              reloadBookings();
              reloadPackages();
              reloadUsers();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="rounded-xl bg-white p-4 text-sm text-slate-600 shadow-sm">
          Syncing dashboard metrics...
        </div>
      )}

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {card.label}
                  </p>
                  <p className="mt-2.5 text-2xl sm:text-3xl font-bold text-slate-900">
                    {card.value}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500">{card.helper}</p>
                </div>
                <div className={`rounded-xl p-2.5 ${card.color}`}>
                  <Icon size={20} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Itinerary Usage Breakdown Table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Itinerary-Based Package Usage
            </h2>
            <p className="text-sm text-slate-500">
              Track configured itinerary days, stay tiers, and jump directly to edit or inspect each package.
            </p>
          </div>
          <Link
            to="/admin/trips"
            className="text-sm font-semibold text-sky-600 hover:underline"
          >
            Manage All Packages →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Package</th>
                <th className="py-3 px-4">Region &amp; Category</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Itinerary Coverage</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 pl-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mergedPackages.slice(0, 7).map((pkg) => {
                const configuredDays = pkg.itinerary?.length || 0;
                const targetDays = pkg.days || configuredDays || 1;
                const coveragePct = Math.min(
                  100,
                  Math.round((configuredDays / targetDays) * 100),
                );

                return (
                  <tr key={pkg.slug} className="hover:bg-slate-50/80">
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-slate-900">{pkg.title}</p>
                      <p className="text-xs text-slate-500">{pkg.locationLabel}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {pkg.region || "International"} • {pkg.category || "Tour"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{pkg.duration}</td>
                    <td className="py-3.5 px-4">
                      <div className="w-36 space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-700">
                            {configuredDays} / {targetDays} Days
                          </span>
                          <span
                            className={
                              coveragePct >= 100
                                ? "text-emerald-600"
                                : "text-amber-600"
                            }
                          >
                            {coveragePct}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              coveragePct >= 100
                                ? "bg-emerald-500"
                                : "bg-amber-500"
                            }`}
                            style={{ width: `${coveragePct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      ₹{currencyFormatter.format(pkg.price)}
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to="/admin/trips/$slug"
                          params={{ slug: pkg.slug }}
                          title="View Package & Itinerary"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-sky-600 hover:border-sky-200"
                        >
                          <Eye size={15} />
                        </Link>
                        <Link
                          to="/admin/trips/edit/$id"
                          params={{ id: pkg.id || pkg.slug }}
                          title="Edit Package & Itinerary"
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-200"
                        >
                          <Edit3 size={15} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Staff ERP Attendance & Working Reports Snapshot */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ClipboardCheck size={19} className="text-sky-600" />
              <span>Employee Attendance &amp; Working Reports (ERP)</span>
            </h2>
            <p className="text-sm text-slate-500">
              {erpAttendanceToday.length} of {erpEmployees.length} staff clocked in today •{" "}
              {erpWorkReports.filter((r) => r.status === "Submitted").length} reports awaiting review
            </p>
          </div>
          <Link
            to="/admin/erp"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-sky-600 text-white text-xs sm:text-sm font-semibold hover:bg-sky-700 transition"
          >
            Open Employee ERP →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {erpWorkReports.slice(0, 3).map((rep) => (
            <div
              key={rep.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-slate-900">
                  {rep.employeeName}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    rep.status === "Approved"
                      ? "bg-emerald-50 text-emerald-700"
                      : rep.status === "Needs Revision"
                        ? "bg-rose-50 text-rose-700"
                        : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {rep.status}
                </span>
              </div>
              <p className="text-xs font-medium text-sky-700">
                {rep.moduleWorked} • {rep.hoursSpent}h
              </p>
              <p className="text-xs text-slate-600 line-clamp-2">
                {rep.taskSummary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Graphs */}
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Booking Graph
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Last 6 months booking volume
              </p>
            </div>
            <ClipboardList className="text-sky-600" size={22} />
          </div>

          <div className="mt-8 flex h-56 items-end gap-4 border-b border-slate-200 pb-4">
            {monthlyBookings.map((month) => (
              <div key={month.key} className="flex h-full flex-1 flex-col justify-end">
                <div className="flex flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-sky-600 transition-all"
                    style={{
                      height: `${Math.max(
                        (month.value / maxMonthlyBookings) * 100,
                        month.value ? 10 : 3,
                      )}%`,
                    }}
                  />
                </div>
                <div className="mt-3 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    {month.value}
                  </p>
                  <p className="text-xs text-slate-500">{month.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Booking Status Split
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Confirmed vs pending vs cancelled
              </p>
            </div>
            <Plane className="text-emerald-600" size={22} />
          </div>

          <div className="mt-6 flex flex-col items-center">
            <div
              className="grid h-44 w-44 place-items-center rounded-full"
              style={{
                background: `conic-gradient(#16a34a 0 ${confirmedPercent}%, #f59e0b ${confirmedPercent}% ${
                  confirmedPercent + pendingPercent
                }%, #ef4444 ${confirmedPercent + pendingPercent}% 100%)`,
              }}
            >
              <div className="grid h-28 w-28 place-items-center rounded-full bg-white text-center">
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stats.totalBookings}
                  </p>
                  <p className="text-xs text-slate-500">Bookings</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid w-full gap-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-3 w-3 rounded-full bg-green-600" />
                  Confirmed
                </span>
                <span className="font-semibold">{confirmedPercent}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  Pending
                </span>
                <span className="font-semibold">{pendingPercent}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  Cancelled
                </span>
                <span className="font-semibold">{cancelledPercent}%</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
