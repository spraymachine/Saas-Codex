import { z } from "zod";

export const SETUP_STEPS = [
  "Studio Profile",
  "Programs",
  "Batches",
  "UPI & QR",
  "First Reminder",
  "Review",
] as const;

export const studioProfileSchema = z.object({
  name: z.string().min(2),
  contact_number: z.string().min(10),
  city: z.string().min(2),
  state: z.string().min(2),
});

export const upiSettingsSchema = z.object({
  upi_id: z.string().regex(/^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/),
  qr_url: z.string().url().optional().or(z.literal("")),
});

export const batchSchema = z.object({
  name: z.string().min(2),
  capacity: z.coerce.number().int().positive(),
  default_fee: z.coerce.number().nonnegative(),
  enrollment_model: z.enum(["batch", "rolling"]),
  billing_period_type: z.enum(["four_week", "monthly", "custom"]),
});
