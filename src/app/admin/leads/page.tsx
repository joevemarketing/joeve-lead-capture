import { createClient } from '@/lib/supabase/server'
import { LeadsTable } from '@/components/LeadsTable'

export const dynamic = 'force-dynamic'

export default async function AdminLeadsPage() {
  const supabase = createClient()
  
  const { data: leads, error } = await supabase
    .from('leads')
    .select('*, diagnostics(*)')
    .order('created_at', { ascending: false })

  if (error) {
    console.error("Error fetching leads:", error)
    return <div>Error loading leads</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Leads Management</h1>
      </div>
      <LeadsTable initialLeads={leads || []} />
    </div>
  )
}
