'use client'
import Link from 'next/link'
import { Camera, Share2, MessageCircle, Music2 } from 'lucide-react'
import NewsletterForm from './NewsletterForm'
import { useStore } from '@/lib/store'
import { digits, whatsappLink } from '@/lib/format'
import Logo from './Logo'
import { Ornament } from '@/components/ui/site'

const cols = [
  { title: 'Shop', links: [['All Products', '/shop'], ['Home Appliances', '/shop?category=home-appliances'], ['Phone & Tech Accessories', '/shop?category=tech-accessories'], ['Gifts & Lifestyle', '/shop?category=gifts-lifestyle'], ['Gift Boxes', '/gift-boxes'], ['New Arrivals', '/shop?sort=newest']] },
  { title: 'Information', links: [['About Us', '/about'], ['Events & Occasions', '/events'], ['FAQ', '/faq'], ['Track an Order', '/track-order'], ['Contact Us', '/contact'], ['Delivery Information', '/policies/delivery'], ['Returns & Refunds', '/policies/returns']] },
  { title: 'Business', links: [['Corporate Gifts', '/corporate-gifts'], ['Bulk & Event Orders', '/quote?type=bulk'], ['Request a Quote', '/quote'], ['Custom Commissions', '/quote?type=custom'], ['Book a Consultation', '/quote?tab=booking']] },
]

export default function Footer() {
  const { settings } = useStore()
  const handle = settings.instagram_handle.replace('@', '')
  const linkCls = 'transition-colors hover:text-ivory'
  return (
    <footer className="bg-cocoa text-champagne/80">
      <div className="container-site grid gap-10 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo dark markClassName="h-16" />
          <p className="mt-6 font-serif text-2xl italic leading-snug text-ivory">Every moment deserves a signature.</p>
          <p className="mt-6 text-sm leading-relaxed">Letters on new collections, studio notes and occasional private offers.</p>
          <div className="mt-4"><NewsletterForm dark /></div>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="mb-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.32em] text-gold-soft">{c.title}</h3>
              <ul className="space-y-2 text-sm">{c.links.map(([label, href]) => <li key={label}><Link className={linkCls} href={href}>{label}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-3 font-sans text-[10.5px] font-medium uppercase tracking-[0.32em] text-gold-soft">Contact</h3>
            <address className="space-y-2 text-sm not-italic">
              {settings.contact_phone && <a className={`block ${linkCls}`} href={`tel:${digits(settings.contact_phone)}`}>{settings.contact_phone}</a>}
              {settings.contact_email && <a className={`block break-all ${linkCls}`} href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>}
              {settings.location && <p>{settings.location}</p>}
            </address>
            <div className="mt-5 flex items-center gap-4 text-champagne">
              <a href={`https://instagram.com/${handle}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={linkCls}><Camera size={17} strokeWidth={1.4} /></a>
              {settings.facebook_url && <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={linkCls}><Share2 size={17} strokeWidth={1.4} /></a>}
              {settings.tiktok_url && <a href={settings.tiktok_url} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={linkCls}><Music2 size={17} strokeWidth={1.4} /></a>}
              {digits(settings.whatsapp_number).length >= 7 && <a href={whatsappLink(settings.whatsapp_number)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={linkCls}><MessageCircle size={17} strokeWidth={1.4} /></a>}
            </div>
          </div>
        </div>
      </div>
      <Ornament className="opacity-60" />
      <div className="container-site flex flex-col gap-5 py-8 text-xs text-champagne/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} LICHT Signature Souvenirs. All rights reserved. <span className="text-champagne/40">·</span> Made in Loveworld</p>
        <div className="flex items-center gap-3">
          <Link href="/policies/privacy" className="hover:text-ivory">Privacy Policy</Link>
          <span className="text-champagne/40">-</span>
          <Link href="/policies/terms" className="hover:text-ivory">Terms and Conditions</Link>
        </div>
      </div>
    </footer>
  )
}
