import { useState, useEffect } from "react";
import { Leaf, SearchX } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useHotel } from "../context/HotelContext";
import RoomCard from "../components/rooms/RoomCard";
import RoomFilters from "../components/rooms/RoomFilters";

const destinations = [
  "Ooty",
  "Kodaikanal",
  "Munnar",
  "Coorg"
];

const defaultFilters = {
  search: "",
  destination: "All",
  category: "All",
  price: "",
  sort: "recommended",
  favorites: false
};

export default function Rooms() {
  const { rooms, wishlist } = useHotel();

  const [searchParams] = useSearchParams();

  const selectedDestination = searchParams.get("destination");

  const validDestination = destinations.includes(selectedDestination)
    ? selectedDestination
    : "All";

  const [filters, setFilters] = useState({
    ...defaultFilters,
    destination: validDestination
  });

  useEffect(() => {
    setFilters((previous) => ({
      ...previous,
      destination: validDestination
    }));
  }, [validDestination]);

  const categories = [
    "All",
    ...new Set(rooms.map((room) => room.category))
  ];

  const filteredRooms = rooms
    .filter((room) => {
      const searchText = filters.search.trim().toLowerCase();

      const matchesSearch =
        room.name.toLowerCase().includes(searchText) ||
        room.destination.toLowerCase().includes(searchText) ||
        room.category.toLowerCase().includes(searchText);

      const matchesDestination =
        filters.destination === "All" ||
        room.destination === filters.destination;

      const matchesCategory =
        filters.category === "All" ||
        room.category === filters.category;

      const matchesPrice =
        filters.price === "" ||
        room.price <= Number(filters.price);

      const matchesFavorite =
        !filters.favorites || wishlist.includes(room.id);

      return (
        room.available &&
        matchesSearch &&
        matchesDestination &&
        matchesCategory &&
        matchesPrice &&
        matchesFavorite
      );
    })
    .sort((a, b) => {
      if (filters.sort === "price-low") {
        return a.price - b.price;
      }

      if (filters.sort === "price-high") {
        return b.price - a.price;
      }

      if (filters.sort === "rating") {
        return b.rating - a.rating;
      }

      return Number(b.featured) - Number(a.featured);
    });

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-40 lg:px-12">

      <div className="mx-auto max-w-[1400px]">

        <div className="mb-14 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={20} />

            <span className="text-xs font-semibold tracking-[4px]">
              REST. RELAX. RECONNECT.
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            A Stay Beyond Expectations
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-forest/65">
            Wake up to misty mountains, peaceful forests and
            thoughtfully designed spaces. Discover your perfect
            escape at Hillora.
          </p>

        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[260px_1fr]">

          <RoomFilters
            filters={filters}
            setFilters={setFilters}
            categories={categories}
          />

          <div>

            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

              <p className="text-sm font-medium text-forest">
                Showing {filteredRooms.length} of {rooms.length} rooms
              </p>

              <select
                aria-label="Sort rooms"
                value={filters.sort}
                onChange={(event) =>
                  setFilters((previous) => ({
                    ...previous,
                    sort: event.target.value
                  }))
                }
                className="rounded-lg border border-forest/15 bg-white px-4 py-3 text-sm text-forest"
              >
                <option value="recommended">
                  Recommended
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>

              </select>

            </div>

            {filteredRooms.length > 0 ? (

              <div className="grid gap-7 md:grid-cols-2 2xl:grid-cols-3">

                {filteredRooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                  />
                ))}

              </div>

            ) : (

              <div className="rounded-2xl border border-dashed border-forest/20 bg-white px-6 py-20 text-center">

                <SearchX
                  size={65}
                  className="mx-auto mb-5 text-leaf"
                />

                <h2 className="font-heading text-4xl text-forest">
                  No Rooms Found
                </h2>

                <p className="mt-3 text-sm text-forest/65">
                  Try another destination, room name or price range.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setFilters({ ...defaultFilters })
                  }
                  className="mt-6 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-white"
                >
                  Explore All Rooms
                </button>

              </div>

            )}

          </div>
        </div>
      </div>
    </section>
  );
}