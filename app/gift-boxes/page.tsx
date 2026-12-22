import Image from 'next/image'
import type { Metadata } from 'next'
import { PageHero, SectionHead } from '@/components/ui/bits'
import { Reveal } from '@/components/ui/site'
import GiftBoxGrid from '@/components/shop/GiftBoxGrid'
import { GIFT_BOXES } from '@/lib/content'
import { GIFT_BOX_IMAGES } from '@/lib/siteImages'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Gift boxes', description: 'Curated luxury gift boxes — the Signature, Celebration, Wedding, Corporate and Luxury boxes.' }

export default function GiftBoxesPage() {
  return (
    <>
      <PageHero eyebrow="Curated Gift Boxes" title="Composed, wrapped, ready to give." text="Each box is assembled by hand, tissue-wrapped and finished with ribbon and a handwritten card.">
        <Link href="/quote?type=custom-box" className="btn-dark">Design a custom box</Link>
      </PageHero>
      <section className="container-site grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-5">
        {GIFT_BOXES.map((b, i) => (
          <Reveal key={b.title} delay={i * 70}>
            <div className="relative aspect-[3/4] overflow-hidden bg-champagne"><Image src={GIFT_BOX_IMAGES[b.title]} alt={b.title} fill sizes="(max-width: 1024px) 50vw, 20vw" className="object-cover" /></div>
            <h2 className="mt-4 font-serif text-2xl">{b.title}</h2>
            <p className="mt-1 text-sm text-[#7a6754]">{b.text}</p>
          </Reveal>
        ))}
      </section>
      <section className="border-t border-espresso/10 py-20">
        <div className="container-site">
          <SectionHead eyebrow="Shop gift boxes" title="Available" em="now" center />
          <GiftBoxGrid />
        </div>
      </section>
    </>
  )
}
