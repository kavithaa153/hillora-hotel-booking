import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UserRound,
  CalendarDays,
  Heart,
  Settings,
  Mail,
  Phone,
  MapPin,
  Save,
  Leaf,
  ArrowUpRight
} from "lucide-react";
import { toast } from "sonner";
import { useHotel } from "../context/HotelContext";
import { profileSchema } from "../validation/profileSchema";
import RoomCard from "../components/rooms/RoomCard";

const fields = [
  {
    name: "firstName",
    label: "First Name",
    Icon: UserRound,
    type: "text"
  },
  {
    name: "lastName",
    label: "Last Name",
    Icon: UserRound,
    type: "text"
  },
  {
    name: "email",
    label: "Email Address",
    Icon: Mail,
    type: "email"
  },
  {
    name: "mobile",
    label: "Mobile Number",
    Icon: Phone,
    type: "tel",
    maxLength: 10
  },
  {
    name: "city",
    label: "City",
    Icon: MapPin,
    type: "text"
  },
  {
    name: "state",
    label: "State",
    Icon: MapPin,
    type: "text"
  },
  {
    name: "pinCode",
    label: "PIN Code",
    Icon: MapPin,
    type: "text",
    maxLength: 6
  }
];

export default function Profile() {
  const {
    profile,
    updateProfile,
    bookings,
    wishlist,
    rooms
  } = useHotel();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isDirty,
      isSubmitting
    }
  } = useForm({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      firstName: profile.firstName || "",
      lastName: profile.lastName || "",
      email: profile.email || "",
      mobile: profile.mobile || "",
      address: profile.address || "",
      city: profile.city || "",
      state: profile.state || "",
      pinCode: profile.pinCode || ""
    }
  });

  const savedRooms = rooms.filter(
    (room) =>
      wishlist.includes(room.id) && room.available
  );

  const fullName = [
    profile.firstName,
    profile.lastName
  ].filter(Boolean).join(" ");

  const initials = [
    profile.firstName,
    profile.lastName
  ]
    .filter(Boolean)
    .map((name) => name.charAt(0).toUpperCase())
    .join("");

  function handleSave(data) {
    const result = updateProfile(data);

    if (!result.success) {
      toast.error(
        result.message || "Unable to update profile."
      );
      return;
    }

    reset(data);

    toast.success("Profile updated successfully!");
  }

  function inputClass(name) {
    return `w-full rounded-lg border bg-ivory px-4 py-3.5 text-sm text-forest outline-none transition focus:ring-2 ${
      errors[name]
        ? "border-red-400 focus:ring-red-100"
        : "border-forest/15 focus:border-leaf focus:ring-leaf/10"
    }`;
  }

  return (
    <section className="min-h-screen bg-ivory px-5 pb-24 pt-36 lg:px-12">

      <div className="mx-auto max-w-[1300px]">

        <div className="mb-12 text-center">

          <div className="mb-4 flex items-center justify-center gap-3 text-leaf">

            <span className="h-px w-10 bg-leaf/50" />

            <Leaf size={19} />

            <span className="text-xs tracking-[3px]">
              YOUR PERSONAL RETREAT
            </span>

            <span className="h-px w-10 bg-leaf/50" />

          </div>

          <h1 className="font-heading text-5xl font-medium text-forest md:text-7xl">
            My Profile
          </h1>

          <p className="mt-4 text-sm text-forest/65">
            Manage your personal information and
            personalize your Hillora experience.
          </p>

        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[300px_1fr]">

          <aside className="rounded-2xl border border-forest/10 bg-white p-7 shadow-sm">

            <div className="text-center">

              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-forest font-heading text-4xl text-white">

                {initials || <UserRound size={42} />}

              </div>

              <h2 className="mt-5 font-heading text-3xl font-semibold">
                {fullName || "Guest Profile"}
              </h2>

              <p className="mt-2 text-xs tracking-widest text-leaf">
                HILLORA MEMBER
              </p>

              {profile.email && (
                <p className="mt-3 break-all text-xs text-forest/60">
                  {profile.email}
                </p>
              )}

            </div>

            <div className="my-7 grid grid-cols-2 gap-3 border-y border-forest/10 py-6">

              <div className="rounded-xl bg-ivory p-4 text-center">

                <p className="font-heading text-3xl font-bold text-leaf">
                  {bookings.length}
                </p>

                <p className="mt-1 text-xs">
                  Bookings
                </p>

              </div>

              <div className="rounded-xl bg-ivory p-4 text-center">

                <p className="font-heading text-3xl font-bold text-leaf">
                  {savedRooms.length}
                </p>

                <p className="mt-1 text-xs">
                  Saved Rooms
                </p>

              </div>

            </div>

            <nav className="space-y-3">

              <div className="flex items-center gap-3 rounded-lg bg-forest px-4 py-3 text-sm text-white">
                <UserRound size={18} />
                Personal Information
              </div>

              <Link
                to="/bookings"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-forest hover:bg-ivory"
              >
                <CalendarDays size={18} />
                My Bookings
              </Link>

              <a
                href="#saved-rooms"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-forest hover:bg-ivory"
              >
                <Heart size={18} />
                Saved Rooms
              </a>

              <Link
                to="/settings"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-forest hover:bg-ivory"
              >
                <Settings size={18} />
                Settings
              </Link>

            </nav>

          </aside>

          <form
            onSubmit={handleSubmit(handleSave)}
            noValidate
            className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm md:p-9"
          >

            <h2 className="font-heading text-4xl font-semibold text-forest">
              Personal Information
            </h2>

            <p className="mt-3 text-sm leading-7 text-forest/65">
              Your saved information can be used
              automatically during future reservations.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">

              {fields.map(
                ({
                  name,
                  label,
                  Icon,
                  type,
                  maxLength
                }) => (
                  <div key={name}>

                    <label
                      htmlFor={name}
                      className="mb-2 flex items-center gap-2 text-sm font-semibold"
                    >
                      <Icon size={17} className="text-leaf" />
                      {label}
                    </label>

                    <input
                      id={name}
                      type={type}
                      maxLength={maxLength}
                      inputMode={
                        name === "mobile" || name === "pinCode"
                          ? "numeric"
                          : undefined
                      }
                      placeholder={`Enter ${label.toLowerCase()}`}
                      {...register(name)}
                      aria-invalid={Boolean(errors[name])}
                      className={inputClass(name)}
                    />

                    {errors[name] && (
                      <p
                        role="alert"
                        className="mt-2 text-xs text-red-600"
                      >
                        {errors[name].message}
                      </p>
                    )}

                  </div>
                )
              )}

              <div className="sm:col-span-2">

                <label
                  htmlFor="address"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold"
                >
                  <MapPin size={17} className="text-leaf" />
                  Address
                </label>

                <textarea
                  id="address"
                  rows={4}
                  placeholder="Enter your complete address"
                  {...register("address")}
                  className={inputClass("address")}
                />

                {errors.address && (
                  <p className="mt-2 text-xs text-red-600">
                    {errors.address.message}
                  </p>
                )}

              </div>

            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-3">

              <button
                type="button"
                disabled={!isDirty}
                onClick={() => reset()}
                className="rounded-tl-3xl rounded-br-3xl border border-forest/20 px-7 py-3 text-sm font-semibold text-forest disabled:opacity-40"
              >
                Reset
              </button>

              <button
                type="submit"
                disabled={!isDirty || isSubmitting}
                className="flex items-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-sm font-semibold text-white hover:bg-leaf disabled:opacity-40"
              >
                <Save size={18} />

                {isSubmitting
                  ? "Saving..."
                  : "Save Changes"}

              </button>

            </div>

            <p className="mt-6 text-xs leading-6 text-forest/55">
              Demo profile information is stored locally
              in this browser. Please use fictional details.
            </p>

          </form>

        </div>

        <div id="saved-rooms" className="mt-20 scroll-mt-10">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div>

              <p className="text-xs tracking-[3px] text-leaf">
                YOUR FAVORITE ESCAPES
              </p>

              <h2 className="mt-3 font-heading text-5xl">
                Saved Rooms
              </h2>

            </div>

            <Link
              to="/rooms"
              className="flex items-center gap-2 text-sm font-semibold text-leaf"
            >
              Explore Rooms
              <ArrowUpRight size={18} />
            </Link>

          </div>

          {savedRooms.length > 0 ? (

            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

              {savedRooms.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-dashed border-forest/20 bg-white p-14 text-center">

              <Heart
                size={50}
                strokeWidth={1.4}
                className="mx-auto mb-5 text-leaf"
              />

              <h3 className="font-heading text-4xl">
                No Saved Rooms Yet
              </h3>

              <p className="mt-3 text-sm text-forest/65">
                Save your favorite rooms to plan
                your next mountain retreat.
              </p>

              <Link
                to="/rooms"
                className="mt-6 inline-flex rounded-tl-3xl rounded-br-3xl bg-forest px-7 py-3 text-sm text-white"
              >
                Discover Rooms
              </Link>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}