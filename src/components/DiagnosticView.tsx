'use client'

import { Lead, Diagnostic } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Download, Share2, Phone, MessageCircle } from "lucide-react"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

interface DiagnosticViewProps {
  lead: Lead
  diagnostic: Diagnostic
}

export function DiagnosticView({ lead, diagnostic }: DiagnosticViewProps) {

  const downloadPDF = () => {
    const doc = new jsPDF()
    
    // Header
    doc.setFontSize(20)
    doc.text("JOeve Smart Solutions", 14, 20)
    doc.setFontSize(12)
    doc.text("Marketing & AI Readiness Diagnostic", 14, 28)
    
    // Meta
    doc.setFontSize(10)
    doc.text(`Prepared for: ${lead.company_name}`, 14, 40)
    doc.text(`Date: ${new Date(diagnostic.created_at).toLocaleDateString()}`, 14, 45)
    
    // Summary
    doc.setFontSize(14)
    doc.text("Executive Summary", 14, 55)
    doc.setFontSize(10)
    const summaryLines = doc.splitTextToSize(diagnostic.summary_overall || "", 180)
    doc.text(summaryLines, 14, 62)
    
    // Scores Table
    const startY = 80 + (summaryLines.length * 5)
    
    autoTable(doc, {
      startY: startY,
      head: [['Category', 'Score (1-10)', 'Notes']],
      body: [
        ['Branding', diagnostic.score_branding, diagnostic.notes_branding || ''],
        ['Business Strategy', diagnostic.score_business_strategy, diagnostic.notes_business_strategy || ''],
        ['Marketing Plan', diagnostic.score_marketing_plan, diagnostic.notes_marketing_plan || ''],
        ['SEO', diagnostic.score_seo, diagnostic.notes_seo || ''],
        ['Social Presence', diagnostic.score_social_presence, diagnostic.notes_social_presence || ''],
        ['Content Velocity', diagnostic.score_content_velocity, "Based on pain points & needs"],
        ['AI Readiness', diagnostic.score_ai_readiness, diagnostic.notes_ai_readiness || ''],
      ],
    })
    
    // Recommended Services
    const finalY = (doc as any).lastAutoTable.finalY + 10
    doc.setFontSize(14)
    doc.text("Recommended Services", 14, finalY)
    doc.setFontSize(10)
    const recLines = doc.splitTextToSize(diagnostic.recommended_services || "", 180)
    doc.text(recLines, 14, finalY + 7)
    
    // CTA
    const ctaY = finalY + 25
    doc.setDrawColor(0, 0, 0)
    doc.rect(14, ctaY, 180, 40)
    doc.setFontSize(12)
    doc.text("Ready to turn this diagnostic into action?", 20, ctaY + 10)
    doc.setFontSize(10)
    doc.text("Contact Thomas Tan (Gen AI Consultant)", 20, ctaY + 20)
    doc.text("WhatsApp: https://wa.me/601655728", 20, ctaY + 30)
    
    doc.save(`${lead.company_name.replace(/\s+/g, '_')}_Diagnostic.pdf`)
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    alert("Link copied to clipboard!")
  }

  return (
    <div className="space-y-8">
      {/* Overview Card */}
      <Card className="border-t-4 border-t-primary">
        <CardHeader>
          <CardTitle className="text-2xl">Brand Diagnostic for {lead.company_name}</CardTitle>
          <p className="text-sm text-muted-foreground">Generated on {new Date(diagnostic.created_at).toLocaleDateString()}</p>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed">{diagnostic.summary_overall}</p>
        </CardContent>
      </Card>

      {/* Score Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Branding", score: diagnostic.score_branding },
          { label: "Strategy", score: diagnostic.score_business_strategy },
          { label: "Marketing", score: diagnostic.score_marketing_plan },
          { label: "SEO", score: diagnostic.score_seo },
          { label: "Social", score: diagnostic.score_social_presence },
          { label: "Content", score: diagnostic.score_content_velocity },
          { label: "AI Readiness", score: diagnostic.score_ai_readiness },
        ].map((item) => (
          <Card key={item.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{item.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.score}/10</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Analysis</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold mb-2">Branding & Strategy</h3>
            <p className="text-sm text-muted-foreground mb-4">{diagnostic.notes_branding}</p>
            <p className="text-sm text-muted-foreground">{diagnostic.notes_business_strategy}</p>
          </div>
          <div>
             <h3 className="font-semibold mb-2">Digital Presence (SEO & Social)</h3>
             <p className="text-sm text-muted-foreground mb-4">{diagnostic.notes_seo}</p>
             <p className="text-sm text-muted-foreground">{diagnostic.notes_social_presence}</p>
          </div>
          <div className="md:col-span-2">
             <h3 className="font-semibold mb-2">AI Readiness & Recommendations</h3>
             <p className="text-sm text-muted-foreground mb-4">{diagnostic.notes_ai_readiness}</p>
             <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-md border">
                <span className="font-medium text-primary">We Recommend: </span>
                <span className="text-sm">{diagnostic.recommended_services}</span>
             </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button size="lg" onClick={downloadPDF}>
          <Download className="mr-2 h-4 w-4" />
          Download PDF Report
        </Button>
        <Button variant="outline" size="lg" onClick={copyLink}>
          <Share2 className="mr-2 h-4 w-4" />
          Share Diagnostic Link
        </Button>
      </div>

      {/* JOeve CTA */}
      <div className="mt-12 rounded-xl bg-primary text-primary-foreground p-8 text-center">
         <h2 className="text-2xl font-bold mb-4">Ready to turn this diagnostic into action?</h2>
         <p className="mb-6 max-w-2xl mx-auto">
            We turn diagnostics into action – videos, visuals, web experiences & smart chatbots tailored to your brand.
         </p>
         <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex items-center gap-2">
               <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="font-bold">TT</span>
               </div>
               <div className="text-left">
                  <p className="text-sm font-medium">Thomas Tan</p>
                  <p className="text-xs opacity-80">Gen AI Consultant</p>
               </div>
            </div>
            <Button variant="secondary" asChild>
               <a href="https://wa.me/601655728" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat on WhatsApp
               </a>
            </Button>
         </div>
      </div>
    </div>
  )
}
