import { LeadFormValues } from "./schemas"

export interface DiagnosticResult {
  scores: {
    branding: number
    business_strategy: number
    marketing_plan: number
    seo: number
    social_presence: number
    content_velocity: number
    ai_readiness: number
  }
  notes: {
    summary_overall: string
    notes_branding: string
    notes_business_strategy: string
    notes_marketing_plan: string
    notes_seo: string
    notes_social_presence: string
    notes_ai_readiness: string
    recommended_services: string
  }
}

export function computeDiagnostic(data: LeadFormValues): DiagnosticResult {
  const scores = {
    branding: 5,
    business_strategy: 5,
    marketing_plan: 5,
    seo: 5,
    social_presence: 5,
    content_velocity: 5,
    ai_readiness: 5,
  }

  const notes = {
    summary_overall: "",
    notes_branding: "",
    notes_business_strategy: "",
    notes_marketing_plan: "",
    notes_seo: "",
    notes_social_presence: "",
    notes_ai_readiness: "",
    recommended_services: "",
  }

  // --- SCORING LOGIC ---

  // SEO Score
  if (!data.website_url || data.website_url.length < 5) {
    scores.seo = 2
    notes.notes_seo = "We couldn't find a website URL. A strong digital presence starts with a discoverable website."
  } else {
    scores.seo = 7 // Assume decent baseline if they have a site
    notes.notes_seo = "You have a website, which is a great start. We recommend an audit to ensure it's optimized for search engines."
  }

  // Content Velocity
  if (data.pain_points.includes("not_enough_quality_content") || data.pain_points.includes("slow_creative_turnaround")) {
    scores.content_velocity = 3
    notes.notes_branding += " You mentioned challenges with content production speed and quality."
  } else {
    scores.content_velocity = 7
  }

  // Social Presence
  // In a real app, we might scrape their social links. Here we infer from objectives/pain points.
  if (data.objectives.includes("improve_brand_awareness")) {
    scores.social_presence = 5 // Neutral/Average
    notes.notes_social_presence = "Building brand awareness is a key objective. Consistent social content is crucial here."
  }

  // AI Readiness
  let aiInterestCount = 0
  if (data.interested_in_ai_video) aiInterestCount++
  if (data.interested_in_ai_visuals) aiInterestCount++
  if (data.interested_in_smart_chatbot) aiInterestCount++
  if (data.interested_in_webapp_experiences) aiInterestCount++
  if (data.interested_in_ai_strategy_consulting) aiInterestCount++

  if (aiInterestCount >= 3) {
    scores.ai_readiness = 8
    notes.notes_ai_readiness = "You show a strong interest in multiple AI solutions, indicating high readiness for transformation."
  } else if (aiInterestCount > 0) {
    scores.ai_readiness = 6
    notes.notes_ai_readiness = "You're exploring AI solutions. Starting with a pilot project is a good way to test impact."
  } else {
    scores.ai_readiness = 4
    notes.notes_ai_readiness = "You haven't selected specific AI interests yet. We can help identify the best starting point."
  }

  // Strategy & Planning
  if (data.objectives.length > 3) {
    scores.business_strategy = 6
    notes.notes_business_strategy = "You have multiple clear objectives, which suggests a defined strategy."
  } else {
    scores.business_strategy = 4
    notes.notes_business_strategy = "Defining fewer, more focused objectives might help streamline your strategy."
  }

  // --- NOTES GENERATION ---

  notes.summary_overall = `Based on your profile as a ${data.company_type.replace('_', ' ')} in ${data.country}, we see significant opportunities to leverage AI for ${data.objectives[0].replace(/_/g, ' ')}.`
  
  // Recommended Services
  const services = []
  if (data.interested_in_ai_video || scores.content_velocity < 5) services.push("AI Video Studio")
  if (data.interested_in_ai_visuals) services.push("Gen AI Visual Lab")
  if (data.interested_in_smart_chatbot || data.pain_points.includes("repetitive_customer_queries")) services.push("Intelligent Smart Chatbots")
  if (data.interested_in_webapp_experiences) services.push("Vibe-Coded Web/App Experiences")
  
  if (services.length === 0) services.push("AI Strategy Consulting")
  
  notes.recommended_services = `We recommend exploring: ${services.join(", ")}.`

  // Fill in empty notes with defaults
  if (!notes.notes_branding) notes.notes_branding = "Your brand identity is the foundation of your market presence."
  if (!notes.notes_business_strategy) notes.notes_business_strategy = "Aligning AI initiatives with business goals ensures ROI."
  if (!notes.notes_marketing_plan) notes.notes_marketing_plan = "A data-driven marketing plan allows for agile adjustments."
  if (!notes.notes_seo) notes.notes_seo = "SEO is a long-term game; consistent technical and content updates are key."
  if (!notes.notes_social_presence) notes.notes_social_presence = "Engaging with your audience on social platforms builds trust and loyalty."

  return { scores, notes }
}
