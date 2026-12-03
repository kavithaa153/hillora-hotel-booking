import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";
import { guestSchema } from "../../validation/bookingSchema";

const fields = [
  {
    name: "firstName",
    label: "First Name",
    placeholder: "Enter first name",
    Icon: UserRound,
    type: "text"
  },
  {
    name: "lastName",
    label: "Last Name",
    placeholder: "Enter last name",
    Icon: UserRound,
    type: "text"
  },
  {
    name: "email",
    label: "Email Address",
    placeholder: "example@email.com",
    Icon: Mail,
    type: "email"
  },
  {
    name: "mobile",
    label: "Mobile Number",
    placeholder: "10-digit mobile number",
    Icon: Phone,
    type: "tel",
    maxLength: 10
  },
  {
    name: "city",
    label: "City",
    placeholder: "Enter city",
    Icon: MapPin,
    type: "text"
  },
  {
    name: "state",
    label: "State",
    placeholder: "Enter state",
    Icon: MapPin,
    type: "text"
  },
  {
    name: "pinCode",
    label: "PIN Code",
    placeholder: "6-digit PIN code",
    Icon: MapPin,
    type: "text",
    maxLength: 6
  }
];

export default function GuestForm({
  profile,
  onSubmit,
  disabled = false
}) {
  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    resolver: zodResolver(guestSchema),
    mode: "onChange",
    defaultValues: {
      firstName: profile?.firstName || "",
      lastName: profile?.lastName || "",
      email: profile?.email || "",
      mobile: profile?.mobile || "",
      address: profile?.address || "",
      city: profile?.city || "",
      state: profile?.state || "",
      pinCode: profile?.pinCode || "",
      specialRequests: "",
      acceptTerms: false
    }
  });

  function inputClass(name) {
    return `w-full rounded-lg border bg-ivory/50 px-4 py-3.5 text-sm text-forest outline-none transition focus:ring-2 ${
      errors[name]
        ? "border-red-400 focus:ring-red-100"
        : "border-forest/15 focus:border-leaf focus:ring-leaf/10"
    }`;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-forest/10 bg-white p-6 shadow-sm md:p-9"
    >

      <div className="mb-8">

        <p className="text-xs font-semibold tracking-[3px] text-leaf">
          STEP 02
        </p>

        <h2 className="mt-3 font-heading text-4xl font-semibold text-forest">
          Guest Information
        </h2>

        <p className="mt-3 text-sm leading-6 text-forest/65">
          Please provide your details to complete
          your mountain retreat reservation.
        </p>

      </div>

      <div className="grid gap-6 sm:grid-cols-2">

        {fields.map(
          ({
            name,
            label,
            placeholder,
            Icon,
            type,
            maxLength
          }) => (
            <div key={name}>

              <label
                htmlFor={name}
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-forest"
              >
                <Icon size={17} className="text-leaf" />
                {label}
                <span className="text-red-500">*</span>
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
                placeholder={placeholder}
                {...register(name)}
                aria-invalid={Boolean(errors[name])}
                aria-describedby={
                  errors[name]
                    ? `${name}-error`
                    : undefined
                }
                className={inputClass(name)}
              />

              {errors[name] && (
                <p
                  id={`${name}-error`}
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
            className="mb-2 block text-sm font-semibold"
          >
            Address *
          </label>

          <textarea
            id="address"
            rows={3}
            placeholder="Enter your complete address"
            {...register("address")}
            aria-invalid={Boolean(errors.address)}
            className={inputClass("address")}
          />

          {errors.address && (
            <p className="mt-2 text-xs text-red-600">
              {errors.address.message}
            </p>
          )}

        </div>

        <div className="sm:col-span-2">

          <label
            htmlFor="specialRequests"
            className="mb-2 block text-sm font-semibold"
          >
            Special Requests (Optional)
          </label>

          <textarea
            id="specialRequests"
            rows={4}
            maxLength={500}
            placeholder="Let us know if you have any special requests..."
            {...register("specialRequests")}
            className={inputClass("specialRequests")}
          />

          {errors.specialRequests && (
            <p className="mt-2 text-xs text-red-600">
              {errors.specialRequests.message}
            </p>
          )}

        </div>

      </div>

      <div className="mt-8 rounded-xl bg-ivory p-5">

        <h3 className="font-heading text-2xl font-semibold">
          Booking Terms
        </h3>

        <p className="mt-3 text-xs leading-6 text-forest/70">
          Check-in begins at 2:00 PM and check-out
          is before 11:00 AM. Reservations can be
          cancelled before the check-in date.
          This is a sample booking system.
        </p>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6">

          <input
            type="checkbox"
            {...register("acceptTerms")}
            className="mt-1 h-4 w-4 shrink-0 accent-forest"
          />

          I have read and accept the booking terms
          and cancellation policy.

        </label>

        {errors.acceptTerms && (
          <p className="mt-2 text-xs text-red-600">
            {errors.acceptTerms.message}
          </p>
        )}

      </div>

      <button
        type="submit"
        disabled={isSubmitting || disabled}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-tl-3xl rounded-br-3xl bg-forest px-6 py-4 font-semibold text-white transition hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting
          ? "Confirming Reservation..."
          : "Confirm Booking"}

        <ArrowRight size={20} />
      </button>

    </form>
  );
}