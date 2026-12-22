import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/ui/bits'
import { Reveal } from '@/components/ui/site'
import { OCCASIONS } from '@/lib/content'

export const metadata: Metadata = { title: 'Events & occasions', description: 'Souvenirs and gifts for weddings, birthdays, anniversaries, baby showers, christenings, graduations and corporate events.' }

export default function EventsPage() {
  return (
    <>
      <PageHero eyebrow="Events & Occasions" title="For the moments" em="worth keeping." text="From intimate milestones to celebrations of hundreds, we compose souvenirs that carry the feeling of the day." />
      <section className="container-site grid gap-x-6 gap-y-14 py-20 sm:grid-cols-2 lg:grid-cols-3 lg:py-28">
        {OCCASIONS.map((o, i) => (
          <Reveal key={o.id} delay={(i % 3) * 90}>
            <article id={o.id} className="group block scroll-mt-32">
              <div className="relative aspect-[4/5] overflow-hidden bg-champagne"><Image src={o.image} alt={o.title} fill sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-105" /></div>
              <span className="mt-5 block text-[10px] tracking-[0.32em] text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-1 font-serif text-3xl">{o.title}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#53402f]">{o.text}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={o.category ? `/shop?category=${o.category}` : '/shop'} className="link-underline">Explore gifts <ArrowRight size={13} /></Link>
                <Link href={`/quote?type=${encodeURIComponent(o.id)}`} className="link-underline">Request a quote</Link>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
      <section className="border-t border-espresso/10 bg-champagne/40 py-20 text-center">
        <h2 className="display-md">Planning for a crowd?</h2>
        <p className="lede mx-auto mt-4 max-w-lg">We produce consistent, beautifully finished souvenirs from 20 to 500+ pieces.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"><Link href="/quote" className="btn-dark">Request a Quote</Link><Link href="/quote?tab=booking" className="link-underline">Book a consultation</Link></div>
      </section>
    </>
  )
}
