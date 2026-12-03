import { useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CircleCheck,
  Search,
  SearchX,
  Download,
  Eye,
  X,
  UserRound,
  Mail,
  Phone,
  MapPin,
  BedDouble,
  IndianRupee
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/dateUtils";
import {
  getBookingStatus,
  canCancelBooking
} from "../utils/bookingUtils";
import ConfirmDialog from "../components/common/ConfirmDialog";

const statusStyles = {
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700"
};

const filters = [
  "all",
  "confirmed",
  "cancelled",
  "completed"
];

function escapeCSV(value) {
  let text = String(value ?? "");

  if (/^[\s]*[=+\-@\t\r\n]/.test(text)) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

function BookingDetails({ booking, onClose }) {
  const status = getBookingStatus(booking);

  const details = [
    {
      label: "Guest Name",
      value: `${booking.guest.firstName} ${booking.guest.lastName}`,
      Icon: UserRound
    },
    {
      label: "Email Address",
      value: booking.guest.email,
      Icon: Mail
    },
    {
      label: "Mobile Number",
      value: booking.guest.mobile,
      Icon: Phone
    },
    {
      label: "Address",
      value: [
        booking.guest.address,
        booking.guest.city,
        booking.guest.state,
        booking.guest.pinCode
      ].filter(Boolean).join(", "),
      Icon: MapPin
    },
    {
      label: "Room",
      value: booking.roomName,
      Icon: BedDouble
    },
    {
      label: "Destination",
      value: booking.destination,
      Icon: MapPin
    },
    {
      label: "Check-in",
      value: formatDate(booking.checkIn),
      Icon: CalendarDays
    },
    {
      label: "Check-out",
      value: formatDate(booking.checkOut),
      Icon: CalendarDays
    },
    {
      label: "Guests",
      value: booking.guests,
      Icon: UserRound
    },
    {
      label: "Duration",
      value: `${booking.nights} Nights`,
      Icon: CalendarDays
    },
    {
      label: "Price Per Night",
      value: formatCurrency(booking.pricePerNight),
      Icon: IndianRupee
    },
    {
      label: "Total Amount",
      value: formatCurrency(booking.totalPrice),
      Icon: IndianRupee
    }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-details-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4"
    >

      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-white p-6">

          <div>

            <h2
              id="booking-details-title"
              className="font-heading text-3xl font-semibold"
            >
              Booking Details
            </h2>

            <p className="mt-2 text-xs font-semibold text-leaf">
              {booking.bookingCode}
            </p>

          </div>

          <button
            type="button"
            aria-label="Close booking details"
            onClick={onClose}
            className="rounded-full bg-ivory p-3"
          >
            <X size={20} />
          </button>

        </div>

        <div className="p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <h3 className="font-heading text-2xl">
              Reservation Information
            </h3>

            <span
              className={`rounded-full px-4 py-2 text-xs font-semibold capitalize ${statusStyles[status]}`}
            >
              {status}
            </span>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {details.map(({ label, value, Icon }) => (
              <div
                key={label}
                className="flex items-start gap-3 rounded-xl bg-ivory p-4"
              >

                <Icon
                  size={19}
                  className="mt-1 shrink-0 text-leaf"
                />

                <div className="min-w-0">

                  <p className="text-xs text-forest/60">
                    {label}
                  </p>

                  <p className="mt-2 break-words text-sm font-semibold">
                    {value || "Not provided"}
                  </p>

                </div>

              </div>
            ))}

          </div>

          <div className="mt-6 rounded-xl border border-forest/10 p-5">

            <h3 className="text-sm font-semibold">
              Special Requests
            </h3>

            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-forest/65">
              {booking.guest.specialRequests ||
                "No special requests provided."}
            </p>

          </div>

          <div className="mt-6 flex justify-end">

            <button
              type="button"
              onClick={onClose}
              className="rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-sm font-semibold text-white"
            >
              Close Details
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default function ManageBookings() {
  const { bookings, cancelBooking } = useHotel();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [destination, setDestination] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancellingBooking, setCancellingBooking] = useState(null);

  const confirmed = bookings.filter(
    (booking) =>
      getBookingStatus(booking) === "confirmed"
  ).length;

  const cancelled = bookings.filter(
    (booking) =>
      getBookingStatus(booking) === "cancelled"
  ).length;

  const completed = bookings.filter(
    (booking) =>
      getBookingStatus(booking) === "completed"
  ).length;

  const totalBookingValue = bookings
    .filter(
      (booking) =>
        getBookingStatus(booking) !== "cancelled"
    )
    .reduce(
      (total, booking) =>
        total + Number(booking.totalPrice),
      0
    );

  const stats = [
    {
      label: "Total Bookings",
      value: bookings.length,
      Icon: CalendarDays,
      style: "bg-blue-50 text-blue-700"
    },
    {
      label: "Confirmed",
      value: confirmed,
      Icon: CalendarCheck,
      style: "bg-green-50 text-green-700"
    },
    {
      label: "Cancelled",
      value: cancelled,
      Icon: CalendarX,
      style: "bg-red-50 text-red-700"
    },
    {
      label: "Completed",
      value: completed,
      Icon: CircleCheck,
      style: "bg-amber-50 text-amber-700"
    }
  ];

  const destinations = [
    "All",
    ...new Set(
      bookings.map((booking) => booking.destination)
    )
  ];

  const filteredBookings = bookings
    .filter((booking) => {
      const text = search.trim().toLowerCase();

      const searchableText = [
        booking.bookingCode,
        booking.roomName,
        booking.destination,
        booking.guest.firstName,
        booking.guest.lastName,
        booking.guest.email,
        booking.guest.mobile
      ].join(" ").toLowerCase();

      const matchesSearch =
        searchableText.includes(text);

      const matchesStatus =
        statusFilter === "all" ||
        getBookingStatus(booking) === statusFilter;

      const matchesDestination =
        destination === "All" ||
        booking.destination === destination;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDestination
      );
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    );

  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
    setDestination("All");
  }

  function handleCancellation() {
    if (!cancellingBooking) return;

    const result = cancelBooking(
      cancellingBooking.id
    );

    if (result.success) {
      toast.success(
        "Booking cancelled successfully!"
      );
    } else {
      toast.error(
        result.message || "Unable to cancel booking."
      );
    }

    setCancellingBooking(null);
  }

  function exportBookings() {
    if (filteredBookings.length === 0) {
      toast.error("No bookings available to export.");
      return;
    }

    const headers = [
      "Booking ID",
      "Guest Name",
      "Room",
      "Destination",
      "Check-in",
      "Check-out",
      "Guests",
      "Nights",
      "Total Amount",
      "Status"
    ];

    const rows = filteredBookings.map((booking) => [
      booking.bookingCode,
      `${booking.guest.firstName} ${booking.guest.lastName}`,
      booking.roomName,
      booking.destination,
      booking.checkIn,
      booking.checkOut,
      booking.guests,
      booking.nights,
      booking.totalPrice,
      getBookingStatus(booking)
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map(escapeCSV).join(",")
      )
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "hillora-bookings.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);

    toast.success("Booking CSV export started.");
  }

  return (
    <div className="mx-auto max-w-[1600px]">

      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

        <div>

          <p className="mb-3 text-xs tracking-[3px] text-leaf">
            RESERVATION MANAGEMENT
          </p>

          <h2 className="font-heading text-4xl font-semibold md:text-5xl">
            Manage Bookings
          </h2>

          <p className="mt-3 text-sm text-forest/60">
            Monitor and manage all customer reservations.
          </p>

        </div>

        <button
          type="button"
          onClick={exportBookings}
          disabled={filteredBookings.length === 0}
          className="flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white hover:bg-leaf disabled:opacity-40"
        >

          <Download size={19} />

          Export CSV

        </button>

      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map(({ label, value, Icon, style }) => (
          <article
            key={label}
            className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm"
          >

            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${style}`}
            >
              <Icon size={24} />
            </div>

            <p className="text-sm text-forest/60">
              {label}
            </p>

            <p className="mt-3 font-heading text-4xl font-bold">
              {value}
            </p>

          </article>
        ))}

      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-forest p-7 text-white">

        <div>

          <p className="text-sm text-white/65">
            Total Booking Value
          </p>

          <p className="mt-2 font-heading text-5xl">
            {formatCurrency(totalBookingValue)}
          </p>

          <p className="mt-3 text-xs text-white/60">
            Excludes cancelled reservations.
            No actual payments collected.
          </p>

        </div>

        <IndianRupee
          size={65}
          strokeWidth={1}
          className="text-white/40"
        />

      </div>

      <div className="my-8 rounded-2xl border border-forest/10 bg-white p-5">

        <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">

          <div className="relative">

            <Search
              size={19}
              className="absolute left-4 top-3.5 text-leaf"
            />

            <input
              type="search"
              aria-label="Search bookings"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search booking ID, guest or room..."
              className="w-full rounded-lg border border-forest/15 bg-ivory py-3 pl-11 pr-4 text-sm outline-none focus:border-leaf"
            />

          </div>

          <select
            aria-label="Filter by destination"
            value={destination}
            onChange={(event) =>
              setDestination(event.target.value)
            }
            className="rounded-lg border border-forest/15 bg-ivory px-4 py-3 text-sm"
          >

            {destinations.map((item) => (
              <option key={item} value={item}>
                {item === "All"
                  ? "All Destinations"
                  : item}
              </option>
            ))}

          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg border border-forest/15 px-6 py-3 text-sm font-semibold"
          >
            Reset Filters
          </button>

        </div>

        <div className="mt-5 flex flex-wrap gap-3">

          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={statusFilter === filter}
              onClick={() => setStatusFilter(filter)}
              className={`rounded-full px-5 py-3 text-xs font-semibold capitalize transition ${
                statusFilter === filter
                  ? "bg-forest text-white"
                  : "bg-ivory text-forest hover:bg-forest/10"
              }`}
            >
              {filter}
            </button>
          ))}

        </div>

      </div>

      <div className="rounded-2xl border border-forest/10 bg-white p-5 shadow-sm md:p-7">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <h3 className="font-heading text-3xl font-semibold">
            Customer Reservations
          </h3>

          <p className="text-xs text-forest/60">
            Showing {filteredBookings.length} of{" "}
            {bookings.length} bookings
          </p>

        </div>

        {filteredBookings.length > 0 ? (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px] text-left text-sm">

              <thead className="bg-ivory text-xs text-forest/65">

                <tr>

                  {[
                    "Booking ID",
                    "Guest",
                    "Room",
                    "Stay Dates",
                    "Guests",
                    "Amount",
                    "Status",
                    "Actions"
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-4 font-semibold"
                    >
                      {heading}
                    </th>
                  ))}

                </tr>

              </thead>

              <tbody className="divide-y divide-forest/10">

                {filteredBookings.map((booking) => {
                  const status =
                    getBookingStatus(booking);

                  return (
                    <tr
                      key={booking.id}
                      className="hover:bg-ivory/40"
                    >

                      <td className="px-4 py-5 font-semibold text-leaf">

                        {booking.bookingCode}

                      </td>

                      <td className="px-4 py-5">

                        <p className="font-semibold">

                          {booking.guest.firstName}{" "}
                          {booking.guest.lastName}

                        </p>

                        <p className="mt-2 text-xs text-forest/55">

                          {booking.guest.email}

                        </p>

                      </td>

                      <td className="px-4 py-5">

                        <p className="font-medium">
                          {booking.roomName}
                        </p>

                        <p className="mt-2 text-xs text-forest/55">
                          {booking.destination}
                        </p>

                      </td>

                      <td className="px-4 py-5 text-xs">

                        <p>
                          {formatDate(booking.checkIn)}
                        </p>

                        <p className="mt-2 text-forest/55">
                          to {formatDate(booking.checkOut)}
                        </p>

                      </td>

                      <td className="px-4 py-5">

                        {booking.guests}

                      </td>

                      <td className="px-4 py-5 font-semibold">

                        {formatCurrency(booking.totalPrice)}

                      </td>

                      <td className="px-4 py-5">

                        <span
                          className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${statusStyles[status]}`}
                        >
                          {status}
                        </span>

                      </td>

                      <td className="px-4 py-5">

                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            aria-label={`View booking ${booking.bookingCode}`}
                            title="View Booking"
                            onClick={() =>
                              setSelectedBooking(booking)
                            }
                            className="rounded-lg bg-ivory p-3 text-leaf hover:bg-forest hover:text-white"
                          >
                            <Eye size={18} />
                          </button>

                          {canCancelBooking(booking) && (
                            <button
                              type="button"
                              aria-label={`Cancel booking ${booking.bookingCode}`}
                              title="Cancel Booking"
                              onClick={() =>
                                setCancellingBooking(booking)
                              }
                              className="rounded-lg bg-red-50 p-3 text-red-600 hover:bg-red-100"
                            >
                              <CalendarX size={18} />
                            </button>
                          )}

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

        ) : (

          <div className="rounded-xl border border-dashed border-forest/20 bg-ivory px-6 py-16 text-center">

            <SearchX
              size={60}
              strokeWidth={1.4}
              className="mx-auto mb-5 text-leaf"
            />

            <h3 className="font-heading text-4xl">
              No Bookings Found
            </h3>

            <p className="mt-3 text-sm text-forest/65">
              {bookings.length === 0
                ? "Customer reservations will appear here."
                : "Try another search or filter."}
            </p>

            {bookings.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-forest px-7 py-3 text-sm text-white"
              >
                Reset Filters
              </button>
            )}

          </div>

        )}

      </div>

      {selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
        />
      )}

      <ConfirmDialog
        open={Boolean(cancellingBooking)}
        title="Cancel Reservation?"
        message={`Are you sure you want to cancel booking ${cancellingBooking?.bookingCode || ""}? The room will become available for the reserved dates, subject to other availability restrictions.`}
        confirmText="Cancel Booking"
        cancelText="Keep Booking"
        onConfirm={handleCancellation}
        onClose={() => setCancellingBooking(null)}
      />

    </div>
  );
}