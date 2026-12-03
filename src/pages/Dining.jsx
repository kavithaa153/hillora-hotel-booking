import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Clock,
  Utensils,
  ArrowRight,
  Check,
  Coffee
} from "lucide-react";
import { dining } from "../data/dining";

export default function Dining() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Restaurant",
    "Cafe",
    "Private Dining"
  ];

  const filteredDining = dining.filter(
    (item) =>
      category === "All" ||
      item.category === category
  );

  return (
    <section className="min-h-screen bg-ivory pb-24 pt-36">

      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">
            <span className="h-px w-10 bg-leaf/50" />
            <Leaf size={19} />
            <span className="text-xs tracking-[3px]">
              THE ART OF MOUNTAIN DINING
            </span>
            <span className="h-px w-10 bg-leaf/50" />
          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            Flavours Above the Clouds
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-forest/65">
            Fresh ingredients, authentic flavours and
            extraordinary views. Discover dining
            experiences inspired by nature.
          </p>

        </div>

        <div className="relative h-[420px] overflow-hidden rounded-t-[120px] rounded-b-2xl md:h-[520px]">

          <img
            src="/images/dining/restaurant.jpg"
            alt="Hillora mountain restaurant"
            onError={(event) => {
              if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
                event.currentTarget.src =
                  "/images/hero/sunrise.png";
              }
            }}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />

          <div className="absolute bottom-0 left-0 p-8 text-white md:p-14">

            <p className="text-xs tracking-[4px]">
              A FEAST FOR THE SENSES
            </p>

            <h2 className="mt-4 font-heading text-4xl md:text-6xl">
              Taste the Extraordinary
            </h2>

          </div>

        </div>

        <div className="my-16 text-center">

          <h2 className="font-heading text-5xl text-forest">
            Discover Our Dining Experiences
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-6 py-3 text-sm font-medium transition ${
                  category === item
                    ? "bg-forest text-white"
                    : "border border-forest/20 bg-white text-forest hover:bg-forest/10"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

          {filteredDining.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-t-[90px] rounded-b-2xl border border-forest/10 bg-white shadow-sm transition hover:shadow-xl"
            >

              <div className="h-72 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  onError={(event) => {
                    if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
                      event.currentTarget.src =
                        "/images/hero/sunrise.png";
                    }
                  }}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              <div className="p-7">

                <p className="text-xs uppercase tracking-[3px] text-leaf">
                  {item.category}
                </p>

                <h3 className="mt-3 font-heading text-4xl font-semibold text-forest">
                  {item.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-forest/65">
                  {item.description}
                </p>

                <div className="my-6 space-y-4 border-y border-forest/10 py-5">

                  <p className="flex items-center gap-3 text-sm">
                    <Clock size={18} className="text-leaf" />
                    {item.timing}
                  </p>

                  <p className="flex items-center gap-3 text-sm">
                    <Utensils size={18} className="text-leaf" />
                    {item.cuisine}
                  </p>

                </div>

                <div className="space-y-3">

                  {item.highlights.map((highlight) => (
                    <p
                      key={highlight}
                      className="flex items-center gap-3 text-sm text-forest/75"
                    >
                      <Check size={17} className="text-leaf" />
                      {highlight}
                    </p>
                  ))}

                </div>

              </div>

            </article>
          ))}

        </div>

        <div className="mt-20 rounded-tl-[80px] rounded-br-[80px] bg-forest px-7 py-16 text-center text-white">

          <Coffee
            size={38}
            strokeWidth={1.4}
            className="mx-auto mb-5"
          />

          <h2 className="font-heading text-4xl md:text-6xl">
            A Beautiful Stay Begins Here
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/70">
            Combine your mountain retreat with unforgettable
            dining experiences at Hillora.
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