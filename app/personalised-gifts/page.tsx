import { Suspense } from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero, SectionHead } from '@/components/ui/bits'
import { Reveal } from '@/components/ui/site'
import ShopView from '@/components/shop/ShopView'
import { COPY, PERSONALISE_OPTIONS } from '@/lib/content'
import { SITE_IMAGES } from '@/lib/siteImages'

export const metadata: Metadata = { title: 'Personalised gifts', description: 'Personalise souvenirs with names, dates, initials, messages, logos and event details.' }

export default function PersonalisedPage() {
  return (
    <>
      <PageHero eyebrow="Personalised Gifting" title={COPY.personalised.heading} text={COPY.personalised.body} image={SITE_IMAGES.personalised} imageAlt="Personalised gifts">
        <ul className="flex w-full flex-wrap gap-2">{PERSONALISE_OPTIONS.map((o) => <li key={o} className="border border-espresso/15 bg-ivory/70 px-4 py-2 font-serif text-lg italic">{o}</li>)}</ul>
        <a href="#shop" className="btn-dark">Create Something Personal</a>
      </PageHero>
      <section id="shop" className="container-site scroll-mt-28 py-24">
        <SectionHead eyebrow="Ready to personalise" title="Pieces that carry" em="your details" center />
        <Suspense fallback={null}><ShopView fixedCategory="personalised-gifts" hideFilters /></Suspense>
      </section>
      <section className="scroll-mt-28 border-t border-espresso/10 bg-champagne/40 py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <span className="eyebrow">Custom Commissions</span>
            <h2 className="display-md mt-4">Have something completely bespoke in mind?</h2>
            <p className="lede mt-6">Share your idea — a custom design, a special material, an unusual quantity — and our studio will advise on what&apos;s possible, timing and cost.</p>
            <Link href="/quote?type=custom" className="btn-dark mt-8">Send my idea</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
