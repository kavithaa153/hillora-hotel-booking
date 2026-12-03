import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  ArrowUpRight,
  ArrowRight,
  Wifi,
  Waves,
  Flower2,
  Utensils,
  Coffee,
  Car,
  Mountain,
  Flame,
  Trees,
  Star,
  Plus,
  Minus,
  Mail
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { useHotel } from "../../context/HotelContext";
import { destinations } from "../../data/destinations";
import RoomCard from "../rooms/RoomCard";
import {
  getStorage,
  setStorage,
  STORAGE_KEYS
} from "../../utils/storage";

const amenities = [
  { name: "Infinity Pool", Icon: Waves },
  { name: "Luxury Spa", Icon: Flower2 },
  { name: "High-Speed Wi-Fi", Icon: Wifi },
  { name: "Fine Dining", Icon: Utensils },
  { name: "Complimentary Breakfast", Icon: Coffee },
  { name: "Free Parking", Icon: Car }
];

const experiences = [
  {
    title: "Mountain Trekking",
    description: "Explore scenic trails and breathtaking mountain views.",
    image: "/images/experiences/trekking.jpg",
    Icon: Mountain
  },
  {
    title: "Evening Bonfire",
    description: "Share unforgettable moments under a sky full of stars.",
    image: "/images/experiences/bonfire.jpg",
    Icon: Flame
  },
  {
    title: "Forest Walks",
    description: "Reconnect with nature through peaceful forest journeys.",
    image: "/images/experiences/forest.jpg",
    Icon: Trees
  }
];

const testimonials = [
  {
    name: "Priya Kumar",
    location: "Chennai",
    review: "A beautiful escape from city life. The mountain views and peaceful atmosphere were absolutely wonderful."
  },
  {
    name: "Arun Sharma",
    location: "Bengaluru",
    review: "The perfect combination of nature and luxury. Every moment of our stay felt special."
  },
  {
    name: "Divya Raj",
    location: "Coimbatore",
    review: "Beautiful rooms, wonderful hospitality and unforgettable sunrise views. A lovely experience."
  }
];

const faqs = [
  {
    question: "What are the check-in and check-out timings?",
    answer: "Check-in begins at 2:00 PM and check-out is before 11:00 AM."
  },
  {
    question: "Can I cancel my reservation?",
    answer: "Yes. You can cancel eligible reservations before the check-in date through the My Bookings page."
  },
  {
    question: "How can I check room availability?",
    answer: "Select your destination, check-in date, check-out date and guest count using our availability search."
  },
  {
    question: "Is breakfast included?",
    answer: "Breakfast is included in rooms where it is listed under room amenities."
  },
  {
    question: "Do I need to make an online payment?",
    answer: "No. Hillora is a demonstration booking system. No actual payment is collected."
  },
  {
    question: "Will my booking remain after refreshing?",
    answer: "Yes. Sample bookings are saved in your browser's LocalStorage."
  }
];

const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address");

function ResortImage({ src, alt, className = "" }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        if (
          !event.currentTarget.src.endsWith(
            "/images/hero/sunrise.png"
          )
        ) {
          event.currentTarget.src =
            "/images/hero/sunrise.png";
        }
      }}
      className={className}
    />
  );
}

function SectionTitle({
  subtitle,
  title,
  description
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">

      <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

        <span className="h-px w-8 bg-leaf/50" />

        <Leaf size={18} />

        <span className="text-[10px] font-semibold tracking-[3px] sm:text-xs">
          {subtitle}
        </span>

        <span className="h-px w-8 bg-leaf/50" />

      </div>

      <h2 className="font-heading text-4xl font-medium leading-tight text-forest md:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-forest/65">
          {description}
        </p>
      )}

    </div>
  );
}

