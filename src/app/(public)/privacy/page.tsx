import { createClient } from '@/lib/supabase/server'

export default async function PrivacyPage() {
  const supabase = await createClient()
  const { data: settings } = await supabase.from('site_settings').select('key, value')
  const s: Record<string, string> = {}
  settings?.forEach(r => { s[r.key] = typeof r.value === 'string' ? r.value.replace(/^"|"$/g, '') : JSON.stringify(r.value) })
  const content = s.privacy_policy_content || `<h2>Privacy Policy</h2><p>This privacy policy describes how ${s.site_name || 'Coffee Brew'} collects, uses, and protects your personal information when you use our website and services.</p><h3>Information We Collect</h3><p>We collect information you provide directly to us, such as when you make a reservation, contact us, or sign up for our newsletter.</p><h3>How We Use Your Information</h3><p>We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.</p><h3>Contact Us</h3><p>If you have any questions about this privacy policy, please contact us at ${s.contact_email || 'info@coffeebrew.co.za'}.</p>`
  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#0a0500]">
      <div className="bg-[#1a0a00] py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">Privacy Policy</h1>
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
