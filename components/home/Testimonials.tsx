'use client'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { api } from '@/lib/db'
import type { Review } from '@/lib/types'
import { Stars } from '@/components/ui/bits'

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => { api.listReviews(undefined, 8).then((r) => r.ok && setReviews(r.data)) }, [])
  useEffect(() => {
    if (paused || reviews.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % reviews.length), 7000)
    return () => clearInterval(t)
  }, [paused, reviews.length])

  if (!reviews.length) return null
  const r = reviews[i % reviews.length]
  return (
    <section className="border-t border-espresso/10 bg-champagne/50 py-24 lg:py-32" aria-label="Customer reviews" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-site max-w-4xl text-center">
        <span className="eyebrow">Kind Words</span>
        <div key={r.id} className="mt-8 animate-fadeIn">
          <Stars value={r.rating} size={18} />
          <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-balance sm:text-4xl">“{r.body}”</blockquote>
          <p className="mt-8 text-[11px] uppercase tracking-[0.32em]">{r.name}</p>
          {r.label && <p className="mt-1 text-xs text-[#7a6754]">{r.label}</p>}
        </div>
        {reviews.length > 1 && (
          <div className="mt-10 flex items-center justify-center gap-6">
            <button aria-label="Previous review" onClick={() => setI((i - 1 + reviews.length) % reviews.length)} className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 hover:border-espresso"><ChevronLeft size={16} strokeWidth={1.3} /></button>
            <div className="flex gap-2">{reviews.map((x, n) => <button key={x.id} aria-label={`Review ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? 'w-6 bg-gold-deep' : 'w-1.5 bg-espresso/25'}`} />)}</div>
            <button aria-label="Next review" onClick={() => setI((i + 1) % reviews.length)} className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 hover:border-espresso"><ChevronRight size={16} strokeWidth={1.3} /></button>
          </div>
        )}
      </div>
    </section>
  )
}
