'use client'

import { useState } from "react"
import { Lead, Diagnostic } from "@/lib/types"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Eye, Download, Search, ExternalLink, Save } from "lucide-react"
import Link from "next/link"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { createClient } from "@/lib/supabase/client"

interface LeadWithDiagnostic extends Lead {
  diagnostics: Diagnostic[]
}

interface LeadsTableProps {
  initialLeads: any[] // Supabase returns weird types sometimes, keeping it loose
}

export function LeadsTable({ initialLeads }: LeadsTableProps) {
  const [leads, setLeads] = useState<LeadWithDiagnostic[]>(initialLeads)
  const [search, setSearch] = useState("")
  const [selectedLead, setSelectedLead] = useState<LeadWithDiagnostic | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  
  // Edit State
  const [internalNotes, setInternalNotes] = useState("")
  const [priority, setPriority] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  const supabase = createClient()

  const filteredLeads = leads.filter((lead) =>
    lead.company_name.toLowerCase().includes(search.toLowerCase()) ||
    lead.name.toLowerCase().includes(search.toLowerCase()) ||
    lead.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleViewDetails = (lead: LeadWithDiagnostic) => {
    setSelectedLead(lead)
    setInternalNotes(lead.internal_notes || "")
    setPriority(lead.internal_priority || "warm")
    setIsDetailsOpen(true)
  }

  const handleSaveNotes = async () => {
    if (!selectedLead) return
    setIsSaving(true)
    
    const { error } = await supabase
      .from('leads')
      .update({ internal_notes: internalNotes, internal_priority: priority })
      .eq('id', selectedLead.id)

    if (!error) {
      // Update local state
      setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, internal_notes: internalNotes, internal_priority: priority } : l))
      alert("Saved successfully")
    } else {
      console.error("Error saving:", error)
      alert("Failed to save")
    }
    setIsSaving(false)
  }

  const downloadInternalReport = (lead: LeadWithDiagnostic) => {
    const doc = new jsPDF()
    const diag = lead.diagnostics[0] || {} as Diagnostic

    doc.setFontSize(18)
    doc.text("Internal Lead Report", 14, 20)
    
    doc.setFontSize(10)
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28)
    doc.text(`Source: ${lead.source}`, 14, 33)
    
    // Contact Info
    doc.setFontSize(14)
    doc.text("Contact Information", 14, 45)
    doc.setFontSize(10)
    doc.text(`Company: ${lead.company_name}`, 14, 52)
    doc.text(`Contact: ${lead.name} (${lead.job_title || 'N/A'})`, 14, 57)
    doc.text(`Email: ${lead.email}`, 14, 62)
    doc.text(`Phone: ${lead.phone || 'N/A'}`, 14, 67)
    doc.text(`Website: ${lead.website_url || 'N/A'}`, 14, 72)
    doc.text(`Country: ${lead.country || 'N/A'}`, 14, 77)
    
    // Internal
    doc.setFontSize(14)
    doc.text("Internal Assessment", 14, 90)
    doc.setFontSize(10)
    doc.text(`Priority: ${lead.internal_priority}`, 14, 97)
    doc.text(`Budget: ${lead.budget_range || 'N/A'}`, 14, 102)
    doc.text(`Timeline: ${lead.implementation_timeline || 'N/A'}`, 14, 107)
    
    // Internal Notes
    doc.text("Internal Notes:", 14, 115)
    const noteLines = doc.splitTextToSize(lead.internal_notes || "None", 180)
    doc.text(noteLines, 14, 120)
    
    // Diagnostic Summary
    let currentY = 120 + (noteLines.length * 5) + 10
    doc.setFontSize(14)
    doc.text("Diagnostic Overview", 14, currentY)
    
    if (diag.id) {
        autoTable(doc, {
            startY: currentY + 5,
            head: [['Category', 'Score', 'Notes']],
            body: [
              ['Branding', diag.score_branding, diag.notes_branding || ''],
              ['Strategy', diag.score_business_strategy, diag.notes_business_strategy || ''],
              ['Marketing', diag.score_marketing_plan, diag.notes_marketing_plan || ''],
              ['SEO', diag.score_seo, diag.notes_seo || ''],
              ['Social', diag.score_social_presence, diag.notes_social_presence || ''],
              ['AI Readiness', diag.score_ai_readiness, diag.notes_ai_readiness || ''],
            ],
        })
        currentY = (doc as any).lastAutoTable.finalY + 10
    } else {
        doc.setFontSize(10)
        doc.text("No diagnostic data found.", 14, currentY + 10)
        currentY += 20
    }
    
    // Pain Points & Objectives
    doc.setFontSize(14)
    doc.text("Pain Points & Objectives", 14, currentY)
    doc.setFontSize(10)
    doc.text(`Objectives: ${(lead.objectives || []).join(", ")}`, 14, currentY + 7)
    doc.text(`Pain Points: ${(lead.pain_points || []).join(", ")}`, 14, currentY + 12)
    
    const ppDescLines = doc.splitTextToSize(`Description: ${lead.pain_points_description || "N/A"}`, 180)
    doc.text(ppDescLines, 14, currentY + 19)
    
    doc.save(`Internal_Report_${lead.company_name}.pdf`)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-md border bg-white dark:bg-slate-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Objective</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id}>
                <TableCell>{new Date(lead.created_at).toLocaleDateString()}</TableCell>
                <TableCell className="font-medium">{lead.company_name}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span>{lead.name}</span>
                    <span className="text-xs text-muted-foreground">{lead.email}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={lead.internal_priority === 'hot' ? 'destructive' : lead.internal_priority === 'warm' ? 'default' : 'secondary'}>
                    {lead.internal_priority}
                  </Badge>
                </TableCell>
                <TableCell>{(lead.objectives || [])[0]}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleViewDetails(lead)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Link href={`/diagnostic/${lead.public_view_token}`} target="_blank">
                        <Button variant="ghost" size="icon">
                            <ExternalLink className="h-4 w-4" />
                        </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filteredLeads.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No leads found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Lead Details: {selectedLead?.company_name}</DialogTitle>
          </DialogHeader>
          
          {selectedLead && (
            <div className="grid gap-6 py-4">
              {/* Internal Management */}
              <div className="bg-slate-50 p-4 rounded-lg space-y-4 border">
                <h3 className="font-semibold flex items-center gap-2">Internal Management</h3>
                <div className="grid gap-4 md:grid-cols-2">
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Priority</label>
                      <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger>
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="hot">Hot</SelectItem>
                            <SelectItem value="warm">Warm</SelectItem>
                            <SelectItem value="cold">Cold</SelectItem>
                        </SelectContent>
                      </Select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Internal Notes</label>
                      <Textarea 
                        value={internalNotes} 
                        onChange={(e) => setInternalNotes(e.target.value)} 
                        placeholder="Add notes..."
                      />
                   </div>
                </div>
                <Button onClick={handleSaveNotes} disabled={isSaving} size="sm">
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                </Button>
              </div>

              {/* Basic Info */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                    <h3 className="font-semibold mb-2">Contact</h3>
                    <p className="text-sm"><strong>Name:</strong> {selectedLead.name}</p>
                    <p className="text-sm"><strong>Title:</strong> {selectedLead.job_title}</p>
                    <p className="text-sm"><strong>Email:</strong> {selectedLead.email}</p>
                    <p className="text-sm"><strong>Phone:</strong> {selectedLead.phone}</p>
                    <p className="text-sm"><strong>Location:</strong> {selectedLead.country}</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Company</h3>
                    <p className="text-sm"><strong>Type:</strong> {selectedLead.company_type}</p>
                    <p className="text-sm"><strong>Website:</strong> <a href={selectedLead.website_url || '#'} target="_blank" className="text-blue-600 hover:underline">{selectedLead.website_url}</a></p>
                    <p className="text-sm"><strong>Market:</strong> {selectedLead.primary_market_focus}</p>
                    {selectedLead.business_card_url && (
                        <div className="mt-2">
                            <a href={selectedLead.business_card_url} target="_blank" className="text-xs text-blue-600 hover:underline flex items-center">
                                <Download className="mr-1 h-3 w-3" /> View Business Card
                            </a>
                        </div>
                    )}
                </div>
              </div>

              {/* Deep Dive */}
              <div>
                 <h3 className="font-semibold mb-2">Needs & Objectives</h3>
                 <div className="space-y-2 text-sm">
                    <p><strong>Objectives:</strong> {(selectedLead.objectives || []).join(", ")}</p>
                    <p><strong>Pain Points:</strong> {(selectedLead.pain_points || []).join(", ")}</p>
                    <p><strong>Timeline:</strong> {selectedLead.implementation_timeline}</p>
                    <p><strong>Budget:</strong> {selectedLead.budget_range}</p>
                    <p className="mt-2 p-2 bg-slate-50 rounded text-muted-foreground italic">
                        "{selectedLead.pain_points_description}"
                    </p>
                 </div>
              </div>
            </div>
          )}

          <DialogFooter className="sm:justify-between">
            <Button variant="secondary" onClick={() => setIsDetailsOpen(false)}>Close</Button>
            <Button onClick={() => selectedLead && downloadInternalReport(selectedLead)}>
                <Download className="mr-2 h-4 w-4" />
                Download Internal Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