function AboutResort() {
  return (
    <section className="bg-ivory px-6 py-24 lg:px-16">

      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-2">

        <div className="relative">

          <ResortImage
            src="/images/hero/sunrise.png"
            alt="Hillora mountain resort"
            className="h-[430px] w-full rounded-t-[160px] rounded-b-2xl object-cover md:h-[550px]"
          />

          <div className="absolute -bottom-5 right-0 rounded-tl-[50px] rounded-br-[50px] bg-forest px-8 py-7 text-center text-white sm:right-5">

            <Leaf
              size={28}
              className="mx-auto mb-3"
            />

            <p className="font-heading text-2xl">
              Naturally
            </p>

            <p className="text-xs tracking-widest">
              EXTRAORDINARY
            </p>

          </div>

        </div>

        <div>

          <p className="mb-5 text-xs font-semibold tracking-[4px] text-leaf">
            THE HILLORA STORY
          </p>

          <h2 className="font-heading text-5xl font-medium leading-none text-forest md:text-7xl">
            Where Nature
            <br />
            Meets Luxury
          </h2>

          <p className="mt-7 text-base leading-8 text-forest/70">
            Nestled among mist-covered mountains and
            lush forests, Hillora offers a peaceful
            sanctuary where every moment feels extraordinary.
          </p>

          <p className="mt-4 text-base leading-8 text-forest/70">
            Discover thoughtfully designed accommodations,
            breathtaking landscapes and experiences
            that bring you closer to nature.
          </p>

          <div className="my-8 grid grid-cols-3 gap-3 border-y border-forest/15 py-7">

            {[
              ["4", "Destinations"],
              ["6", "Sample Rooms"],
              ["24/7", "Resort Comfort"]
            ].map(([value, label]) => (
              <div key={label}>

                <p className="font-heading text-4xl font-bold text-leaf">
                  {value}
                </p>

                <p className="mt-2 text-xs text-forest/65">
                  {label}
                </p>

              </div>
            ))}

          </div>

          <Link
            to="/explore"
            className="hill-leaf-button hill-leaf-primary"
          >
            Discover Hillora
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
}

function Destinations() {
  return (
    <section className="bg-[#ede9dd] px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1400px]">

        <SectionTitle
          subtitle="FIND YOUR PARADISE"
          title="Discover Our Destinations"
          description="Four beautiful destinations, each offering its own unforgettable mountain experience."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {destinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/rooms?destination=${encodeURIComponent(
                destination.name
              )}`}
              className="group relative h-[370px] overflow-hidden rounded-t-[100px] rounded-b-2xl"
            >

              <ResortImage
                src={destination.image}
                alt={destination.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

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

                <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-4 text-xs">

                  Explore Destination

                  <ArrowUpRight size={19} />

                </div>

              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

function FeaturedRooms() {
  const { rooms } = useHotel();

  const featuredRooms = rooms
    .filter((room) => room.featured && room.available)
    .slice(0, 3);

  return (
    <section className="bg-ivory px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1400px]">

        <SectionTitle
          subtitle="DESIGNED FOR YOUR COMFORT"
          title="Stay in Extraordinary Comfort"
          description="Experience elegant spaces, thoughtful amenities and spectacular mountain views."
        />

        {featuredRooms.length > 0 ? (

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

            {featuredRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-xl border border-dashed border-forest/20 bg-white p-12 text-center text-forest/65">
            No featured rooms are currently available.
          </div>

        )}

        <div className="mt-12 text-center">

          <Link
            to="/rooms"
            className="hill-leaf-button hill-leaf-primary"
          >
            View All Rooms
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
}

function Amenities() {
  return (
    <section className="bg-[#e7e9dd] px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1300px]">

        <SectionTitle
          subtitle="COMFORT IN EVERY DETAIL"
          title="Thoughtful Amenities"
          description="Everything you need to relax, recharge and enjoy your mountain retreat."
        />

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">

          {amenities.map(({ name, Icon }) => (
            <div
              key={name}
              className="group flex flex-col items-center rounded-t-[60px] rounded-b-xl border border-forest/10 bg-ivory px-4 py-10 text-center transition hover:-translate-y-2 hover:bg-forest hover:text-white"
            >

              <Icon
                size={38}
                strokeWidth={1.3}
                className="mb-5 text-leaf group-hover:text-white"
              />

              <h3 className="font-heading text-xl font-semibold">
                {name}
              </h3>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

function DiningSection() {
  return (
    <section className="bg-ivory px-6 py-24 lg:px-16">

      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-2">

        <div>

          <p className="mb-5 text-xs font-semibold tracking-[4px] text-leaf">
            A TASTE OF THE HILLS
          </p>

          <h2 className="font-heading text-5xl font-medium leading-none text-forest md:text-7xl">
            Flavours Inspired
            <br />
            by Nature
          </h2>

          <p className="mt-7 text-base leading-8 text-forest/70">
            Discover fresh ingredients, authentic flavours
            and memorable dining experiences surrounded
            by breathtaking mountain scenery.
          </p>

          <div className="mt-7 space-y-4">

            {[
              "Farm-to-table dining",
              "Mountain-view breakfast",
              "Private dining experiences"
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm"
              >
                <Leaf size={17} className="text-leaf" />
                {item}
              </div>
            ))}

          </div>

          <Link
            to="/dining"
            className="hill-leaf-button hill-leaf-primary mt-8"
          >
            Explore Dining
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <ResortImage
          src="/images/dining/restaurant.jpg"
          alt="Hillora mountain view restaurant"
          className="h-[450px] w-full rounded-tl-[130px] rounded-br-[130px] object-cover"
        />

      </div>
    </section>
  );
}

function Experiences() {
  return (
    <section className="bg-[#ede9dd] px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1300px]">

        <SectionTitle
          subtitle="BEYOND THE ORDINARY"
          title="Memories Beyond Your Stay"
          description="Discover experiences that make every journey meaningful."
        />

        <div className="grid gap-7 md:grid-cols-3">

          {experiences.map(({ title, description, image, Icon }) => (
            <Link
              key={title}
              to="/explore"
              className="group overflow-hidden rounded-t-[90px] rounded-b-2xl bg-white shadow-sm transition hover:shadow-xl"
            >

              <div className="h-72 overflow-hidden">

                <ResortImage
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              <div className="p-7">

                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className="mb-4 text-leaf"
                />

                <h3 className="font-heading text-3xl font-semibold">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-forest/65">
                  {description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-leaf">
                  Discover More
                  <ArrowUpRight size={17} />
                </div>

              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { rooms } = useHotel();

  const images = [
    "/images/hero/sunrise.png",
    ...rooms.slice(0, 3).map((room) => room.images[0]),
    "/images/dining/restaurant.jpg"
  ];

  return (
    <section className="bg-ivory px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1400px]">

        <SectionTitle
          subtitle="MOMENTS WORTH REMEMBERING"
          title="A Glimpse of Hillora"
        />

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[240px] md:grid-cols-4">

          {images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className={`group overflow-hidden rounded-2xl ${
                index === 0
                  ? "col-span-2 row-span-2"
                  : ""
              }`}
            >

              <ResortImage
                src={image}
                alt={`Hillora gallery ${index + 1}`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-[#e7e9dd] px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-[1300px]">

        <SectionTitle
          subtitle="GUEST STORIES"
          title="Beautiful Memories"
          description="Illustrative guest reviews for the Hillora demonstration."
        />

        <div className="grid gap-6 md:grid-cols-3">

          {testimonials.map((guest) => (
            <article
              key={guest.name}
              className="rounded-tl-[60px] rounded-br-[60px] bg-ivory p-8"
            >

              <div className="mb-5 flex gap-1">

                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="#b59a73"
                    color="#b59a73"
                  />
                ))}

              </div>

              <p className="font-heading text-2xl italic leading-relaxed text-forest">
                “{guest.review}”
              </p>

              <div className="mt-7 flex items-center gap-4 border-t border-forest/10 pt-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-heading text-xl text-white">
                  {guest.name.charAt(0)}
                </div>

                <div>

                  <p className="text-sm font-semibold">
                    {guest.name}
                  </p>

                  <p className="mt-1 text-xs text-forest/60">
                    {guest.location}
                  </p>

                </div>

              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section className="relative overflow-hidden px-6 py-28 text-center text-white">

      <ResortImage
        src="/images/hero/sunrise.png"
        alt="Mountain retreat"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-[#20351c]/80" />

      <div className="relative mx-auto max-w-3xl">

        <Leaf size={32} className="mx-auto mb-5" />

        <p className="text-xs tracking-[4px] text-white/70">
          YOUR NEXT ADVENTURE
        </p>

        <h2 className="mt-5 font-heading text-5xl md:text-7xl">
          Your Next Escape Awaits
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
          Leave the ordinary behind. Discover peaceful
          destinations and create unforgettable memories
          with the people you love.
        </p>

        <Link
          to="/rooms"
          className="mt-8 inline-flex items-center gap-3 rounded-tl-[35px] rounded-br-[35px] bg-[#b59a73] px-8 py-4 text-sm font-semibold text-forest transition hover:bg-ivory"
        >
          Reserve Your Escape
          <ArrowRight size={19} />
        </Link>

      </div>
    </section>
  );
}

function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-ivory px-6 py-24">

      <div className="mx-auto max-w-4xl">

        <SectionTitle
          subtitle="WE ARE HERE TO HELP"
          title="Frequently Asked Questions"
        />

        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-forest/10 bg-white"
            >

              <button
                type="button"
                aria-expanded={active === index}
                aria-controls={`faq-${index}`}
                onClick={() =>
                  setActive(
                    active === index ? null : index
                  )
                }
                className="flex w-full items-center justify-between gap-5 p-6 text-left font-heading text-xl font-semibold text-forest md:text-2xl"
              >

                {faq.question}

                {active === index ? (
                  <Minus size={22} className="shrink-0" />
                ) : (
                  <Plus size={22} className="shrink-0" />
                )}

              </button>

              <div
                id={`faq-${index}`}
                hidden={active !== index}
                className="px-6 pb-6 text-sm leading-7 text-forest/65"
              >
                {faq.answer}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleChange(value) {
    setEmail(value);

    const result = emailSchema.safeParse(value);

    setError(
      result.success
        ? ""
        : result.error.issues[0].message
    );
  }

  function handleSubscribe(event) {
    event.preventDefault();

    const result = emailSchema.safeParse(email);

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const normalizedEmail =
      result.data.toLowerCase();

    const subscribers = getStorage(
      STORAGE_KEYS.SUBSCRIBERS,
      []
    );

    if (
      subscribers.some(
        (item) => item.email === normalizedEmail
      )
    ) {
      setError("This email is already subscribed.");
      return;
    }

    const updatedSubscribers = [
      ...subscribers,
      {
        email: normalizedEmail,
        subscribedAt: new Date().toISOString()
      }
    ];

    const saved = setStorage(
      STORAGE_KEYS.SUBSCRIBERS,
      updatedSubscribers
    );

    if (!saved) {
      toast.error("Unable to save subscription.");
      return;
    }

    setEmail("");
    setError("");

    toast.success("Your demo subscription has been saved!");
  }

  return (
    <section className="bg-[#e7e9dd] px-6 py-20">

      <div className="mx-auto max-w-3xl text-center">

        <Mail
          size={35}
          strokeWidth={1.4}
          className="mx-auto mb-5 text-leaf"
        />

        <p className="text-xs tracking-[4px] text-leaf">
          LETTERS FROM THE HILLS
        </p>

        <h2 className="mt-4 font-heading text-5xl font-medium text-forest md:text-6xl">
          Stay Connected
        </h2>

        <p className="mt-4 text-sm leading-7 text-forest/65">
          Discover resort updates, travel inspiration
          and beautiful mountain escapes.
        </p>

        <form
          onSubmit={handleSubscribe}
          noValidate
          className="mx-auto mt-8 max-w-xl"
        >

          <div className="flex flex-col gap-3 rounded-xl bg-white p-3 sm:flex-row">

            <input
              type="email"
              aria-label="Newsletter email address"
              aria-invalid={Boolean(error)}
              value={email}
              onChange={(event) =>
                handleChange(event.target.value)
              }
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-lg bg-ivory px-5 py-4 text-sm outline-none focus:ring-1 focus:ring-leaf"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-4 text-sm font-semibold text-white hover:bg-leaf"
            >
              Subscribe
              <ArrowRight size={18} />
            </button>

          </div>

          {error && (
            <p
              role="alert"
              className="mt-3 text-left text-xs text-red-600"
            >
              {error}
            </p>
          )}

        </form>

        <p className="mt-5 text-xs text-forest/55">
          Demo subscription only. No actual emails are sent.
        </p>

      </div>
    </section>
  );
}

export default function HomeSections() {
  return (
    <>
      <AboutResort />
      <Destinations />
      <FeaturedRooms />
      <Amenities />
      <DiningSection />
      <Experiences />
      <Gallery />
      <Testimonials />
      <Offers />
      <FAQ />
      <Newsletter />
    </>
  );
}