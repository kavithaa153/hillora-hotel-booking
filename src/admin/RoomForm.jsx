import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Save, Plus } from "lucide-react";
import { roomSchema } from "../validation/roomSchema";
import { z } from "zod";

const destinations = [
  "Ooty",
  "Kodaikanal",
  "Munnar",
  "Coorg"
];

const categories = [
  "Luxury Suite",
  "Cottage",
  "Private Villa",
  "Treehouse",
  "Family Suite",
  "Chalet"
];

const formSchema = z.object({
  name: z.string(),
  destination: z.string(),
  category: z.string(),
  price: z.coerce.number(),
  maxGuests: z.coerce.number(),
  size: z.coerce.number(),
  beds: z.string(),
  view: z.string(),
  rating: z.coerce.number(),
  images: z.string(),
  amenities: z.string(),
  description: z.string(),
  available: z.boolean(),
  featured: z.boolean()
})
.transform((data) => ({
  ...data,
  images: data.images
    .split("\n")
    .map((image) => image.trim())
    .filter(Boolean),
  amenities: data.amenities
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
}))
.pipe(roomSchema);

const defaultValues = {
  name: "",
  destination: "Ooty",
  category: "Luxury Suite",
  price: "",
  maxGuests: 2,
  size: "",
  beds: "",
  view: "",
  rating: 4.5,
  images: "",
  amenities: "",
  description: "",
  available: true,
  featured: false
};

const fields = [
  { name: "name", label: "Room Name", type: "text" },
  { name: "price", label: "Price Per Night (₹)", type: "number" },
  { name: "maxGuests", label: "Maximum Guests", type: "number" },
  { name: "size", label: "Room Size (sq.ft)", type: "number" },
  { name: "beds", label: "Bed Type", type: "text" },
  { name: "view", label: "Room View", type: "text" },
  { name: "rating", label: "Rating", type: "number" }
];

export default function RoomForm({
  room,
  onSave,
  onClose
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: room
      ? {
          ...defaultValues,
          ...room,
          images: room.images.join("\n"),
          amenities: room.amenities.join(", ")
        }
      : defaultValues
  });

  const inputClass =
    "w-full rounded-lg border border-forest/15 bg-ivory px-4 py-3 text-sm text-forest outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/10";

  function getError(name) {
    const error = errors[name];

    if (!error) return null;

    const message =
      error.message ||
      error.root?.message ||
      Object.values(error).find(
        (item) => item?.message
      )?.message ||
      "Please enter a valid value.";

    return (
      <p role="alert" className="mt-2 text-xs text-red-600">
        {message}
      </p>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-form-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4"
    >

      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-forest/10 bg-white px-6 py-5">

          <div>
            <h2
              id="room-form-title"
              className="font-heading text-3xl font-semibold text-forest"
            >
              {room ? "Edit Room" : "Add New Room"}
            </h2>

            <p className="mt-1 text-xs text-forest/60">
              Manage accommodation details and pricing.
            </p>
          </div>

          <button
            type="button"
            aria-label="Close room form"
            onClick={onClose}
            className="rounded-full bg-ivory p-3"
          >
            <X size={20} />
          </button>

        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onSave)}
          className="p-6"
        >

          <div className="grid gap-5 sm:grid-cols-2">

            {fields.map(({ name, label, type }) => (
              <div key={name}>

                <label
                  htmlFor={`room-${name}`}
                  className="mb-2 block text-sm font-semibold"
                >
                  {label}
                </label>

                <input
                  id={`room-${name}`}
                  type={type}
                  step={name === "rating" ? "0.1" : undefined}
                  placeholder={`Enter ${label.toLowerCase()}`}
                  {...register(name)}
                  aria-invalid={Boolean(errors[name])}
                  className={inputClass}
                />

                {getError(name)}

              </div>
            ))}

            <div>

              <label
                htmlFor="room-destination"
                className="mb-2 block text-sm font-semibold"
              >
                Destination
              </label>

              <select
                id="room-destination"
                {...register("destination")}
                className={inputClass}
              >
                {destinations.map((destination) => (
                  <option key={destination} value={destination}>
                    {destination}
                  </option>
                ))}
              </select>

              {getError("destination")}

            </div>

            <div>

              <label
                htmlFor="room-category"
                className="mb-2 block text-sm font-semibold"
              >
                Category
              </label>

              <select
                id="room-category"
                {...register("category")}
                className={inputClass}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              {getError("category")}

            </div>

            <div className="sm:col-span-2">

              <label
                htmlFor="room-images"
                className="mb-2 block text-sm font-semibold"
              >
                Room Images
              </label>

              <textarea
                id="room-images"
                rows={4}
                placeholder={"/images/rooms/cloud-suite.jpg\n/images/rooms/cloud-bedroom.jpg"}
                {...register("images")}
                className={inputClass}
              />

              <p className="mt-2 text-xs text-forest/55">
                Enter one image URL or public image path per line.
              </p>

              {getError("images")}

            </div>

            <div className="sm:col-span-2">

              <label
                htmlFor="room-amenities"
                className="mb-2 block text-sm font-semibold"
              >
                Amenities
              </label>

              <textarea
                id="room-amenities"
                rows={3}
                placeholder="WiFi, Breakfast, Balcony, Room Service"
                {...register("amenities")}
                className={inputClass}
              />

              <p className="mt-2 text-xs text-forest/55">
                Separate each amenity using a comma.
              </p>

              {getError("amenities")}

            </div>

            <div className="sm:col-span-2">

              <label
                htmlFor="room-description"
                className="mb-2 block text-sm font-semibold"
              >
                Room Description
              </label>

              <textarea
                id="room-description"
                rows={4}
                placeholder="Describe the room and its features..."
                {...register("description")}
                className={inputClass}
              />

              {getError("description")}

            </div>

            <label className="flex items-center gap-3 rounded-xl bg-ivory p-4 text-sm">

              <input
                type="checkbox"
                {...register("available")}
                className="h-5 w-5 accent-[#526b20]"
              />

              Enable Room

            </label>

            <label className="flex items-center gap-3 rounded-xl bg-ivory p-4 text-sm">

              <input
                type="checkbox"
                {...register("featured")}
                className="h-5 w-5 accent-[#526b20]"
              />

              Featured Room

            </label>

          </div>

          <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-forest/10 pt-6">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-forest/20 px-6 py-3 text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >

              {room ? <Save size={18} /> : <Plus size={18} />}

              {isSubmitting
                ? "Saving..."
                : room
                  ? "Save Changes"
                  : "Add Room"}

            </button>

          </div>

        </form>

      </div>
    </div>
  );
}