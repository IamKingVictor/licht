'use client'
import { useCurrency } from '@/lib/currency'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Heart } from 'lucide-react'
import type { Product } from '@/lib/types'

import { useCart } from '@/lib/cart'
import { useWishlist } from '@/lib/wishlist'
import { useRouter } from 'next/navigation'

export function ProductImage({ src, alt, sizes, priority, className = '' }: { src?: string | null; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const [broken, setBroken] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)
  // a cached image can finish loading before React attaches onLoad, so check once on mount
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true) }, [src])
  if (!src || broken) {
    return <div className="absolute inset-0 flex items-center justify-center bg-champagne"><span className="font-serif text-xl tracking-[0.28em] text-gold-deep">LICHT</span></div>
  }
  return (
    <>
      {!loaded && <div aria-hidden className="absolute inset-0 animate-pulse bg-champagne/70" />}
      <Image ref={ref} src={src} alt={alt} fill priority={priority} sizes={sizes} onLoad={() => setLoaded(true)} onError={() => setBroken(true)} className={`product-photo object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`} />
    </>
  )
}

export default function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { format: fmt } = useCurrency()
  const { add } = useCart()
  const { has, toggle } = useWishlist()
  const router = useRouter()
  const liked = has(product.slug)
  const soldOut = product.stock !== null && product.stock <= 0
  const needsOptions = product.is_personalisable || product.min_quantity > 1

  const quickAdd = () => {
    if (soldOut) return
    if (needsOptions) { router.push(`/shop/${product.slug}`); return }
    add(product, 1)
  }

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-champagne">
        <Link href={`/shop/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <ProductImage src={product.images[0]} alt={product.name} priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.04]" />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {soldOut && <span className="bg-ivory/90 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em]">Sold out</span>}
          {product.is_bestseller && !soldOut && <span className="bg-espresso/85 px-2.5 py-1 text-[9.5px] uppercase tracking-[0.18em] text-ivory">Signature</span>}
        </div>
        <button aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={liked} onClick={() => toggle(product.slug, product.name)} className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/85 text-espresso backdrop-blur transition hover:bg-ivory">
          <Heart size={15} strokeWidth={1.5} className={liked ? 'fill-gold text-gold' : ''} />
        </button>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition duration-500 ease-silk group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <button onClick={quickAdd} disabled={soldOut} className="btn-quick w-full">{soldOut ? 'Sold out' : needsOptions ? 'Personalise & add' : 'Add to cart'}</button>
        </div>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-serif text-[1.3rem] leading-tight"><Link href={`/shop/${product.slug}`} className="transition-colors hover:text-gold-deep">{product.name}</Link></h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#7a6754]">{product.short_description}</p>
        <p className="mt-2 flex items-center gap-3 text-sm tabular-nums"><span>{product.price_is_from ? 'From ' : ''}{fmt(product.price)}</span>{product.is_personalisable && <span className="text-[10px] uppercase tracking-[0.18em] text-gold-deep">· Personalisable</span>}</p>
      </div>
      <button onClick={quickAdd} disabled={soldOut} className="btn-quick-m mt-3 w-full md:hidden">{soldOut ? 'Sold out' : needsOptions ? 'Personalise & add' : 'Add to cart'}</button>
    </article>
  )
}
