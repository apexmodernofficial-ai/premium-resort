import Link from 'next/link'
import { MapPin, Phone, Mail, Globe, MessageCircle, Share2 } from 'lucide-react'
import { RESORT_NAME } from '@/lib/utils'
import NewsletterForm from '@/components/ui/NewsletterForm'

const footerLinks = {
  explore: [
    { href: '/rooms', label: 'Rooms & Villas' },
    { href: '/amenities', label: 'Amenities & Dining' },
    { href: '/gallery', label: 'Photo Gallery' },
    { href: '/contact', label: 'Contact Us' },
  ],
  info: [
    { href: '#', label: 'About Azure Haven' },
    { href: '#', label: 'Location & Directions' },
    { href: '#', label: 'Sustainability' },
    { href: '#', label: 'Careers' },
  ],
  support: [
    { href: '#', label: 'Booking Policy' },
    { href: '#', label: 'Cancellation Policy' },
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold text-white tracking-tight">
              <span className="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                {RESORT_NAME}
              </span>
            </Link>
            <p className="mt-4 text-gray-400 leading-relaxed max-w-sm">
              Where paradise meets luxury. Experience unparalleled tropical elegance
              in our overwater villas, world-class dining, and award-winning spa.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Social media">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Social media">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Social media">
                <Share2 size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Information</h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-primary-light mt-0.5 shrink-0" />
            <div>
              <p className="text-white font-medium text-sm">Address</p>
              <p className="text-gray-400 text-sm">North Male Atoll, Maldives</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="text-primary-light mt-0.5 shrink-0" />
            <div>
              <p className="text-white font-medium text-sm">Phone</p>
              <p className="text-gray-400 text-sm">+960 123 4567</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-primary-light mt-0.5 shrink-0" />
            <div>
              <p className="text-white font-medium text-sm">Email</p>
              <p className="text-gray-400 text-sm">reservations@azurehaven.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <NewsletterForm />
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {RESORT_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
