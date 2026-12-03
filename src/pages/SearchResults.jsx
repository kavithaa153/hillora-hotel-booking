import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  MapPin,
  CalendarDays,
  Users,
  SlidersHorizontal,
  SearchX,
  ArrowLeft
} from "lucide-react";
import { useHotel } from "../context/HotelContext";
import { searchSchema } from "../validation/bookingSchema";
import { filterAvailableRooms } from "../utils/bookingUtils";
import {
  calculateNights,
  formatDate
} from "../utils/dateUtils";
import RoomCard from "../components/rooms/RoomCard";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const { rooms, bookings } = useHotel();

  const [sort, setSort] = useState("recommended");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const search = {
    destination: searchParams.get("destination") || "",
    checkIn: searchParams.get("checkIn") || "",
    checkOut: searchParams.get("checkOut") || "",
    guests: searchParams.get("guests") || ""
  };

  const validation = searchSchema.safeParse(search);

  if (!validation.success) {
    return (
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-ivory px-6 pt-36 text-center">

        <SearchX size={65} className="mb-5 text-leaf" />

        <h1 className="font-heading text-5xl text-forest">
          Invalid Search
        </h1>

        <div className="my-5 space-y-2 text-sm text-red-600">
          {validation.error.issues.map((issue, index) => (
            <p key={index}>{issue.message}</p>
          ))}
        </div>

        <Link
          to="/"
          className="rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-white"
        >
          Search Again
        </Link>

      </section>
    );
  }

  const validSearch = validation.data;

  const nights = calculateNights(
    validSearch.checkIn,
    validSearch.checkOut
  );

  const availableRooms = filterAvailableRooms(
    rooms,
    bookings,
    validSearch
  );

  const categories = [
    "All",
    ...new Set(availableRooms.map((room) => room.category))
  ];

  const filteredRooms = availableRooms
    .filter((room) => {
      const matchesCategory =
        category === "All" || room.category === category;

      const matchesPrice =
        maxPrice === "" || room.price <= Number(maxPrice);

      return matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

      return Number(b.featured) - Number(a.featured);
    });

  function resetFilters() {
    setCategory("All");
    setMaxPrice("");
    setSort("recommended");
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-20 pt-36 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-leaf"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-10 text-center">

          <p className="mb-3 text-xs font-semibold tracking-[4px] text-leaf">
            DISCOVER YOUR PERFECT STAY
          </p>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            Your Escape Awaits
          </h1>

          <p className="mt-3 text-sm text-forest/65">
            Handpicked mountain stays for unforgettable memories.
          </p>

        </div>

        <div className="mb-10 grid gap-5 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">

          <div className="flex items-center gap-3">
            <MapPin size={24} className="text-leaf" />

            <div>
              <p className="text-xs text-forest/60">
                Destination
              </p>
              <p className="font-semibold text-forest">
                {validSearch.destination}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays size={24} className="text-leaf" />

            <div>
              <p className="text-xs text-forest/60">
                Check-in
              </p>
              <p className="font-semibold text-forest">
                {formatDate(validSearch.checkIn)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays size={24} className="text-leaf" />

            <div>
              <p className="text-xs text-forest/60">
                Check-out
              </p>
              <p className="font-semibold text-forest">
                {formatDate(validSearch.checkOut)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Users size={24} className="text-leaf" />

            <div>
              <p className="text-xs text-forest/60">
                Stay Details
              </p>
              <p className="font-semibold text-forest">
                {validSearch.guests} Guests · {nights} Nights
              </p>
            </div>
          </div>

        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">

          <aside className="rounded-2xl border border-forest/10 bg-white p-6">

            <h2 className="mb-6 flex items-center gap-2 font-heading text-2xl font-semibold text-forest">
              <SlidersHorizontal size={20} />
              Filters
            </h2>

            <label
              htmlFor="category"
              className="mb-3 block text-sm font-semibold text-forest"
            >
              Room Category
            </label>

            <select
              id="category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
              className="mb-6 w-full rounded-lg border border-forest/20 bg-ivory p-3 text-sm"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <label
              htmlFor="maxPrice"
              className="mb-3 block text-sm font-semibold text-forest"
            >
              Maximum Price / Night
            </label>

            <select
              id="maxPrice"
              value={maxPrice}
              onChange={(event) =>
                setMaxPrice(event.target.value)
              }
              className="w-full rounded-lg border border-forest/20 bg-ivory p-3 text-sm"
            >
              <option value="">Any Price</option>
              <option value="5000">Under ₹5,000</option>
              <option value="7000">Under ₹7,000</option>
              <option value="10000">Under ₹10,000</option>
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 w-full rounded-lg border border-forest py-3 text-sm text-forest transition hover:bg-forest hover:text-white"
            >
              Reset Filters
            </button>

          </aside>

          <div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <p className="font-medium text-forest">
                {filteredRooms.length}{" "}
                {filteredRooms.length === 1 ? "room" : "rooms"} available
              </p>

              <select
                aria-label="Sort rooms"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-lg border border-forest/15 bg-white px-4 py-3 text-sm text-forest"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

            </div>

            {filteredRooms.length > 0 ? (

              <div className="grid gap-7 md:grid-cols-2">

                {filteredRooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    nights={nights}
                    searchParams={`?${searchParams.toString()}`}
                  />
                ))}

              </div>

            ) : (

              <div className="rounded-2xl border border-dashed border-forest/20 bg-white px-6 py-20 text-center">

                <SearchX
                  size={60}
                  className="mx-auto mb-5 text-leaf"
                />

                <h2 className="font-heading text-4xl text-forest">
                  No Rooms Found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-forest/60">
                  No rooms match your selected dates, guest count
                  or filters. Try changing your preferences.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-lg border border-forest px-5 py-3 text-sm text-forest"
                  >
                    Clear Filters
                  </button>

                  <Link
                    to="/"
                    className="rounded-lg bg-forest px-5 py-3 text-sm text-white"
                  >
                    Change Search
                  </Link>

                </div>

              </div>

            )}

          </div>

        </div>
      </div>
    </section>
  );
}