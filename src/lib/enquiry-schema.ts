import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name must be under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Email must be under 255 characters."),
  businessName: z.string().trim().max(120, "Business name must be under 120 characters."),
  projectType: z.string().trim().min(2, "Please choose a project type.").max(80),
  requirements: z.string().trim().min(20, "Tell us a little more — at least 20 characters.").max(3000, "Requirements must be under 3,000 characters."),
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
