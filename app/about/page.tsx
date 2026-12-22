import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/bits'
import { Ornament, Reveal } from '@/components/ui/site'
import { COPY, VALUES } from '@/lib/content'
import { SITE_IMAGES } from '@/lib/siteImages'

export const metadata: Metadata = { title: 'About us', description: COPY.about.body.slice(0, 155) }

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our Story" title={COPY.about.heading} text={COPY.about.body} image={SITE_IMAGES.about} imageAlt="A wrapped LICHT gift" />
      <section className="container-site grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">
        <Reveal className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-champagne"><Image src={SITE_IMAGES['about-2']} alt="Hand-thrown cups" fill sizes="25vw" className="object-cover" /></div>
          <div className="relative mt-16 aspect-[3/4] overflow-hidden bg-champagne"><Image src={SITE_IMAGES['about-3']} alt="Candlelight" fill sizes="25vw" className="object-cover" /></div>
        </Reveal>
        <Reveal>
          <span className="eyebrow">Every Moment Deserves a Signature</span>
          <h2 className="display-md mt-4">Designed with intention, finished by hand.</h2>
          <p className="lede mt-6">LICHT SIGNATURE SOUVENIRS is a premium gifting and souvenir brand offering carefully selected and beautifully presented gifts and keepsakes for weddings, birthdays, anniversaries, christenings, graduations, corporate events and other memorable occasions.</p>
          <Link href="/shop" className="btn-dark mt-10">Discover the collection</Link>
        </Reveal>
      </section>
      <section className="bg-cocoa py-24 text-champagne">
        <div className="container-site">
          <Ornament />
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="text-center">
                <h3 className="font-serif text-3xl italic text-ivory">{t}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
