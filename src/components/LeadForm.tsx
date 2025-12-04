'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { leadFormSchema, LeadFormValues } from "@/lib/schemas"
import { submitLeadForm } from "@/app/actions"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Upload } from "lucide-react"

export function LeadForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company_name: "",
      country: "",
      website_url: "",
      main_product_categories: [],
      objectives: [],
      pain_points: [],
      interested_in_ai_video: false,
      interested_in_ai_visuals: false,
      interested_in_smart_chatbot: false,
      interested_in_webapp_experiences: false,
      interested_in_ai_strategy_consulting: false,
    },
  })

  const supabase = createClient()

  async function onSubmit(data: LeadFormValues) {
    setIsSubmitting(true)
    let business_card_url = ""

    try {
      if (file) {
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('business_cards')
          .upload(fileName, file)

        if (uploadError) {
          console.error("Upload error:", uploadError)
          // Continue without file or show error? We'll continue for now.
        } else if (uploadData) {
           // Get public URL
           const { data: { publicUrl } } = supabase.storage.from('business_cards').getPublicUrl(fileName)
           business_card_url = publicUrl
        }
      }

      await submitLeadForm({ ...data, business_card_url })
      
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Contact & Company */}
        <Card>
          <CardHeader>
            <CardTitle>Contact & Company</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="job_title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Job Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Marketing Director" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="john@company.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 234 567 890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Acme Corp" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="global_brand">Global Brand</SelectItem>
                      <SelectItem value="local_retail_chain">Local Retail Chain</SelectItem>
                      <SelectItem value="distributor">Distributor</SelectItem>
                      <SelectItem value="ecommerce_seller">E-commerce Seller</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="Malaysia" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="website_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Website URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="col-span-2">
              <FormField
                control={form.control}
                name="website_profile_info"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Background</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Tell us briefly about your brand..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="col-span-2">
               <FormItem>
                  <FormLabel>Business Card / Visual (Optional)</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-4">
                        <Input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                            className="cursor-pointer"
                        />
                    </div>
                  </FormControl>
                  <FormDescription>Upload a JPG/PNG of your business card.</FormDescription>
               </FormItem>
            </div>
          </CardContent>
        </Card>

        {/* Business Profile & Focus */}
        <Card>
          <CardHeader>
             <CardTitle>Business Profile & Focus</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
             <FormField
              control={form.control}
              name="main_product_categories"
              render={() => (
                <FormItem>
                  <FormLabel className="mb-4 block">Main Product Categories</FormLabel>
                  {['TV & Audio', 'Kitchen Appliances', 'Home Cleaning', 'Personal Care', 'Smart Home', 'Other'].map((item) => (
                    <FormField
                      key={item}
                      control={form.control}
                      name="main_product_categories"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={item}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(item)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, item])
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) => value !== item
                                        )
                                      )
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {item}
                            </FormLabel>
                          </FormItem>
                        )
                      }}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="primary_market_focus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Primary Market Focus</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select market" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Malaysia">Malaysia</SelectItem>
                      <SelectItem value="SEA">SEA</SelectItem>
                      <SelectItem value="Global">Global</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Objectives & Pain Points */}
        <Card>
            <CardHeader>
                <CardTitle>Objectives & Challenges</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                 <FormField
                    control={form.control}
                    name="objectives"
                    render={() => (
                        <FormItem>
                        <FormLabel className="mb-4 block">Key Objectives</FormLabel>
                        {[
                            {id: 'increase_retail_footfall', label: 'Increase Retail Footfall'},
                            {id: 'boost_online_sales', label: 'Boost Online Sales'},
                            {id: 'improve_brand_awareness', label: 'Improve Brand Awareness'},
                            {id: 'launch_new_product_line', label: 'Launch New Product Line'},
                            {id: 'reduce_customer_service_workload', label: 'Reduce CS Workload'},
                            {id: 'improve_content_output', label: 'Improve Content Output'},
                        ].map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="objectives"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...field.value, item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    {item.label}
                                    </FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                <FormField
                    control={form.control}
                    name="pain_points"
                    render={() => (
                        <FormItem>
                        <FormLabel className="mb-4 block">Biggest Challenges</FormLabel>
                        {[
                            {id: 'not_enough_quality_content', label: 'Not enough quality content'},
                            {id: 'slow_creative_turnaround', label: 'Slow creative turnaround'},
                            {id: 'difficulty_localising_global_assets', label: 'Localising global assets'},
                            {id: 'repetitive_customer_queries', label: 'Repetitive customer queries'},
                            {id: 'no_smart_use_of_data', label: 'No smart use of data'},
                        ].map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="pain_points"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...field.value, item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    {item.label}
                                    </FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                        <FormMessage />
                        </FormItem>
                    )}
                    />
            </CardContent>
        </Card>

        {/* AI Solution Interests */}
        <Card>
            <CardHeader>
                <CardTitle>AI Solution Interests</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="interested_in_ai_video"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>AI Video Studio</FormLabel>
                                <FormDescription>Automated, high-quality video content.</FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interested_in_ai_visuals"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Gen AI Visual Lab</FormLabel>
                                <FormDescription>Stunning visuals on demand.</FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="interested_in_smart_chatbot"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Smart Chatbots</FormLabel>
                                <FormDescription>24/7 customer engagement.</FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="interested_in_webapp_experiences"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Web/App Experiences</FormLabel>
                                <FormDescription>Interactive digital touchpoints.</FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interested_in_ai_strategy_consulting"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>AI Strategy Consulting</FormLabel>
                                <FormDescription>Expert guidance on AI adoption.</FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                </div>
                 <FormField
                control={form.control}
                name="interest_notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Specific Ideas or Expectations</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any specific ideas..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
        </Card>

        {/* Timeline & Budget */}
        <Card>
             <CardHeader>
                <CardTitle>Timeline & Budget</CardTitle>
             </CardHeader>
             <CardContent className="grid gap-6 md:grid-cols-2">
                <FormField
              control={form.control}
              name="implementation_timeline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Implementation Timeline</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="1-3 months">1-3 months</SelectItem>
                      <SelectItem value="3-6 months">3-6 months</SelectItem>
                      <SelectItem value="6-12 months">6-12 months</SelectItem>
                      <SelectItem value="exploring">Just exploring</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="budget_range"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget Range</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="under_20k">Under $20k</SelectItem>
                      <SelectItem value="20-50k">$20k - $50k</SelectItem>
                      <SelectItem value="above_50k">Above $50k</SelectItem>
                      <SelectItem value="undisclosed">Undisclosed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             </CardContent>
        </Card>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Diagnostic...
            </>
          ) : (
            "Generate My Diagnostic"
          )}
        </Button>
      </form>
    </Form>
  )
}
