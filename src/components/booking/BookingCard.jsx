import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Users,
  ArrowUpRight,
  XCircle
} from "lucide-react";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/dateUtils";
import {
  getBookingStatus,
  canCancelBooking
} from "../../utils/bookingUtils";

const statusStyles = {
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700"
};

export default function BookingCard({
  booking,
  onCancel
}) {
  const status = getBookingStatus(booking);

  return (
    <article className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm transition hover:shadow-lg">

      <div className="grid md:grid-cols-[280px_1fr]">

        <div className="relative min-h-56 overflow-hidden">

          <img
            src={booking.roomImage}
            alt={booking.roomName}
            onError={(event) => {
              if (
                !event.currentTarget.src.endsWith(
                  "/images/hero/sunrise.png"
                )
              ) {
                event.currentTarget.src =
                  "/images/hero/sunrise.png";
              }
            }}
            className="h-full min-h-56 w-full object-cover"
          />

          <span
            className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-semibold capitalize ${statusStyles[status]}`}
          >
            {status}
          </span>

        </div>

        <div className="p-6 md:p-8">

          <div className="flex flex-wrap items-start justify-between gap-4">

            <div>

              <p className="text-xs font-semibold tracking-[2px] text-leaf">
                {booking.bookingCode}
              </p>

              <h2 className="mt-2 font-heading text-4xl font-semibold text-forest">
                {booking.roomName}
              </h2>

              <p className="mt-2 flex items-center gap-2 text-sm text-forest/65">
                <MapPin size={16} />
                {booking.destination}
              </p>

            </div>

            <div>

              <p className="text-xs text-forest/60">
                Total Amount
              </p>

              <p className="mt-1 font-heading text-3xl font-bold text-leaf">
                {formatCurrency(booking.totalPrice)}
              </p>

            </div>

          </div>

          <div className="my-6 grid gap-5 border-y border-forest/10 py-5 sm:grid-cols-3">

            <div className="flex items-center gap-3">

              <CalendarDays
                size={21}
                className="shrink-0 text-leaf"
              />

              <div>
                <p className="text-xs text-forest/60">
                  Check-in
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {formatDate(booking.checkIn)}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <CalendarDays
                size={21}
                className="shrink-0 text-leaf"
              />

              <div>
                <p className="text-xs text-forest/60">
                  Check-out
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {formatDate(booking.checkOut)}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <Users
                size={21}
                className="shrink-0 text-leaf"
              />

              <div>
                <p className="text-xs text-forest/60">
                  Stay Details
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {booking.guests} Guests
                </p>

                <p className="text-xs text-forest/60">
                  {booking.nights} Nights
                </p>
              </div>

            </div>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">

            <p className="text-xs text-forest/60">
              Guest: {booking.guest.firstName}{" "}
              {booking.guest.lastName}
            </p>

            <div className="flex flex-wrap gap-3">

              <Link
                to={`/confirmation/${booking.id}`}
                className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-5 py-3 text-sm font-medium text-white hover:bg-leaf"
              >
                View Details
                <ArrowUpRight size={17} />
              </Link>

              {canCancelBooking(booking) && (
                <button
                  type="button"
                  onClick={() => onCancel(booking)}
                  className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl border border-red-200 px-5 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <XCircle size={17} />
                  Cancel Booking
                </button>
              )}

            </div>

          </div>

          {status === "cancelled" && (
            <p className="mt-5 rounded-lg bg-red-50 p-3 text-xs leading-6 text-red-600">
              This reservation has been cancelled.
            </p>
          )}

          {status === "confirmed" &&
            !canCancelBooking(booking) && (
              <p className="mt-5 rounded-lg bg-ivory p-3 text-xs leading-6 text-forest/70">
                Cancellation is not available on or after
                the check-in date.
              </p>
            )}

        </div>

      </div>
    </article>
  );
}