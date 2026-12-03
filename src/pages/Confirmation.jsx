import { Link, useParams } from "react-router-dom";
import {
  Check,
  CalendarDays,
  Users,
  MapPin,
  Printer,
  ArrowRight,
  SearchX
} from "lucide-react";
import { motion } from "motion/react";
import { useHotel } from "../context/HotelContext";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from "../utils/dateUtils";
import { getBookingStatus } from "../utils/bookingUtils";
import BookingSteps from "../components/booking/BookingSteps";

export default function Confirmation() {
  const { id } = useParams();
  const { bookings } = useHotel();

  const booking = bookings.find(
    (item) => item.id === id
  );

  if (!booking) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory px-6 pt-36 text-center">

        <SearchX size={60} className="mb-5 text-leaf" />

        <h1 className="font-heading text-5xl">
          Booking Not Found
        </h1>

        <Link
          to="/bookings"
          className="mt-7 rounded-lg bg-forest px-7 py-3 text-white"
        >
          My Bookings
        </Link>

      </section>
    );
  }

  const status = getBookingStatus(booking);

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36">

      <div className="mx-auto max-w-3xl">

        <div className="print:hidden">
          <BookingSteps current={3} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >

          <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full text-white ${
            status === "cancelled"
              ? "bg-red-600"
              : "bg-forest"
          }`}>

            {status === "cancelled" ? (
              <span className="text-4xl">×</span>
            ) : (
              <Check size={42} strokeWidth={1.8} />
            )}

          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-leaf">
            Reservation {status}
          </p>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-6xl">

            {status === "cancelled"
              ? "Reservation Cancelled"
              : status === "completed"
              ? "Your Stay Is Complete"
              : "Your Escape Is Confirmed!"}

          </h1>

          <p className="mt-4 text-sm leading-7 text-forest/65">

            {status === "cancelled"
              ? "Your reservation has been cancelled."
              : status === "completed"
              ? "Thank you for choosing Hillora."
              : `Thank you, ${booking.guest.firstName}. We look forward to welcoming you to Hillora.`}

          </p>

        </motion.div>

        <div className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-lg">

          <div className="bg-forest p-7 text-center text-white">

            <p className="text-xs tracking-[4px] text-white/65">
              BOOKING REFERENCE
            </p>

            <h2 className="mt-3 font-heading text-4xl tracking-widest">
              {booking.bookingCode}
            </h2>

          </div>

          <div className="p-6 md:p-9">

            <div className="flex flex-col gap-6 border-b border-forest/10 pb-7 sm:flex-row">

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
                className="h-44 w-full rounded-xl object-cover sm:w-48"
              />

              <div className="flex flex-col justify-center">

                <h2 className="font-heading text-4xl font-semibold">
                  {booking.roomName}
                </h2>

                <p className="mt-3 flex items-center gap-2 text-sm text-forest/65">
                  <MapPin size={17} />
                  {booking.destination}
                </p>

                <p className="mt-3 flex items-center gap-2 text-sm text-forest/65">
                  <Users size={17} />
                  {booking.guests} Guests · {booking.nights} Nights
                </p>

                <span className={`mt-4 w-fit rounded-full px-4 py-1.5 text-xs font-semibold capitalize ${
                  status === "cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700"
                }`}>
                  {status}
                </span>

              </div>

            </div>

            <div className="grid gap-6 border-b border-forest/10 py-7 sm:grid-cols-2">

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-forest/60">
                  <CalendarDays size={17} />
                  Check-in
                </p>

                <p className="font-semibold">
                  {formatDate(booking.checkIn)}
                </p>

                <p className="mt-1 text-xs text-forest/60">
                  From 2:00 PM
                </p>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs text-forest/60">
                  <CalendarDays size={17} />
                  Check-out
                </p>

                <p className="font-semibold">
                  {formatDate(booking.checkOut)}
                </p>

                <p className="mt-1 text-xs text-forest/60">
                  Before 11:00 AM
                </p>
              </div>

            </div>

            <div className="border-b border-forest/10 py-7">

              <h3 className="mb-5 font-heading text-3xl font-semibold">
                Guest Details
              </h3>

              <div className="grid gap-5 text-sm sm:grid-cols-2">

                <div>
                  <p className="mb-1 text-xs text-forest/60">
                    Guest Name
                  </p>
                  <p className="font-medium">
                    {booking.guest.firstName}{" "}
                    {booking.guest.lastName}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs text-forest/60">
                    Email Address
                  </p>
                  <p className="break-all font-medium">
                    {booking.guest.email}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs text-forest/60">
                    Mobile Number
                  </p>
                  <p className="font-medium">
                    {booking.guest.mobile}
                  </p>
                </div>

              </div>

            </div>

            <div className="flex items-center justify-between gap-4 pt-7">

              <div>
                <p className="text-sm font-semibold">
                  Total Booking Amount
                </p>

                <p className="mt-2 text-xs text-forest/60">
                  No actual payment collected
                </p>
              </div>

              <p className="font-heading text-4xl font-bold text-leaf">
                {formatCurrency(booking.totalPrice)}
              </p>

            </div>

          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4 print:hidden">

          <Link
            to="/bookings"
            className="flex items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white"
          >
            My Bookings
            <ArrowRight size={18} />
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-3 rounded-tl-3xl rounded-br-3xl border border-forest px-7 py-4 text-sm font-semibold text-forest"
          >
            <Printer size={18} />
            Print Confirmation
          </button>

        </div>

        <Link
          to="/"
          className="mt-7 block text-center text-sm text-leaf underline underline-offset-4 print:hidden"
        >
          Return to Homepage
        </Link>

      </div>
    </section>
  );
}