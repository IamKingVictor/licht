import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { ArrowRight, Star } from 'lucide-react'
import { Reveal, Ornament } from './site'

export function SectionHead({ eyebrow, title, em, action, center = false, light = false }: { eyebrow?: string; title: string; em?: string; action?: { href: string; label: string }; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={`mb-10 flex items-end justify-between gap-6 sm:mb-14 ${center ? 'flex-col items-center text-center' : ''}`}>
      <div className={center ? 'flex flex-col items-center' : ''}>
        {eyebrow && <span className={`eyebrow ${light ? '!text-gold-soft' : ''}`}>{eyebrow}</span>}
        <h2 className={`display-lg mt-4 text-balance ${light ? 'text-ivory' : ''}`}>{title} {em && <em className={light ? '!text-champagne' : ''}>{em}</em>}</h2>
      </div>
      {action && <Link href={action.href} className="link-underline hidden shrink-0 sm:inline-flex">{action.label} <ArrowRight size={13} /></Link>}
    </Reveal>
  )
}

/** Editorial page header: centred text on a parchment band, or text beside a tall picture when `image` is given. */
export function PageHero({ eyebrow, title, em, text, children, crumbs, image, imageAlt = '' }: { eyebrow?: string; title: string; em?: string; text?: string; children?: ReactNode; crumbs?: { href?: string; label: string }[]; image?: string; imageAlt?: string }) {
  const body = (
    <>
      {crumbs && (
        <nav aria-label="Breadcrumb" className={`mb-6 flex flex-wrap items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-[#7a6754] ${image ? '' : 'justify-center'}`}>
          <Link href="/" className="hover:text-espresso">Home</Link>
          {crumbs.map((c) => (<span key={c.label} className="flex items-center gap-2"><span>/</span>{c.href ? <Link href={c.href} className="hover:text-espresso">{c.label}</Link> : <span className="text-espresso">{c.label}</span>}</span>))}
        </nav>
      )}
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1 className={`display-lg mt-4 text-balance ${image ? '' : 'mx-auto max-w-3xl'}`}>{title} {em && <em>{em}</em>}</h1>
      {text && <p className={`lede mt-6 ${image ? '' : 'mx-auto max-w-xl'}`}>{text}</p>}
      {children && <div className={`mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 ${image ? '' : 'justify-center'}`}>{children}</div>}
    </>
  )
  if (!image) return <section className="page-hero"><div className="container-site animate-fadeUp py-16 text-center sm:py-24">{body}</div></section>
  return (
    <section className="page-hero grid lg:grid-cols-2">
      <div className="flex items-center px-5 py-16 sm:px-12 lg:px-20 lg:py-28"><div className="max-w-lg animate-fadeUp">{body}</div></div>
      <div className="relative min-h-[340px] overflow-hidden bg-champagne lg:min-h-[560px]"><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
    </section>
  )
}

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-1 text-gold" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} fill={i <= Math.round(value) ? 'currentColor' : 'none'} strokeWidth={1.3} />)}
    </span>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-champagne/70 ${className}`} aria-hidden />
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <Ornament />
      <p className="display-md">{title}</p>
      {text && <p className="lede">{text}</p>}
      {action && <div className="mt-3 flex justify-center">{action}</div>}
    </div>
  )
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 ${light ? 'text-ivory/85' : 'text-[#53402f]'}`}>
      {items.map((i) => (<li key={i} className="flex items-center gap-3 border-b border-espresso/10 pb-3"><span className="h-px w-6 shrink-0 bg-gold" />{i}</li>))}
    </ul>
  )
}
