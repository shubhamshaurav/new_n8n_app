import { z } from "zod";

export const userSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["admin", "user"]),
  status: z.enum(["active", "suspended"]),
  subscriptionPlan: z.string().optional(),
});
