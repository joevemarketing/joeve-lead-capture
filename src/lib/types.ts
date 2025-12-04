export interface Lead {
  id: string
  created_at: string
  source: string
  name: string
  job_title: string | null
  email: string
  phone: string | null
  company_name: string
  company_type: string | null
  country: string | null
  website_url: string | null
  website_profile_info: string | null
  business_card_url: string | null
  main_product_categories: string[] | null
  primary_market_focus: string | null
  objectives: string[] | null
  objectives_other: string | null
  pain_points: string[] | null
  pain_points_description: string | null
  interested_in_ai_video: boolean
  interested_in_ai_visuals: boolean
  interested_in_smart_chatbot: boolean
  interested_in_webapp_experiences: boolean
  interested_in_ai_strategy_consulting: boolean
  interest_notes: string | null
  implementation_timeline: string | null
  budget_range: string | null
  internal_priority: string
  internal_notes: string | null
  public_view_token: string
}

export interface Diagnostic {
  id: string
  lead_id: string
  created_at: string
  score_branding: number
  score_business_strategy: number
  score_marketing_plan: number
  score_seo: number
  score_social_presence: number
  score_content_velocity: number
  score_ai_readiness: number
  summary_overall: string | null
  notes_branding: string | null
  notes_business_strategy: string | null
  notes_marketing_plan: string | null
  notes_seo: string | null
  notes_social_presence: string | null
  notes_ai_readiness: string | null
  recommended_services: string | null
  pdf_generated_url: string | null
}
