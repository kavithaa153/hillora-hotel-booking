import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Mountain,
  Clock,
  Timer,
  ArrowUpRight,
  ArrowRight,
  Search,
  SearchX
} from "lucide-react";
import { experiences } from "../data/experiences";
import { destinations } from "../data/destinations";

function ExploreImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
          event.currentTarget.src =
            "/images/hero/sunrise.png";
        }
      }}
      className={className}
    />
  );
}

export default function Explore() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Adventure",
    "Relaxation",
    "Nature",
    "Wellness"
  ];

  const filteredExperiences = experiences.filter(
    (experience) => {
      const searchText = search.trim().toLowerCase();

      const matchesCategory =
        category === "All" ||
        experience.category === category;

      const matchesSearch =
        experience.name.toLowerCase().includes(searchText) ||
        experience.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    }
  );

  return (
    <section className="min-h-screen bg-ivory pb-24 pt-36">

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={19} />

            <span className="text-xs tracking-[3px]">
              ADVENTURES INSPIRED BY NATURE
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            Discover Beyond the Hills
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-forest/65">
            From peaceful forest walks to unforgettable
            mountain adventures, discover experiences
            that stay with you forever.
          </p>

        </div>

        <div className="relative h-[420px] overflow-hidden rounded-t-[120px] rounded-b-2xl md:h-[520px]">

          <ExploreImage
            src="/images/experiences/trekking.jpg"
            alt="Mountain adventure"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          <div className="absolute bottom-0 left-0 p-8 text-white md:p-14">

            <p className="text-xs tracking-[4px]">
              EVERY JOURNEY TELLS A STORY
            </p>

            <h2 className="mt-4 font-heading text-4xl md:text-6xl">
              Find Your Next Adventure
            </h2>

          </div>

        </div>

        <div className="my-16">

          <h2 className="text-center font-heading text-5xl text-forest">
            Extraordinary Experiences
          </h2>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl bg-white p-5 lg:flex-row">

            <div className="flex flex-wrap justify-center gap-2">

              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                    category === item
                      ? "bg-forest text-white"
                      : "bg-ivory text-forest hover:bg-forest/10"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

            <div className="relative w-full lg:max-w-xs">

              <Search
                size={18}
                className="absolute left-4 top-3.5 text-leaf"
              />

              <input
                type="search"
                aria-label="Search experiences"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search experiences..."
                className="w-full rounded-lg border border-forest/15 bg-ivory px-4 py-3 pl-11 text-sm outline-none focus:border-leaf"
              />

            </div>

          </div>

        </div>

        {filteredExperiences.length > 0 ? (

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

            {filteredExperiences.map((experience) => (
              <article
                key={experience.id}
                className="group overflow-hidden rounded-t-[90px] rounded-b-2xl border border-forest/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="relative h-72 overflow-hidden">

                  <ExploreImage
                    src={experience.image}
                    alt={experience.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute bottom-4 left-4 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-forest">
                    {experience.category}
                  </span>

                </div>

                <div className="p-7">

                  <h3 className="font-heading text-3xl font-semibold text-forest">
                    {experience.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-forest/65">
                    {experience.description}
                  </p>

                  <div className="mt-6 space-y-4 border-t border-forest/10 pt-5">

                    <p className="flex items-center gap-3 text-sm">
                      <Timer size={18} className="text-leaf" />
                      {experience.duration}
                    </p>

                    <p className="flex items-center gap-3 text-sm">
                      <Clock size={18} className="text-leaf" />
                      {experience.timing}
                    </p>

                    <p className="flex items-center gap-3 text-sm">
                      <Mountain size={18} className="text-leaf" />
                      {experience.difficulty}
                    </p>

                  </div>

                </div>

              </article>
            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-dashed border-forest/20 bg-white p-16 text-center">

            <SearchX
              size={60}
              className="mx-auto mb-5 text-leaf"
            />

            <h2 className="font-heading text-4xl">
              No Experiences Found
            </h2>

            <p className="mt-4 text-sm text-forest/65">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setSearch("");
              }}
              className="mt-6 rounded-lg bg-forest px-6 py-3 text-sm text-white"
            >
              Reset Filters
            </button>

          </div>

        )}

        <div className="mt-24">

          <div className="mb-12 text-center">

            <p className="text-xs tracking-[4px] text-leaf">
              BEAUTIFUL PLACES AWAIT
            </p>

            <h2 className="mt-4 font-heading text-5xl text-forest">
              Explore Our Destinations
            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {destinations.map((destination) => (
              <Link
                key={destination.id}
                to={`/rooms?destination=${encodeURIComponent(destination.name)}`}
                className="group relative h-96 overflow-hidden rounded-t-[100px] rounded-b-2xl"
              >

                <ExploreImage
                  src={destination.image}
                  alt={destination.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">

                  <p className="text-xs tracking-widest text-white/70">
                    {destination.state}
                  </p>

                  <h3 className="mt-2 font-heading text-4xl">
                    {destination.name}
                  </h3>

                  <p className="mt-2 text-sm text-white/75">
                    {destination.tagline}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4 text-sm">

                    Explore Rooms

                    <ArrowUpRight size={19} />

                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>

        <div className="mt-20 rounded-tl-[80px] rounded-br-[80px] bg-forest px-7 py-16 text-center text-white">

          <Leaf
            size={35}
            className="mx-auto mb-5"
          />

          <h2 className="font-heading text-5xl">
            Your Adventure Starts Here
          </h2>

          <p className="mt-4 text-sm text-white/70">
            Discover your perfect mountain retreat.
          </p>

          <Link
            to="/rooms"
            className="mt-8 inline-flex items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-gold px-7 py-4 text-sm font-semibold text-forest"
          >
            Book Your Stay
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}