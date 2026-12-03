import { z } from "zod";

const imageSchema = z.string().trim().refine(
  (value) =>
    /^https?:\/\/\S+$/i.test(value) ||
    /^\/images\/[\w./-]+$/i.test(value),
  "Enter a valid image URL or image path"
);

export const roomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Room name is required")
    .max(100),

  destination: z.enum([
    "Ooty",
    "Kodaikanal",
    "Munnar",
    "Coorg"
  ]),

  category: z
    .string()
    .trim()
    .min(1, "Select a category"),

  price: z.coerce
    .number()
    .positive("Price must be greater than zero")
    .max(1000000),

  maxGuests: z.coerce
    .number()
    .int()
    .min(1)
    .max(6),

  size: z.coerce
    .number()
    .positive("Enter a valid room size"),

  beds: z.string().trim().min(1),

  view: z.string().trim().min(1),

  rating: z.coerce.number().min(0).max(5),

  images: z
    .array(imageSchema)
    .min(1, "Add at least one room image"),

  amenities: z
    .array(z.string().trim().min(1))
    .min(1, "Select at least one amenity"),

  description: z
    .string()
    .trim()
    .min(10, "Enter a room description")
    .max(1000),

  available: z.boolean(),

  featured: z.boolean()
});