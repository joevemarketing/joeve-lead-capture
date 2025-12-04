'use server'

import { createClient } from "@/lib/supabase/server"
import { leadFormSchema, LeadFormValues } from "@/lib/schemas"
import { computeDiagnostic } from "@/lib/diagnostic"
import { redirect } from "next/navigation"

export async function submitLeadForm(data: LeadFormValues & { business_card_url?: string }) {
  // 1. Validate data (double check on server)
  const parsed = leadFormSchema.safeParse(data)
  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = createClient()

  // 2. Compute Diagnostic
  const { scores, notes } = computeDiagnostic(data)

  // 3. Insert Lead
  const { data: lead, error: leadError } = await supabase
    .from('leads')
    .insert({
      ...data,
      // Ensure arrays are handled correctly if needed, usually supabase-js handles array of strings fine
    })
    .select('id, public_view_token')
    .single()

  if (leadError) {
    console.error("Error inserting lead:", leadError)
    return { error: "Failed to save lead information" }
  }

  // 4. Insert Diagnostic
  const { error: diagError } = await supabase
    .from('diagnostics')
    .insert({
      lead_id: lead.id,
      ...scores,
      ...notes,
    })

  if (diagError) {
    console.error("Error inserting diagnostic:", diagError)
    // Non-fatal, but good to know. We could delete the lead or retry.
  }

  // 5. Redirect to Diagnostic Page
  redirect(`/diagnostic/${lead.public_view_token}`)
}
