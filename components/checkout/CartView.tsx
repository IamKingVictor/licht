'use client'
import { useCurrency } from '@/lib/currency'
import Link from 'next/link'
import { useMemo } from 'react'
import { ArrowRight, Minus, Plus, Trash2, Truck } from 'lucide-react'
import { useCart } from '@/lib/cart'
import { useStore } from '@/lib/store'
import { computeTotals } from '@/lib/pricing'

import { EmptyState, Skeleton } from '@/components/ui/bits'
import { ProductImage } from '@/components/shop/ProductCard'
import type { Product } from '@/lib/types'

export function personalisationText(product: Product | undefined, p: Record<string, string>) {
  return Object.entries(p).filter(([, v]) => v).map(([k, v]) => {
    const label = product?.personalisation_fields.find((f) => f.key === k)?.label ?? k
    return [label, v] as const
  })
}

export default function CartView() {
  const { format: fmt } = useCurrency()
  const { lines, hydrated, setQty, remove, clear } = useCart()
  const { bySlug, settings, ready } = useStore()

  const rows = useMemo(() => lines.map((l) => ({ line: l, product: bySlug(l.slug) })), [lines, bySlug])
  const valid = rows.filter((r): r is { line: typeof r.line; product: Product } => Boolean(r.product))
  const totals = computeTotals(valid.map((r) => ({ product: r.product, quantity: r.line.quantity })), settings, 'delivery')
  const itemCount = valid.reduce((n, r) => n + r.line.quantity, 0)
  const toFree = Math.max(0, settings.free_delivery_threshold - totals.subtotal)
  const progress = settings.free_delivery_threshold ? Math.min(100, (totals.subtotal / settings.free_delivery_threshold) * 100) : 0

  if (!hydrated || !ready) return <div className="mx-auto max-w-[1360px] space-y-4 px-5 py-14 lg:px-10"><Skeleton className="h-32" /><Skeleton className="h-32" /></div>

  if (!lines.length) {
    return (
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:px-10">
        <EmptyState title="Your bag is waiting." text="Discover pieces made to hold a memory." action={<div className="flex flex-wrap justify-center gap-3"><Link href="/shop" className="btn-dark">Explore the collection</Link><Link href="/quote" className="btn-line">Request a quote</Link></div>} />
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14 lg:px-10 lg:py-14">
      <div>
        <div className="mb-2 flex items-center justify-between border-b border-espresso/10 pb-4">
          <p className="text-xs text-muted">{itemCount} item{itemCount === 1 ? '' : 's'}</p>
          <button onClick={() => { if (confirm('Remove everything from your basket?')) clear() }} className="text-[10px] uppercase tracking-[0.18em] text-[#7a6754] hover:text-espresso">Clear basket</button>
        </div>
        <ul className="divide-y divide-espresso/10 border-b border-espresso/10">
          {rows.map(({ line, product }) => {
            const extras = personalisationText(product, line.personalisation)
            if (!product) {
              return (
                <li key={line.key} className="flex items-center justify-between gap-4 py-6">
                  <p className="text-sm text-[#a3412e]">This product is no longer available.</p>
                  <button onClick={() => remove(line.key)} className="btn-line btn-sm">Remove</button>
                </li>
              )
            }
            const step = product.min_quantity > 10 ? 5 : 1
            const max = product.stock ?? 9999
            return (
              <li key={line.key} className="grid grid-cols-[96px_1fr] gap-5 py-6 sm:grid-cols-[120px_1fr_auto]">
                <Link href={`/shop/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-champagne"><ProductImage src={product.images[0]} alt={product.name} sizes="120px" /></Link>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl leading-tight"><Link href={`/shop/${product.slug}`} className="hover:text-gold-deep">{product.name}</Link></h3>
                  <p className="mt-1 text-sm tabular-nums text-[#7a6754]">{product.price_is_from ? 'From ' : ''}{fmt(product.price)} each</p>
                  {extras.length > 0 && <dl className="mt-2 space-y-0.5 text-xs text-muted">{extras.map(([k, v]) => <div key={k} className="flex gap-2"><dt className="shrink-0 text-faint">{k}:</dt><dd className="break-words">{v}</dd></div>)}</dl>}
                  {line.quantity < product.min_quantity && <p className="err-text">Minimum order is {product.min_quantity}.</p>}
                  <div className="mt-4 flex items-center gap-5 sm:hidden">
                    <Qty value={line.quantity} onChange={(n) => setQty(line.key, Math.min(max, Math.max(product.min_quantity, n)))} step={step} />
                    <button onClick={() => remove(line.key)} aria-label={`Remove ${product.name}`} className="text-faint"><Trash2 size={16} /></button>
                  </div>
                </div>
                <div className="hidden flex-col items-end justify-between sm:flex">
                  <p className="font-serif text-xl">{fmt(product.price * line.quantity)}</p>
                  <div className="flex items-center gap-5">
                    <Qty value={line.quantity} onChange={(n) => setQty(line.key, Math.min(max, Math.max(product.min_quantity, n)))} step={step} />
                    <button onClick={() => remove(line.key)} aria-label={`Remove ${product.name}`} className="text-faint"><Trash2 size={16} /></button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <Link href="/shop" className="link-line mt-6">Continue shopping <ArrowRight size={14} /></Link>
      </div>

      <aside className="h-fit space-y-0 bg-champagne/50 p-6 sm:p-8 lg:sticky lg:top-36">
        <h2 className="font-serif text-2xl">Summary</h2>
        {settings.free_delivery_threshold > 0 && (
          <div className="mt-5">
            <p className="flex items-center gap-2 text-xs text-muted"><Truck size={14} className="text-gold-deep" />{toFree > 0 ? <>Add <strong className="text-ink">{fmt(toFree)}</strong> for free delivery</> : 'You qualify for free delivery'}</p>
            <div className="mt-2 h-px bg-espresso/15"><div className="h-px bg-gold transition-all" style={{ width: `${progress}%` }} /></div>
          </div>
        )}
        <dl className="mt-6 space-y-2.5 border-t border-espresso/10 pt-5 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{fmt(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{totals.delivery_fee === 0 ? 'Free' : fmt(totals.delivery_fee)}</dd></div>
          <div className="flex justify-between border-t border-espresso/10 pt-4 font-serif text-2xl"><dt>Total</dt><dd>{fmt(totals.total)}</dd></div>
        </dl>
        <p className="mt-3 text-xs text-[#7a6754]">Delivery shown for standard delivery; collection is always free. Final amount is confirmed at checkout.</p>
        <Link href="/checkout" className={`btn-dark mt-6 w-full ${valid.length !== rows.length ? 'pointer-events-none opacity-50' : ''}`} aria-disabled={valid.length !== rows.length}>Proceed to checkout <ArrowRight size={15} /></Link>
        {itemCount >= settings.bulk_threshold && (
          <div className="mt-6 border border-dashed border-gold/60 bg-champagne/40 p-4 text-xs leading-5">
            <p className="font-medium">Ordering for a large event?</p>
            <p className="mt-1 text-muted">Request a tailored quote for bulk pricing, branding and custom packaging.</p>
            <Link href="/quote?type=bulk" className="mt-2 inline-block border-b border-gold text-gold-deep">Request a quote</Link>
          </div>
        )}
      </aside>
    </div>
  )
}

function Qty({ value, onChange, step }: { value: number; onChange: (n: number) => void; step: number }) {
  return (
    <div className="flex items-center border border-espresso/20 bg-linen/60" role="group" aria-label="Quantity">
      <button aria-label="Decrease quantity" onClick={() => onChange(value - step)} className="p-2.5"><Minus size={13} /></button>
      <span className="w-10 text-center text-sm" aria-live="polite">{value}</span>
      <button aria-label="Increase quantity" onClick={() => onChange(value + step)} className="p-2.5"><Plus size={13} /></button>
    </div>
  )
}
