'use client'
import Link from 'next/link'

/** Header/footer logo: the LICHT mark beside the spaced wordmark, as on the storefront. */
export default function Logo({ className = '', dark = false, markClassName = 'h-10 sm:h-12' }: { className?: string; dark?: boolean; markClassName?: string }) {
  return (
    <Link href="/" aria-label="LICHT SIGNATURE SOUVENIRS — home" className={`group flex items-center gap-3 leading-none ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-192h.png" alt="" width={88} height={96} className={`no-tone w-auto ${markClassName}`} />
      <span className="flex flex-col items-start">
        <span className={`font-serif text-[1.45rem] tracking-[0.28em] sm:text-[1.75rem] ${dark ? 'text-ivory' : 'text-espresso'}`}>LICHT</span>
        <span className={`mt-1 hidden text-[11px] font-medium uppercase tracking-[0.34em] min-[380px]:block ${dark ? 'text-gold-soft' : 'text-gold-deep'}`}>Signature Souvenirs</span>
      </span>
    </Link>
  )
}
