import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/bits'
import { FAQS } from '@/lib/content'
import { Plus } from 'lucide-react'

export const metadata: Metadata = { title: 'FAQ', description: 'Answers about personalised souvenirs, bulk orders, delivery, payments and returns.' }

export default function FaqPage() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  const groups = [...FAQS.reduce((m, f) => m.set(f.cat, [...(m.get(f.cat) ?? []), f]), new Map<string, typeof FAQS>())]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow="Questions" title="Frequently Asked" text="Everything you need to know about ordering from our studio." />
      <section className="container-site max-w-3xl py-20">
        {groups.map(([cat, items]) => (
          <div key={cat} className="mb-14">
            <h2 className="eyebrow mb-4">{cat}</h2>
            <ul className="border-t border-espresso/10">
              {items.map((f) => (
                <li key={f.q} className="border-b border-espresso/10">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-serif text-xl marker:hidden sm:text-2xl [&::-webkit-details-marker]:hidden">{f.q}<Plus size={18} strokeWidth={1.3} className="shrink-0 transition-transform duration-300 group-open:rotate-45" /></summary>
                    <p className="pb-6 text-[15px] leading-relaxed text-[#53402f]">{f.a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-10 border border-espresso/10 bg-champagne/40 p-8 text-center">
          <p className="font-serif text-2xl">Still wondering?</p>
          <Link href="/contact" className="btn-dark mt-6">Contact the studio</Link>
        </div>
      </section>
    </>
  )
}
