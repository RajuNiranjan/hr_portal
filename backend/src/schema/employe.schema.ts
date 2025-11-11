import { z } from "zod";

export const EmployeSchema = z.object({
  name: z.string().min(3).max(50),
  username: z.string().min(3).max(20),
  email: z.email().max(100),
  phone: z.string().optional(),
  website: z.string().optional(),
  role: z.enum(["Admin", "Editor", "Viewer"]).default("Admin"),
  isActive: z.boolean().default(true),
  skills: z.array(z.string().min(2).max(10)),
  availableSlots: z
    .array(z.string().regex(/^\d{2}:\d{2}$/, "Must be in HH:MM format"))
    .nonempty("At least one time slot is required"),

  address: z.object({
    street: z.string().min(5).max(100),
    city: z.string().min(2).max(50),
    zipcode: z.string().min(5).max(10),
  }),

  company: z.object({
    name: z.string().min(2).max(100),
  }),
});
