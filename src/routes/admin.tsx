import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <ul className="space-y-3">
          <li>
            <Link to="/admin" className="hover:text-gray-300">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/admin/trips" className="hover:text-gray-300">
              Trips
            </Link>
          </li>

          <li>
            <Link to="/admin/bookings" className="hover:text-gray-300">
              Bookings
            </Link>
          </li>

          <li>
            <Link to="/admin/users" className="hover:text-gray-300">
              Users
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
