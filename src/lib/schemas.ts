import { z } from "zod"

export const leadFormSchema = z.object({
  first_name: z.string().min(2, "First name must be at least 2 characters"),
  last_name: z.string().min(2, "Last name must be at least 2 characters"),
  mobile_number: z.string().min(10, "Please enter a valid mobile number"),
  email: z.string().email("Please enter a valid email address"),
  
  business_name: z.string().min(2, "Business name is required"),
  niche: z.string().min(2, "Niche is required"),
  website_url: z.string().optional(),
  instagram_url: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  linkedin_url: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  youtube_url: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  
  years_in_business: z.string().min(1, "Please select an option"),
  monthly_revenue: z.string().min(1, "Please select a revenue range"),
  
  biggest_challenge: z.string().min(10, "Please describe your challenge in a few words"),
  primary_goal: z.string().min(1, "Please select a primary goal"),
})

export type LeadFormValues = z.infer<typeof leadFormSchema>
