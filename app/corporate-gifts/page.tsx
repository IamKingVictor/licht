import { Suspense } from 'react'
import type { Metadata } from 'next'
import { PageHero, SectionHead } from '@/components/ui/bits'
import { Reveal } from '@/components/ui/site'
import ShopView from '@/components/shop/ShopView'
import QuoteForm from '@/components/forms/QuoteForm'
import { COPY, CORPORATE_POINTS } from '@/lib/content'
import { SITE_IMAGES } from '@/lib/siteImages'

export const metadata: Metadata = { title: 'Corporate gifts', description: COPY.corporate.body.slice(0, 155) }

export default function CorporatePage() {
  return (
    <>
      <PageHero eyebrow="Corporate Gifting" title={COPY.corporate.heading} text={COPY.corporate.body} image={SITE_IMAGES.corporate} imageAlt="A business meeting">
        <ul className="w-full space-y-3">{CORPORATE_POINTS.map((p) => <li key={p} className="flex items-center gap-3 text-sm"><span className="h-px w-6 bg-gold" />{p}</li>)}</ul>
        <a href="#quote" className="btn-dark">Request a Corporate Quote</a>
      </PageHero>
      <section className="container-site py-24">
        <SectionHead eyebrow="Client favourites" title="Corporate" em="pieces" center action={{ href: '/shop?category=corporate-gifts', label: 'View all' }} />
        <Suspense fallback={null}><ShopView fixedCategory="corporate-gifts" hideFilters /></Suspense>
      </section>
      <section id="quote" className="scroll-mt-28 border-t border-espresso/10 bg-champagne/40 py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <span className="eyebrow">Request a Quote</span>
            <h2 className="display-md mt-4">Tell us about your gifting programme.</h2>
            <p className="lede mt-6">Client appreciation, onboarding kits, events or seasonal gifting — we&apos;ll respond within two working days with ideas and tiered pricing.</p>
          </Reveal>
          <QuoteForm defaultType="Corporate gifts" />
        </div>
      </section>
    </>
  )
}
