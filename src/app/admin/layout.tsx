import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AdminLogoutButton } from '@/components/AdminLogoutButton'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="bg-white dark:bg-slate-900 border-b px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-6">
          <Link href="/admin/leads" className="font-bold text-xl">JOeve Admin</Link>
          <nav className="flex gap-4 text-sm font-medium">
            <Link href="/admin/leads" className="hover:text-primary">Leads</Link>
            <Link href="/admin/export" className="hover:text-primary">Export</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">{user.email}</span>
          <AdminLogoutButton />
        </div>
      </header>
      <main className="p-6">
        {children}
      </main>
    </div>
  )
}
