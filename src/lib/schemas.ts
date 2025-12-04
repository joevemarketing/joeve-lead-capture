import * as z from "zod"

export const leadFormSchema = z.object({
  // Contact & Company
  name: z.string().min(2, "Name is required"),
  job_title: z.string().optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  company_name: z.string().min(2, "Company name is required"),
  company_type: z.string({
    required_error: "Please select a company type",
  }),
  country: z.string().min(2, "Country is required"),
  website_url: z.string().url("Invalid URL").optional().or(z.literal("")),
  website_profile_info: z.string().optional(),
  
  // Business Profile
  main_product_categories: z.array(z.string()).min(1, "Select at least one category"),
  primary_market_focus: z.string({
    required_error: "Please select a primary market",
  }),
  
  // Objectives
  objectives: z.array(z.string()).min(1, "Select at least one objective"),
  objectives_other: z.string().optional(),
  
  // Pain Points
  pain_points: z.array(z.string()).min(1, "Select at least one challenge"),
  pain_points_description: z.string().optional(),
  
  // AI Solution Interests
  interested_in_ai_video: z.boolean().default(false),
  interested_in_ai_visuals: z.boolean().default(false),
  interested_in_smart_chatbot: z.boolean().default(false),
  interested_in_webapp_experiences: z.boolean().default(false),
  interested_in_ai_strategy_consulting: z.boolean().default(false),
  interest_notes: z.string().optional(),
  
  // Timeline & Budget
  implementation_timeline: z.string({
    required_error: "Please select a timeline",
  }),
  budget_range: z.string({
    required_error: "Please select a budget range",
  }),
})

export type LeadFormValues = z.infer<typeof leadFormSchema>
