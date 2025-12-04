import { LeadForm } from "@/components/LeadForm"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Video, Image as ImageIcon, MessageSquare, Layout, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                AI-Powered Videos, Visuals & Chatbots for Appliance Brands & Retailers
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Turn your product catalog into high-converting content and smart assistants – faster, smarter, and with less overhead.
              </p>
            </div>
            <div className="space-x-4">
              <Link href="#diagnostic-form">
                <Button size="lg" className="h-12 px-8">Start Your Free Marketing Diagnostic</Button>
              </Link>
              <Link href="#services">
                <Button variant="outline" size="lg" className="h-12 px-8">Learn How We Help</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-slate-900">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
             <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Services</h2>
             <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
               Comprehensive AI solutions tailored for your brand's growth.
             </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <Video className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>AI Video Studio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">Automated, high-quality video content generation at scale.</p>
                <p className="text-xs text-primary mt-2 font-medium">Ideal For: Product demos, social reels</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <ImageIcon className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Gen AI Visual Lab</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-sm text-gray-500">Stunning, brand-consistent visuals generated instantly.</p>
                 <p className="text-xs text-primary mt-2 font-medium">Ideal For: Marketing campaigns, catalogs</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Layout className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Web/App Experiences</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-sm text-gray-500">Vibe-coded, immersive digital touchpoints for your customers.</p>
                 <p className="text-xs text-primary mt-2 font-medium">Ideal For: Campaign landing pages</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <MessageSquare className="h-10 w-10 mb-2 text-primary" />
                <CardTitle>Smart Chatbots</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-sm text-gray-500">Intelligent assistants that understand your products and customers.</p>
                 <p className="text-xs text-primary mt-2 font-medium">Ideal For: 24/7 Customer Support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Who This Is For</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto">
             <div className="flex flex-col items-center text-center space-y-2">
                <div className="p-4 bg-white rounded-full shadow-sm">
                   <span className="text-2xl font-bold">🌍</span>
                </div>
                <h3 className="font-bold">Global Appliance Brands</h3>
                <p className="text-sm text-gray-500">Scale your content across regions effortlessly.</p>
             </div>
             <div className="flex flex-col items-center text-center space-y-2">
                <div className="p-4 bg-white rounded-full shadow-sm">
                   <span className="text-2xl font-bold">🏪</span>
                </div>
                <h3 className="font-bold">Local Retail Chains</h3>
                <p className="text-sm text-gray-500">Drive footfall with hyper-local digital campaigns.</p>
             </div>
             <div className="flex flex-col items-center text-center space-y-2">
                <div className="p-4 bg-white rounded-full shadow-sm">
                   <span className="text-2xl font-bold">🛒</span>
                </div>
                <h3 className="font-bold">E-commerce Sellers</h3>
                <p className="text-sm text-gray-500">Optimize product listings with AI-enhanced visuals.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-slate-900">
         <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 items-center">
               <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Choose JOeve?</h2>
                  <p className="text-gray-500 dark:text-gray-400">We combine creative expertise with cutting-edge AI to deliver results.</p>
                  <ul className="space-y-2">
                     <li className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>Launch campaigns 3x faster</span>
                     </li>
                     <li className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>Produce 5x more content with same resources</span>
                     </li>
                     <li className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>24/7 customer engagement with AI agents</span>
                     </li>
                     <li className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span>Data-driven optimization and testing</span>
                     </li>
                  </ul>
               </div>
               <div className="rounded-xl bg-slate-100 p-8 h-[300px] flex items-center justify-center">
                  <span className="text-gray-400 italic">Visual Placeholder (e.g. Dashboard or Graph)</span>
               </div>
            </div>
         </div>
      </section>

      {/* Diagnostic Form Section */}
      <section id="diagnostic-form" className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-950">
         <div className="container px-4 md:px-6 max-w-3xl">
            <div className="flex flex-col items-center space-y-4 text-center mb-8">
               <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Tell Us About Your Brand & Get a Quick Diagnostic</h2>
               <p className="text-gray-500 dark:text-gray-400">
                  We’ll analyse your branding, strategy, SEO, and social presence, then share a tailored summary and suggestions powered by JOeve Smart Solutions.
               </p>
            </div>
            
            <LeadForm />

         </div>
      </section>

      {/* Footer / Trust */}
      <footer className="w-full py-6 bg-white border-t">
         <div className="container px-4 md:px-6 flex flex-col items-center justify-center space-y-4 text-center">
            <p className="text-sm text-gray-500">
               We’ll never spam or sell your data. A JOeve consultant will review your diagnostic and reach out with tailored next steps.
            </p>
            <div className="flex items-center gap-4">
               <span className="font-bold text-lg">JOeve Smart Solutions</span>
               <span className="text-gray-300">|</span>
               <span className="text-sm text-gray-500">© 2025 All rights reserved.</span>
            </div>
         </div>
      </footer>
    </main>
  )
}
