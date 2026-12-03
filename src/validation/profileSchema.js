import { z } from "zod";

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name is required")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Invalid name"),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name is required")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Invalid name"),

  email: z
    .string()
    .trim()
    .email("Enter a valid email"),

  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

  address: z.string().trim().max(250),

  city: z.string().trim().max(60),

  state: z.string().trim().max(60),

  pinCode: z
    .string()
    .regex(/^(|[1-9]\d{5})$/, "Invalid PIN code")
});