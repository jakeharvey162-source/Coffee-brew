import { createClient } from '@/lib/supabase/server'

export default async function TermsPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  const content = s.terms_content || `<h2>Terms of Service</h2><p>By using the ${s.site_name || 'Coffee Brew'} website and services, you agree to these terms.</p><h3>Use of Services</h3><p>You may use our services for lawful purposes only. You agree not to use our services in any way that violates applicable laws or regulations.</p><h3>Reservations</h3><p>Reservations are subject to availability. We reserve the right to cancel or modify reservations in exceptional circumstances.</p><h3>Contact</h3><p>For any questions, contact us at ${s.contact_email || 'info@coffeebrew.co.za'}.</p>`
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Terms of Service</h1>
        <p className="text-white/50 text-sm mt-3">Last updated: {new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-[#1a0a00] dark:prose-headings:text-white prose-a:text-[#c8a96e]"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  )
}
