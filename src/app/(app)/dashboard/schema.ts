import { z } from "zod";

export const moduleSchema = z.object({
  name: z.string().min(1, "Module name is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().min(1, "Icon name is required"),
});
