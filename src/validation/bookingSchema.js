import { z } from "zod";
import {
  getToday,
  isValidDate
} from "../utils/dateUtils";

const nameSchema = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters")
  .max(60, "Name is too long")
  .regex(
    /^[\p{L}\p{M} .'-]+$/u,
    "Enter a valid name"
  );

export const searchSchema = z
  .object({
    destination: z.enum(
      ["Ooty", "Kodaikanal", "Munnar", "Coorg"],
      { message: "Select a destination" }
    ),

    checkIn: z
      .string()
      .refine(isValidDate, "Select a valid check-in date")
      .refine(
        (value) => value >= getToday(),
        "Check-in cannot be in the past"
      ),

    checkOut: z
      .string()
      .refine(isValidDate, "Select a valid check-out date"),

    guests: z.coerce
      .number()
      .int("Enter a whole number")
      .min(1, "At least one guest is required")
      .max(6, "Maximum 6 guests")
  })
  .refine(
    (data) => data.checkOut > data.checkIn,
    {
      message: "Check-out must be after check-in",
      path: ["checkOut"]
    }
  );

export const guestSchema = z.object({
  firstName: nameSchema,

  lastName: nameSchema,

  email: z
    .string()
    .trim()
    .email("Enter a valid email address"),

  mobile: z
    .string()
    .regex(
      /^[6-9]\d{9}$/,
      "Enter a valid 10-digit mobile number"
    ),

  address: z
    .string()
    .trim()
    .min(5, "Enter your complete address")
    .max(250),

  city: z
    .string()
    .trim()
    .min(2, "Enter your city"),

  state: z
    .string()
    .trim()
    .min(2, "Enter your state"),

  pinCode: z
    .string()
    .regex(/^[1-9]\d{5}$/, "Enter a valid PIN code"),

  specialRequests: z
    .string()
    .max(500, "Maximum 500 characters")
    .optional(),

  acceptTerms: z
    .boolean()
    .refine(
      (value) => value === true,
      "Please accept the booking terms"
    )
});