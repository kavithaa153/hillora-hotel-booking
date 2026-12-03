import { useState } from "react";
import {
  NavLink,
  Link,
  Outlet
} from "react-router-dom";
import {
  LayoutDashboard,
  BedDouble,
  CalendarDays,
  Mountain,
  Menu,
  X,
  ExternalLink,
  ShieldCheck
} from "lucide-react";
import ScrollToTop from "../common/ScrollToTop";

const links = [
  {
    name: "Dashboard",
    path: "/admin",
    Icon: LayoutDashboard
  },
  {
    name: "Manage Rooms",
    path: "/admin/rooms",
    Icon: BedDouble
  },
  {
    name: "Manage Bookings",
    path: "/admin/bookings",
    Icon: CalendarDays
  }
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory text-forest">

      <ScrollToTop />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#263820] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        <div className="border-b border-white/10 px-7 py-9">

          <Link
            to="/admin"
            onClick={() => setSidebarOpen(false)}
            className="flex flex-col items-center"
          >

            <Mountain size={42} strokeWidth={1.3} />

            <span className="mt-2 font-heading text-4xl tracking-[4px]">
              HILLORA
            </span>

            <span className="mt-2 text-[10px] tracking-[3px] text-white/60">
              ADMIN PANEL
            </span>

          </Link>

          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setSidebarOpen(false)}
            className="absolute right-4 top-4 lg:hidden"
          >
            <X size={22} />
          </button>

        </div>

        <div className="flex-1 overflow-y-auto px-4 py-8">

          <p className="mb-4 px-4 text-[10px] font-semibold tracking-[3px] text-white/40">
            MANAGEMENT
          </p>

          <nav className="space-y-3">

            {links.map(({ name, path, Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/admin"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-4 text-sm transition ${
                    isActive
                      ? "bg-leaf text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`
                }
              >

                <Icon size={20} />

                {name}

              </NavLink>
            ))}

          </nav>

          <div className="mt-8 border-t border-white/10 pt-6">

            <Link
              to="/"
              className="flex items-center gap-3 rounded-xl px-4 py-4 text-sm text-white/70 hover:bg-white/10"
            >

              <ExternalLink size={19} />

              View Website

            </Link>

          </div>

        </div>

        <div className="border-t border-white/10 p-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-leaf">

              <ShieldCheck size={23} />

            </div>

            <div>

              <p className="text-sm font-semibold">
                Administrator
              </p>

              <p className="mt-1 text-xs text-white/50">
                Demo Management
              </p>

            </div>

          </div>

        </div>

      </aside>

      <div className="min-h-screen lg:ml-64">

        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-forest/10 bg-white px-5 py-5 md:px-8">

          <div className="flex items-center gap-4">

            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden"
            >

              <Menu size={25} />

            </button>

            <div>

              <h1 className="font-heading text-2xl font-semibold md:text-3xl">
                Hillora Management
              </h1>

              <p className="mt-1 text-xs text-forest/55">
                Hotel Booking Administration
              </p>

            </div>

          </div>

          <div className="hidden items-center gap-2 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-leaf sm:flex">

            <ShieldCheck size={17} />

            Demo Admin

          </div>

        </header>

        <main className="p-5 md:p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}