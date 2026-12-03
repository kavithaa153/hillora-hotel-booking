import { useState, useId } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Rooms", path: "/rooms" },
  { name: "Dining", path: "/dining" },
  { name: "Explore", path: "/explore" },
  { name: "Bookings", path: "/bookings" },
  { name: "Profile", path: "/profile" }
];

function HomeLeaf() {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 140 80"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop offset="0%" stopColor="#203509" />
          <stop offset="65%" stopColor="#40590e" />
          <stop offset="100%" stopColor="#788b2b" />
        </linearGradient>
      </defs>

      <path
        d="M0 78 C22 58 13 25 49 16 C82 7 107 24 140 0 C124 39 121 66 84 68 C50 75 28 59 0 78Z"
        fill={`url(#${gradientId})`}
      />

      <path
        d="M5 74 Q70 38 135 5"
        stroke="#a2ad65"
        strokeWidth="0.8"
        opacity="0.6"
        fill="none"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full">
      <div className="mx-auto flex max-w-[1200px] items-center gap-8 px-6 py-5 lg:gap-12 lg:px-10 xl:gap-16">

        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 flex-col items-center text-forest"
        >
          <svg
            viewBox="0 0 100 45"
            width="76"
            height="32"
            className="h-8 w-[76px]"
            aria-hidden="true"
          >
            <path
              d="M3 40 L25 16 L36 28 L51 3 L69 25 L78 15 L98 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />

            <path
              d="M25 16 L18 33 L29 27 L36 28 M51 3 L43 25 L52 19 L62 29 M78 15 L74 30 L84 25"
              fill="currentColor"
            />
          </svg>

          <span className="font-heading text-[30px] font-bold leading-none tracking-[4px]">
            HILLORA
          </span>

          <span className="mt-1 font-heading text-[10px] font-semibold tracking-[2.5px]">
            HILL RESORT & SPA
          </span>
        </NavLink>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 lg:flex xl:gap-4"
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className="relative flex h-[60px] w-[105px] shrink-0 items-center justify-center whitespace-nowrap font-heading text-[19px] font-semibold"
            >
              {({ isActive }) => (
                <>
                  {isActive && <HomeLeaf />}

                  <span
                    className={`relative z-10 transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-forest hover:text-leaf"
                    }`}
                  >
                    {link.name}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-md bg-forest text-white lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="absolute right-6 top-24 flex w-60 flex-col items-center gap-1 rounded-lg border border-forest/10 bg-ivory p-4 shadow-xl lg:hidden"
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setOpen(false)}
              className="relative flex h-[55px] w-full items-center justify-center font-heading text-lg font-semibold"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute inset-y-0 left-1/2 w-[115px] -translate-x-1/2">
                      <HomeLeaf />
                    </div>
                  )}

                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-white"
                        : "text-forest hover:text-leaf"
                    }`}
                  >
                    {link.name}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}