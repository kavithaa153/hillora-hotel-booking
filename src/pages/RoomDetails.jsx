import { useState } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useSearchParams
} from "react-router-dom";
import {
  MapPin,
  Star,
  Users,
  BedDouble,
  Maximize,
  Mountain,
  Check,
  ArrowLeft,
  ArrowRight,
  Heart
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import RoomGallery from "../components/rooms/RoomGallery";
import { formatCurrency } from "../utils/formatCurrency";
import { getToday, calculateNights } from "../utils/dateUtils";
import { isRoomAvailable } from "../utils/bookingUtils";
import { searchSchema } from "../validation/bookingSchema";

function RoomDetailsContent({ room }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { bookings, wishlist, toggleWishlist } = useHotel();

  const [form, setForm] = useState({
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: searchParams.get("guests") || "1"
  });

  const [submitted, setSubmitted] = useState(false);

  const validation = searchSchema.safeParse({
    destination: room.destination,
    ...form
  });

  const errors = {};

  if (!validation.success) {
    validation.error.issues.forEach((issue) => {
      errors[issue.path[0]] = issue.message;
    });
  }

  if (Number(form.guests) > room.maxGuests) {
    errors.guests = `Maximum ${room.maxGuests} guests allowed`;
  }

  const nights = calculateNights(form.checkIn, form.checkOut);
  const total = nights * room.price;

  const validForm =
    validation.success && !errors.guests;

  const available =
    validForm &&
    isRoomAvailable(
      room,
      bookings,
      form.checkIn,
      form.checkOut
    );

  const isFavorite = wishlist.includes(room.id);

  const inputClass =
    "w-full rounded-lg border border-forest/20 bg-ivory px-4 py-3 text-sm outline-none focus:border-leaf";

  function updateField(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleBooking(event) {
    event.preventDefault();

    setSubmitted(true);

    if (!validForm || !available) {
      return;
    }

    const params = new URLSearchParams({
      destination: room.destination,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      guests: form.guests
    });

    navigate(`/booking/${room.id}?${params.toString()}`);
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <Link
          to="/rooms"
          className="mb-7 inline-flex items-center gap-2 text-sm text-leaf"
        >
          <ArrowLeft size={17} />
          Back to Rooms
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">

          <div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-leaf">
              {room.category}
            </p>

            <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
              {room.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-forest/70">

              <span className="flex items-center gap-2">
                <MapPin size={17} />
                {room.destination}
              </span>

              <span className="flex items-center gap-2">
                <Star size={17} fill="#b59a73" color="#b59a73" />
                {room.rating} Rating
              </span>

            </div>

          </div>

          <button
            type="button"
            onClick={() => toggleWishlist(room.id)}
            aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={isFavorite}
            className="flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-3 text-sm text-forest"
          >
            <Heart
              size={20}
              fill={isFavorite ? "#526b20" : "none"}
            />
            {isFavorite ? "Saved" : "Save Room"}
          </button>

        </div>

        <RoomGallery
          images={room.images}
          roomName={room.name}
        />

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1fr_380px]">

          <div>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-forest/10 bg-white p-6 md:grid-cols-4">

              {[
                { Icon: Users, label: `${room.maxGuests} Guests` },
                { Icon: BedDouble, label: room.beds },
                { Icon: Maximize, label: `${room.size} sq.ft` },
                { Icon: Mountain, label: room.view }
              ].map(({ Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-3 text-center text-sm text-forest"
                >
                  <Icon size={27} strokeWidth={1.5} />
                  {label}
                </div>
              ))}

            </div>

            <div className="mt-10">

              <h2 className="font-heading text-4xl font-semibold text-forest">
                About Your Stay
              </h2>

              <p className="mt-5 text-base leading-8 text-forest/70">
                {room.description}
              </p>

              <p className="mt-4 text-base leading-8 text-forest/70">
                Enjoy peaceful mornings, fresh mountain air
                and thoughtful comforts designed to make
                every moment of your stay memorable.
              </p>

            </div>

            <div className="mt-10 border-t border-forest/15 pt-8">

              <h2 className="font-heading text-4xl font-semibold text-forest">
                Room Amenities
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {room.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-lg bg-white px-5 py-4 text-sm text-forest"
                  >
                    <Check size={19} className="text-leaf" />
                    {amenity}
                  </div>
                ))}

              </div>

            </div>

            <div className="mt-10 rounded-2xl border border-forest/10 bg-white p-7">

              <h2 className="font-heading text-3xl font-semibold text-forest">
                House Rules
              </h2>

              <div className="mt-5 space-y-3 text-sm leading-7 text-forest/70">
                <p>Check-in: From 2:00 PM</p>
                <p>Check-out: Before 11:00 AM</p>
                <p>Smoking is not permitted inside rooms.</p>
                <p>Bookings can be cancelled before the check-in date.</p>
              </div>

            </div>

          </div>

          <aside className="rounded-2xl border border-forest/10 bg-white p-7 shadow-lg lg:sticky lg:top-8">

            <p className="text-xs uppercase tracking-[3px] text-leaf">
              Reserve Your Escape
            </p>

            <p className="mt-3 font-heading text-5xl font-semibold text-forest">
              {formatCurrency(room.price)}
              <span className="font-body text-sm font-normal text-forest/60">
                {" "}/ night
              </span>
            </p>

            <form
              onSubmit={handleBooking}
              noValidate
              className="mt-7 space-y-5"
            >

              <div>
                <label htmlFor="stayCheckIn" className="mb-2 block text-sm font-semibold">
                  Check-in
                </label>

                <input
                  id="stayCheckIn"
                  type="date"
                  min={getToday()}
                  value={form.checkIn}
                  onChange={(event) =>
                    updateField("checkIn", event.target.value)
                  }
                  className={inputClass}
                />

                {(submitted || form.checkIn) && errors.checkIn && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.checkIn}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="stayCheckOut" className="mb-2 block text-sm font-semibold">
                  Check-out
                </label>

                <input
                  id="stayCheckOut"
                  type="date"
                  min={form.checkIn || getToday()}
                  value={form.checkOut}
                  onChange={(event) =>
                    updateField("checkOut", event.target.value)
                  }
                  className={inputClass}
                />

                {(submitted || form.checkOut) && errors.checkOut && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.checkOut}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="stayGuests" className="mb-2 block text-sm font-semibold">
                  Guests
                </label>

                <select
                  id="stayGuests"
                  value={form.guests}
                  onChange={(event) =>
                    updateField("guests", event.target.value)
                  }
                  className={inputClass}
                >
                  {Array.from(
                    { length: room.maxGuests },
                    (_, index) => index + 1
                  ).map((guest) => (
                    <option key={guest} value={guest}>
                      {guest} {guest === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>

                {errors.guests && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.guests}
                  </p>
                )}
              </div>

              {validForm && nights > 0 && (
                <div className="space-y-4 rounded-xl bg-ivory p-5">

                  <div className="flex justify-between gap-3 text-sm">
                    <span>
                      {formatCurrency(room.price)} × {nights} nights
                    </span>
                    <span>{formatCurrency(total)}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-forest/15 pt-4 font-semibold">
                    <span>Total Price</span>
                    <span className="text-lg text-leaf">
                      {formatCurrency(total)}
                    </span>
                  </div>

                </div>
              )}

              {!room.available || (validForm && !available) ? (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                >
                  This room is unavailable for the selected stay.
                </p>
              ) : validForm && available ? (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  Room available for your selected dates.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={!room.available || (validForm && !available)}
                className="flex w-full items-center justify-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-5 py-4 font-semibold text-white transition hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-50"
              >
                Book Your Stay
                <ArrowRight size={19} />
              </button>

              <p className="text-center text-xs leading-6 text-forest/55">
                Sample booking only. No payment required.
              </p>

            </form>

          </aside>

        </div>
      </div>
    </section>
  );
}

export default function RoomDetails() {
  const { id } = useParams();
  const { rooms } = useHotel();

  const room = rooms.find((item) => item.id === id);

  if (!room) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory px-6 pt-36 text-center">

        <Mountain size={60} className="mb-5 text-leaf" />

        <h1 className="font-heading text-5xl text-forest">
          Room Not Found
        </h1>

        <p className="mt-4 text-sm text-forest/65">
          This room may have been removed or is no longer available.
        </p>

        <Link
          to="/rooms"
          className="mt-7 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-white"
        >
          Explore Rooms
        </Link>

      </section>
    );
  }

  return <RoomDetailsContent key={room.id} room={room} />;
}