import { useRef, useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate
} from "react-router-dom";
import {
  ArrowLeft,
  CalendarX,
  Leaf
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";
import { searchSchema } from "../validation/bookingSchema";
import { isRoomAvailable } from "../utils/bookingUtils";
import BookingSteps from "../components/booking/BookingSteps";
import GuestForm from "../components/booking/GuestForm";
import PriceSummary from "../components/booking/PriceSummary";

export default function Booking() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    rooms,
    bookings,
    profile,
    createBooking
  } = useHotel();

  const [bookingError, setBookingError] = useState("");
  const submitting = useRef(false);

  const room = rooms.find((item) => item.id === id);

  const validation = searchSchema.safeParse({
    destination: room?.destination || "",
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: searchParams.get("guests") || ""
  });

  const stay = validation.success
    ? validation.data
    : null;

  const available =
    room &&
    stay &&
    stay.guests <= room.maxGuests &&
    isRoomAvailable(
      room,
      bookings,
      stay.checkIn,
      stay.checkOut
    );

  if (!room || !stay || !available) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory px-6 pt-36 text-center">

        <CalendarX
          size={65}
          className="mb-5 text-leaf"
        />

        <h1 className="font-heading text-5xl text-forest">
          Reservation Unavailable
        </h1>

        <p className="mt-4 max-w-md text-sm leading-7 text-forest/65">
          The selected room, dates or guest count
          are unavailable or invalid. Please select
          your stay again.
        </p>

        <Link
          to={room ? `/rooms/${room.id}` : "/rooms"}
          className="mt-7 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-white"
        >
          Choose Your Stay
        </Link>

      </section>
    );
  }

  async function handleBooking(guest) {
    if (submitting.current) return;

    submitting.current = true;
    setBookingError("");

    try {
      const result = await createBooking({
        roomId: room.id,
        checkIn: stay.checkIn,
        checkOut: stay.checkOut,
        guests: stay.guests,
        guest
      });

      if (!result.success) {
        setBookingError(result.message);
        toast.error(result.message);
        return;
      }

      toast.success("Your reservation is confirmed!");

      navigate(
        `/confirmation/${result.booking.id}`,
        { replace: true }
      );
    } catch {
      const message =
        "Unable to complete your booking. Please try again.";

      setBookingError(message);
      toast.error(message);
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36 lg:px-12">

      <div className="mx-auto max-w-[1250px]">

        <Link
          to={`/rooms/${room.id}?${searchParams.toString()}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-leaf"
        >
          <ArrowLeft size={17} />
          Back to Room Details
        </Link>

        <div className="mb-10 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={18} />

            <span className="text-xs font-semibold tracking-[3px]">
              YOUR JOURNEY BEGINS HERE
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            Complete Your Reservation
          </h1>

          <p className="mt-4 text-sm text-forest/65">
            You are one step closer to your perfect escape.
          </p>

        </div>

        <BookingSteps current={2} />

        {bookingError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {bookingError}
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_380px]">

          <GuestForm
            profile={profile}
            onSubmit={handleBooking}
          />

          <PriceSummary
            room={room}
            stay={stay}
          />

        </div>

      </div>
    </section>
  );
}