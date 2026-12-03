import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  Leaf
} from "lucide-react";
import { searchSchema } from "../../validation/bookingSchema";
import { getToday, calculateNights } from "../../utils/dateUtils";
import { useHotel } from "../../context/HotelContext";

export default function SearchBar() {
  const navigate = useNavigate();

  const { settings } = useHotel();

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(searchSchema),
    mode: "onChange",
    defaultValues: {
      destination: settings?.preferredDestination || "",
      checkIn: "",
      checkOut: "",
      guests: 2
    }
  });

  const checkIn = watch("checkIn");
  const checkOut = watch("checkOut");

  const nights = calculateNights(checkIn, checkOut);

  const inputClass =
    "w-full rounded-lg border border-forest/20 bg-ivory/40 px-4 py-3 text-sm text-forest outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/10";

  function onSubmit(data) {
    const params = new URLSearchParams({
      destination: data.destination,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests: String(data.guests)
    });

    navigate(`/search?${params.toString()}`);
  }

  return (
    <section
      id="availability"
      className="relative bg-ivory px-5 py-16 lg:px-12"
    >
      <div className="mx-auto max-w-[1300px]">

        <div className="mb-10 text-center">

          <div className="mb-3 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={18} />

            <span className="text-xs font-semibold tracking-[4px]">
              YOUR PERFECT ESCAPE
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h2 className="font-heading text-4xl font-medium text-forest md:text-6xl">
            Find Your Mountain Retreat
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-forest/65">
            Discover peaceful destinations, beautiful rooms
            and unforgettable stays in the heart of nature.
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="rounded-2xl border border-forest/10 bg-white p-6 shadow-[0_15px_60px_rgba(53,72,43,0.08)] lg:p-8"
        >

          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-5">

            <div>

              <label
                htmlFor="destination"
                className="mb-3 flex items-center gap-2 text-sm font-semibold text-forest"
              >
                <MapPin size={18} />
                Destination
              </label>

              <select
                id="destination"
                {...register("destination")}
                aria-invalid={Boolean(errors.destination)}
                className={inputClass}
              >
                <option value="">
                  Select destination
                </option>

                <option value="Ooty">Ooty</option>

                <option value="Kodaikanal">
                  Kodaikanal
                </option>

                <option value="Munnar">Munnar</option>

                <option value="Coorg">Coorg</option>

              </select>

              {errors.destination && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.destination.message}
                </p>
              )}

            </div>

            <div>

              <label
                htmlFor="checkIn"
                className="mb-3 flex items-center gap-2 text-sm font-semibold text-forest"
              >
                <CalendarDays size={18} />
                Check-in
              </label>

              <input
                id="checkIn"
                type="date"
                min={getToday()}
                {...register("checkIn", {
                  onChange: () => trigger("checkOut")
                })}
                aria-invalid={Boolean(errors.checkIn)}
                className={inputClass}
              />

              {errors.checkIn && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.checkIn.message}
                </p>
              )}

            </div>

            <div>

              <label
                htmlFor="checkOut"
                className="mb-3 flex items-center gap-2 text-sm font-semibold text-forest"
              >
                <CalendarDays size={18} />
                Check-out
              </label>

              <input
                id="checkOut"
                type="date"
                min={checkIn || getToday()}
                {...register("checkOut")}
                aria-invalid={Boolean(errors.checkOut)}
                className={inputClass}
              />

              {errors.checkOut && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.checkOut.message}
                </p>
              )}

            </div>

            <div>

              <label
                htmlFor="guests"
                className="mb-3 flex items-center gap-2 text-sm font-semibold text-forest"
              >
                <Users size={18} />
                Guests
              </label>

              <select
                id="guests"
                {...register("guests")}
                aria-invalid={Boolean(errors.guests)}
                className={inputClass}
              >

                {[1, 2, 3, 4, 5, 6].map((guest) => (
                  <option key={guest} value={guest}>
                    {guest} {guest === 1 ? "Guest" : "Guests"}
                  </option>
                ))}

              </select>

              {errors.guests && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.guests.message}
                </p>
              )}

            </div>

            <div className="lg:pt-8">

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-4 py-3 text-sm font-semibold text-white transition hover:bg-leaf"
              >
                <Search size={18} />
                Search Rooms
              </button>

            </div>

          </div>

          {nights > 0 &&
            !errors.checkIn &&
            !errors.checkOut && (

              <div className="mt-5 flex items-center gap-2 border-t border-forest/10 pt-4 text-sm text-leaf">

                <CalendarDays size={16} />

                Your stay: {nights}{" "}
                {nights === 1 ? "night" : "nights"}

              </div>

            )}

        </form>

      </div>
    </section>
  );
}