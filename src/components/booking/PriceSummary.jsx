import {
  CalendarDays,
  Users,
  MapPin,
  Moon,
  ShieldCheck
} from "lucide-react";
import {
  calculateNights,
  formatDate
} from "../../utils/dateUtils";
import { formatCurrency } from "../../utils/formatCurrency";

export default function PriceSummary({ room, stay }) {
  const nights = calculateNights(
    stay.checkIn,
    stay.checkOut
  );

  const totalPrice = room.price * nights;

  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm lg:sticky lg:top-8">

      <div className="relative h-56 overflow-hidden">

        <img
          src={room.images[0]}
          alt={room.name}
          onError={(event) => {
            if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
              event.currentTarget.src =
                "/images/hero/sunrise.png";
            }
          }}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute bottom-5 left-5 text-white">

          <p className="text-xs uppercase tracking-[3px]">
            {room.category}
          </p>

          <h2 className="mt-2 font-heading text-3xl font-semibold">
            {room.name}
          </h2>

        </div>

      </div>

      <div className="p-6">

        <div className="mb-6 flex items-center gap-2 text-sm text-leaf">

          <MapPin size={17} />

          {room.destination}

        </div>

        <h3 className="font-heading text-3xl font-semibold text-forest">
          Booking Summary
        </h3>

        <div className="my-6 space-y-5 border-y border-forest/10 py-6">

          <div className="flex items-center justify-between gap-3">

            <span className="flex items-center gap-2 text-sm text-forest/65">

              <CalendarDays size={17} className="text-leaf" />

              Check-in

            </span>

            <span className="text-sm font-semibold">

              {formatDate(stay.checkIn)}

            </span>

          </div>

          <div className="flex items-center justify-between gap-3">

            <span className="flex items-center gap-2 text-sm text-forest/65">

              <CalendarDays size={17} className="text-leaf" />

              Check-out

            </span>

            <span className="text-sm font-semibold">

              {formatDate(stay.checkOut)}

            </span>

          </div>

          <div className="flex items-center justify-between gap-3">

            <span className="flex items-center gap-2 text-sm text-forest/65">

              <Users size={17} className="text-leaf" />

              Guests

            </span>

            <span className="text-sm font-semibold">

              {stay.guests} {stay.guests === 1 ? "Guest" : "Guests"}

            </span>

          </div>

          <div className="flex items-center justify-between gap-3">

            <span className="flex items-center gap-2 text-sm text-forest/65">

              <Moon size={17} className="text-leaf" />

              Duration

            </span>

            <span className="text-sm font-semibold">

              {nights} {nights === 1 ? "Night" : "Nights"}

            </span>

          </div>

        </div>

        <h3 className="font-heading text-2xl font-semibold">
          Price Details
        </h3>

        <div className="mt-5 space-y-4">

          <div className="flex justify-between gap-3 text-sm">

            <span className="text-forest/65">

              {formatCurrency(room.price)} × {nights}{" "}
              {nights === 1 ? "night" : "nights"}

            </span>

            <span className="font-semibold">

              {formatCurrency(totalPrice)}

            </span>

          </div>

          <div className="flex justify-between text-sm">

            <span className="text-forest/65">
              Additional Charges
            </span>

            <span className="font-semibold">

              {formatCurrency(0)}

            </span>

          </div>

        </div>

        <div className="mt-6 flex items-center justify-between gap-3 rounded-xl bg-forest p-5 text-white">

          <div>

            <p className="text-xs text-white/70">
              Total Amount
            </p>

            <p className="mt-2 font-heading text-3xl font-semibold">

              {formatCurrency(totalPrice)}

            </p>

          </div>

          <span className="text-xs text-white/70">
            INR
          </span>

        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-ivory p-4">

          <ShieldCheck
            size={22}
            className="shrink-0 text-leaf"
          />

          <p className="text-xs leading-6 text-forest/65">

            This is a demo reservation. No actual payment
            will be collected.

          </p>

        </div>

      </div>

    </aside>
  );
}