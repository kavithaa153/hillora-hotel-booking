import { Link } from "react-router-dom";
import {
  Mountain,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Instagram,
  Facebook
} from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Our Rooms", path: "/rooms" },
    { name: "Dining", path: "/dining" },
    { name: "Explore", path: "/explore" },
    { name: "My Bookings", path: "/bookings" }
  ];

  return (
    <footer className="bg-[#24351f] text-[#f5f2e9]">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Mountain size={48} strokeWidth={1.2} />

            <h2 className="mt-3 font-heading text-4xl tracking-[5px]">
              HILLORA
            </h2>

            <p className="mt-1 text-[10px] tracking-[4px]">
              HILL RESORT & SPA
            </p>

            <p className="mt-6 text-sm leading-7 text-white/65">
              Escape to the hills and discover a beautiful
              connection between nature, comfort and luxury.
            </p>

            <div className="mt-6 flex gap-4">
              <Instagram size={20} aria-hidden="true" />
              <Facebook size={20} aria-hidden="true" />
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-heading text-2xl">
              Explore Hillora
            </h3>

            <div className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                >
                  {link.name}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-heading text-2xl">
              Destinations
            </h3>

            <div className="flex flex-col gap-4">
              {["Ooty", "Kodaikanal", "Munnar", "Coorg"].map(
                (destination) => (
                  <Link
                    key={destination}
                    to="/rooms"
                    className="text-sm text-white/65 hover:text-white"
                  >
                    {destination}
                  </Link>
                )
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-heading text-2xl">
              Get In Touch
            </h3>

            <div className="flex flex-col gap-5 text-sm text-white/65">

              <div className="flex items-start gap-3">
                <MapPin size={19} className="shrink-0" />
                <span>Nilgiri Hills, Tamil Nadu, India</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>Contact information coming soon</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>stay@hillora.example</span>
              </div>

              <Link
                to="/rooms"
                className="mt-3 inline-flex w-fit items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-[#b59a73] px-6 py-3 font-semibold text-[#24351f]"
              >
                Book Your Stay
                <ArrowUpRight size={17} />
              </Link>

            </div>
          </div>

        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/55 md:flex-row">

          <p>
            © {new Date().getFullYear()} Hillora Resort.
            All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/profile">My Account</Link>
            <Link to="/settings">Settings</Link>
          </div>

          <p>Inspired by Nature. Designed for You.</p>

        </div>
      </div>
    </footer>
  );
}