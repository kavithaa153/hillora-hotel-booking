import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";

export default function RoomFilters({
  filters,
  setFilters,
  categories
}) {
  const inputClass =
    "w-full rounded-lg border border-forest/15 bg-ivory px-4 py-3 text-sm text-forest outline-none focus:border-leaf";

  function updateFilter(name, value) {
    setFilters((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function resetFilters() {
    setFilters({
      search: "",
      destination: "All",
      category: "All",
      price: "",
      sort: "recommended",
      favorites: false
    });
  }

  return (
    <aside className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">

      <h2 className="mb-6 flex items-center gap-3 font-heading text-3xl font-semibold text-forest">
        <SlidersHorizontal size={22} />
        Filter Rooms
      </h2>

      <div className="space-y-6">

        <div>
          <label htmlFor="roomSearch" className="mb-2 block text-sm font-semibold">
            Search Rooms
          </label>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-3.5 text-leaf"
            />

            <input
              id="roomSearch"
              type="search"
              value={filters.search}
              onChange={(event) =>
                updateFilter("search", event.target.value)
              }
              placeholder="Search room name"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="roomDestination" className="mb-2 block text-sm font-semibold">
            Destination
          </label>

          <select
            id="roomDestination"
            value={filters.destination}
            onChange={(event) =>
              updateFilter("destination", event.target.value)
            }
            className={inputClass}
          >
            {["All", "Ooty", "Kodaikanal", "Munnar", "Coorg"].map(
              (destination) => (
                <option key={destination} value={destination}>
                  {destination}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="roomCategory" className="mb-2 block text-sm font-semibold">
            Room Category
          </label>

          <select
            id="roomCategory"
            value={filters.category}
            onChange={(event) =>
              updateFilter("category", event.target.value)
            }
            className={inputClass}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="roomPrice" className="mb-2 block text-sm font-semibold">
            Maximum Price
          </label>

          <select
            id="roomPrice"
            value={filters.price}
            onChange={(event) =>
              updateFilter("price", event.target.value)
            }
            className={inputClass}
          >
            <option value="">Any Price</option>
            <option value="5000">₹5,000 or less</option>
            <option value="7000">₹7,000 or less</option>
            <option value="10000">₹10,000 or less</option>
          </select>
        </div>

        <label className="flex cursor-pointer items-center gap-3 text-sm">
          <input
            type="checkbox"
            checked={filters.favorites}
            onChange={(event) =>
              updateFilter("favorites", event.target.checked)
            }
            className="h-4 w-4 accent-forest"
          />
          Show Wishlist Only
        </label>

        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-forest px-4 py-3 text-sm text-forest transition hover:bg-forest hover:text-white"
        >
          <RotateCcw size={16} />
          Reset Filters
        </button>

      </div>
    </aside>
  );
}