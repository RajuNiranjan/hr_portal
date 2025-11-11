import { z } from "zod";

export const registerSchema = z.object({
  email: z.email(),
  username: z.string().min(3).max(20),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,15}$/
    ),
  role: z.enum(["Admin", "Editor", "Viewer"]).default("Admin"),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});
