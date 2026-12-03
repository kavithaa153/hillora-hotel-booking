import { Link } from "react-router-dom";
import {
  MapPin,
  Users,
  BedDouble,
  Maximize,
  Star,
  Heart,
  ArrowUpRight
} from "lucide-react";
import { useHotel } from "../../context/HotelContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function RoomCard({
  room,
  nights = 0,
  searchParams = ""
}) {
  const { wishlist, toggleWishlist } = useHotel();

  const isFavorite = wishlist.includes(room.id);

  return (
    <article className="group overflow-hidden rounded-t-[90px] rounded-b-2xl border border-forest/10 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl">

      <div className="relative h-64 overflow-hidden">

        <img
          src={room.images[0]}
          alt={room.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/hero/sunrise.png";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute bottom-4 left-4 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-forest">
          {room.category}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(room.id)}
          aria-label={
            isFavorite
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-pressed={isFavorite}
          className="absolute right-7 top-8 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest shadow-md"
        >
          <Heart
            size={20}
            fill={isFavorite ? "#526b20" : "none"}
          />
        </button>

      </div>

      <div className="p-6">

        <div className="mb-3 flex items-center justify-between">

          <div className="flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-leaf">
            <MapPin size={14} />
            {room.destination}
          </div>

          <div className="flex items-center gap-1 text-sm font-semibold text-forest">
            <Star
              size={15}
              fill="#b59a73"
              color="#b59a73"
            />
            {room.rating}
          </div>

        </div>

        <h3 className="font-heading text-3xl font-semibold text-forest">
          {room.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-forest/65">
          {room.description}
        </p>

        <div className="my-5 flex flex-wrap gap-4 border-y border-forest/10 py-4 text-xs text-forest/75">

          <span className="flex items-center gap-2">
            <Users size={16} />
            {room.maxGuests} Guests
          </span>

          <span className="flex items-center gap-2">
            <BedDouble size={16} />
            {room.beds}
          </span>

          <span className="flex items-center gap-2">
            <Maximize size={16} />
            {room.size} sq.ft
          </span>

        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="rounded-full bg-ivory px-3 py-1.5 text-xs text-forest"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="font-heading text-3xl font-bold text-forest">
              {formatCurrency(room.price)}
              <span className="font-body text-xs font-normal text-forest/60">
                {" "}/ night
              </span>
            </p>

            {nights > 0 && (
              <p className="mt-1 text-xs text-leaf">
                {formatCurrency(room.price * nights)}
                {" "}for {nights} {nights === 1 ? "night" : "nights"}
              </p>
            )}
          </div>

          <Link
            to={`/rooms/${room.id}${searchParams}`}
            className="inline-flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-leaf"
          >
            View Room
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>
    </article>
  );
}