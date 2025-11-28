import { z } from "zod";

export const companySchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  companyWebsite: z.string().url("Invalid URL"),
});
