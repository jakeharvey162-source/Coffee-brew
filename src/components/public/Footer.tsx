import Link from 'next/link'
import { MessageCircle, MapPin, Phone, Mail, ExternalLink } from 'lucide-react'

interface FooterProps {
  settings: Record<string, string>
  footerItems: Array<{ id: string; label: string; url: string }>
}

export default function Footer({ settings, footerItems }: FooterProps) {
  const siteName = settings.site_name || 'Coffee Brew'
  const tagline = settings.site_tagline || 'Crafted with Passion'

  return (
    <footer className="bg-[#1a0a00] text-white">
      {/* Newsletter Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold font-serif text-[#c8a96e]">Stay in the loop</h3>
              <p className="text-gray-400 mt-1">Get exclusive offers, new menu items, and events.</p>
            </div>
            <form className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-72 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#c8a96e]/60 text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#c8a96e] text-[#0d0700] rounded-lg font-semibold text-sm hover:bg-[#b8995e] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#c8a96e] flex items-center justify-center">
                <span className="text-[#0d0700] font-bold text-lg font-serif">C</span>
              </div>
              <div>
                <p className="text-white font-bold text-xl font-serif">{siteName}</p>
                <p className="text-[#c8a96e] text-xs tracking-widest uppercase">{tagline}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {settings.site_description || 'Premium coffee experience crafted with passion in South Africa.'}
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {settings.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#c8a96e] hover:bg-[#c8a96e]/10 transition-colors">
                  <span className="text-xs font-bold">IG</span>
                </a>
              )}
              {settings.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#c8a96e] hover:bg-[#c8a96e]/10 transition-colors">
                  <span className="text-xs font-bold">FB</span>
                </a>
              )}
              {settings.youtube_url && (
                <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#c8a96e] hover:bg-[#c8a96e]/10 transition-colors">
                  <span className="text-xs font-bold">YT</span>
                </a>
              )}
              {settings.whatsapp_number && (
                <a href={`https://wa.me/${settings.whatsapp_number.replace(/\s+/g, '').replace('+', '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-[#25D366] hover:bg-[#25D366]/10 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Our Menu', href: '/menu' },
                { label: 'About Us', href: '/about' },
                { label: 'Our Story', href: '/story' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Events', href: '/events' },
                { label: 'Blog', href: '/blog' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#c8a96e] text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Visit Us</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Locations', href: '/locations' },
                { label: 'Reservations', href: '/reservations' },
                { label: 'Reviews', href: '/reviews' },
                { label: 'Careers', href: '/careers' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Contact', href: '/contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-[#c8a96e] text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              {settings.contact_email && (
                <li className="flex items-center gap-2 text-gray-400 text-sm">
                  <Mail className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-[#c8a96e] transition-colors">
                    {settings.contact_email}
                  </a>
                </li>
              )}
              {settings.contact_phone && (
                <li className="flex items-center gap-2 text-gray-400 text-sm">
                  <Phone className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                  <a href={`tel:${settings.contact_phone}`} className="hover:text-[#c8a96e] transition-colors">
                    {settings.contact_phone}
                  </a>
                </li>
              )}
              {settings.whatsapp_number && (
                <li className="flex items-center gap-2 text-gray-400 text-sm">
                  <MessageCircle className="w-4 h-4 text-[#c8a96e] flex-shrink-0" />
                  <a
                    href={`https://wa.me/${settings.whatsapp_number.replace(/\s+/g, '').replace('+', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#c8a96e] transition-colors"
                  >
                    {settings.whatsapp_number}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[#c8a96e] flex-shrink-0 mt-0.5" />
                <span>South Africa</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {footerItems.map(item => (
              <Link key={item.id} href={item.url} className="text-gray-500 hover:text-[#c8a96e] text-sm transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
