import { createAdminClient } from "@/lib/supabase/admin"
import { DiagnosticView } from "@/components/DiagnosticView"
import { notFound } from "next/navigation"

interface PageProps {
  params: {
    token: string
  }
}

export default async function DiagnosticPage({ params }: PageProps) {
  const supabase = createAdminClient()
  
  // 1. Fetch Lead
  const { data: lead, error: leadError } = await supabase
    .from('leads')
    .select('*')
    .eq('public_view_token', params.token)
    .single()

  if (leadError || !lead) {
    console.error("Lead fetch error:", leadError)
    notFound()
  }

  // 2. Fetch Diagnostic
  const { data: diagnostic, error: diagError } = await supabase
    .from('diagnostics')
    .select('*')
    .eq('lead_id', lead.id)
    .single()

  if (diagError || !diagnostic) {
    console.error("Diagnostic fetch error:", diagError)
    return <div>Diagnostic data not found. Please contact support.</div>
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12">
      <div className="container max-w-5xl px-4 md:px-6">
         <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight">Diagnostic Report</h1>
            <p className="text-muted-foreground">Detailed analysis and recommendations for your brand.</p>
         </div>
         <DiagnosticView lead={lead} diagnostic={diagnostic} />
      </div>
    </div>
  )
}
