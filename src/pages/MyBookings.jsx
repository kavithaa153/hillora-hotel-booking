import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CheckCircle2,
  Search,
  Leaf,
  ArrowRight
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";
import { getBookingStatus } from "../utils/bookingUtils";
import BookingCard from "../components/booking/BookingCard";
import ConfirmDialog from "../components/common/ConfirmDialog";

export default function MyBookings() {
  const { bookings, cancelBooking } = useHotel();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedBooking, setSelectedBooking] =
    useState(null);

  const confirmedCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "confirmed"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "cancelled"
  ).length;

  const completedCount = bookings.filter(
    (booking) => getBookingStatus(booking) === "completed"
  ).length;

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      Icon: CalendarDays,
      style: "bg-ivory text-forest"
    },
    {
      label: "Confirmed",
      value: confirmedCount,
      Icon: CalendarCheck,
      style: "bg-green-50 text-green-700"
    },
    {
      label: "Cancelled",
      value: cancelledCount,
      Icon: CalendarX,
      style: "bg-red-50 text-red-600"
    },
    {
      label: "Completed",
      value: completedCount,
      Icon: CheckCircle2,
      style: "bg-blue-50 text-blue-700"
    }
  ];

  const filters = [
    { label: "All Bookings", value: "all" },
    { label: "Confirmed", value: "confirmed" },
    { label: "Cancelled", value: "cancelled" },
    { label: "Completed", value: "completed" }
  ];

  const filteredBookings = bookings
    .filter((booking) => {
      const searchText = search.trim().toLowerCase();

      const matchesStatus =
        filter === "all" ||
        getBookingStatus(booking) === filter;

      const matchesSearch =
        booking.bookingCode
          .toLowerCase()
          .includes(searchText) ||
        booking.roomName
          .toLowerCase()
          .includes(searchText) ||
        booking.destination
          .toLowerCase()
          .includes(searchText);

      return matchesStatus && matchesSearch;
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );

  function handleCancellation() {
    if (!selectedBooking) return;

    const result = cancelBooking(selectedBooking.id);

    if (result.success) {
      toast.success("Your booking has been cancelled.");
    } else {
      toast.error(
        result.message || "Unable to cancel booking."
      );
    }

    setSelectedBooking(null);
  }

  function resetFilters() {
    setFilter("all");
    setSearch("");
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36 lg:px-12">

      <div className="mx-auto max-w-[1250px]">

        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={19} />

            <span className="text-xs font-semibold tracking-[3px]">
              YOUR MOUNTAIN JOURNEYS
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            My Reservations
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-forest/65">
            Manage your upcoming escapes, explore your
            booking history and prepare for your next
            unforgettable stay.
          </p>

        </div>

        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {stats.map(({ label, value, Icon, style }) => (
            <div
              key={label}
              className="rounded-2xl border border-forest/10 bg-white p-5 shadow-sm md:p-6"
            >

              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${style}`}
              >
                <Icon size={23} />
              </div>

              <p className="text-xs text-forest/65 md:text-sm">
                {label}
              </p>

              <p className="mt-2 font-heading text-4xl font-bold text-forest">
                {value}
              </p>

            </div>
          ))}

        </div>

        <div className="mb-8 rounded-2xl border border-forest/10 bg-white p-5">

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

            <div className="flex flex-wrap gap-2">

              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={filter === item.value}
                  onClick={() => setFilter(item.value)}
                  className={`rounded-full px-4 py-2.5 text-xs font-medium transition sm:text-sm ${
                    filter === item.value
                      ? "bg-forest text-white"
                      : "bg-ivory text-forest hover:bg-forest/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}

            </div>

            <div className="relative w-full lg:max-w-xs">

              <Search
                size={18}
                className="absolute left-4 top-3.5 text-leaf"
              />

              <input
                type="search"
                aria-label="Search bookings"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search your bookings..."
                className="w-full rounded-lg border border-forest/15 bg-ivory px-4 py-3 pl-11 text-sm outline-none focus:border-leaf"
              />

            </div>

          </div>

        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <p className="text-sm font-medium text-forest">
            {filteredBookings.length}{" "}
            {filteredBookings.length === 1
              ? "reservation"
              : "reservations"}
          </p>

          <Link
            to="/rooms"
            className="flex items-center gap-2 text-sm font-semibold text-leaf"
          >
            Book Another Stay
            <ArrowRight size={17} />
          </Link>

        </div>

        {filteredBookings.length > 0 ? (

          <div className="space-y-6">

            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={setSelectedBooking}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-dashed border-forest/20 bg-white px-6 py-20 text-center">

            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-ivory">

              <CalendarDays
                size={45}
                strokeWidth={1.3}
                className="text-leaf"
              />

            </div>

            <h2 className="font-heading text-4xl font-semibold text-forest">

              {bookings.length === 0
                ? "Your Journey Awaits"
                : "No Matching Reservations"}

            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-forest/65">

              {bookings.length === 0
                ? "You haven't made any reservations yet. Discover your perfect mountain retreat and create beautiful memories."
                : "No reservations match your selected filters. Try changing your search."}

            </p>

            {bookings.length === 0 ? (

              <Link
                to="/rooms"
                className="mt-7 inline-flex items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white"
              >
                Explore Our Rooms
                <ArrowRight size={18} />
              </Link>

            ) : (

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white"
              >
                Clear Filters
              </button>

            )}

          </div>

        )}

      </div>

      <ConfirmDialog
        open={Boolean(selectedBooking)}
        title="Cancel Reservation?"
        message={`Are you sure you want to cancel your reservation at ${
          selectedBooking?.roomName || ""
        }? This action cannot be undone.`}
        confirmText="Cancel Booking"
        cancelText="Keep Booking"
        onConfirm={handleCancellation}
        onClose={() => setSelectedBooking(null)}
      />

    </section>
  );
}