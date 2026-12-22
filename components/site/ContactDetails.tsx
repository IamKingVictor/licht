'use client'
import { Camera, Mail, MapPin, MessageCircle, Phone, Clock } from 'lucide-react'
import { useStore } from '@/lib/store'
import { digits, whatsappLink } from '@/lib/format'

export default function ContactDetails() {
  const { settings: s } = useStore()
  const rows = [
    s.contact_email && { icon: Mail, label: 'Email', text: s.contact_email, href: `mailto:${s.contact_email}` },
    s.contact_phone && { icon: Phone, label: 'Phone', text: s.contact_phone, href: `tel:${digits(s.contact_phone)}` },
    digits(s.whatsapp_number).length >= 7 && { icon: MessageCircle, label: 'WhatsApp', text: s.whatsapp_number, href: whatsappLink(s.whatsapp_number) },
    s.instagram_handle && { icon: Camera, label: 'Instagram', text: s.instagram_handle, href: `https://instagram.com/${s.instagram_handle.replace('@', '')}` },
    s.location && { icon: MapPin, label: 'Location', text: s.location },
    s.opening_hours && { icon: Clock, label: 'Hours', text: s.opening_hours },
  ].filter(Boolean) as { icon: typeof Mail; label: string; text: string; href?: string }[]
  return (
    <ul className="space-y-6">
      {rows.map((r) => (
        <li key={r.label} className="flex gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-deep"><r.icon size={16} strokeWidth={1.3} /></span>
          <div><span className="label">{r.label}</span>{r.href ? <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="break-all hover:text-gold-deep">{r.text}</a> : <span>{r.text}</span>}</div>
        </li>
      ))}
    </ul>
  )
}
