"use client"
import { useCurrency } from '@/lib/currency'
import CurrencySwitcher from './CurrencySwitcher'
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react"
import Logo from "./Logo"
import { NAV_LINKS } from "@/lib/config"
import { useCart } from "@/lib/cart"
import { useStore } from "@/lib/store"
import { useWishlist } from "@/lib/wishlist"
import { useAuth } from "@/lib/auth"

const MOBILE_EXTRA = [
  { href: "/personalised-gifts", label: "Personalised gifts" },
  { href: "/corporate-gifts", label: "Corporate gifts" },
  { href: "/gift-boxes", label: "Gift boxes" },
  { href: "/quote", label: "Quotes & bookings" },
  { href: "/track-order", label: "Track order" },
  { href: "/faq", label: "FAQ" },
]
const SUGGESTIONS = ["Home appliances", "Phone holder", "Gift box", "Corporate", "Flask"]

export default function Header() {
  const { format: fmt, formatRound: fmtRound } = useCurrency()
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [q, setQ] = useState("")
  const pathname = usePathname()
  const router = useRouter()
  const { count } = useCart()
  const { products, settings } = useStore()
  const { slugs } = useWishlist()
  const { user } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)
  const isHome = pathname === "/"
  const overHero = isHome && !scrolled && !open

  useEffect(() => { setOpen(false); setSearching(false) }, [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open || searching ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open, searching])
  useEffect(() => { if (searching) inputRef.current?.focus() }, [searching])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setSearching(false) } }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const suggestions = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (t.length < 2) return []
    return products.filter((p) => `${p.name} ${p.short_description} ${p.category_slug}`.toLowerCase().includes(t)).slice(0, 5)
  }, [q, products])

  const go = (term: string) => {
    const t = term.trim()
    router.push(t ? `/shop?q=${encodeURIComponent(t)}` : "/shop")
    setSearching(false)
    setQ("")
  }
  const submit = (e: React.FormEvent) => { e.preventDefault(); go(q) }

  const iconBtn = `relative flex h-10 w-10 items-center justify-center transition-colors ${overHero ? "text-ivory hover:text-gold-soft" : "text-espresso hover:text-gold-deep"}`
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/")
  const announce = settings.free_delivery_threshold > 0 ? `Free delivery over ${fmtRound(settings.free_delivery_threshold)}` : ""
  const announceText = [announce, settings.announcement].filter(Boolean).join(" · ")

  return (
    <>
      <header className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-40 transition-all duration-500 ease-silk ${overHero ? "bg-transparent" : "border-b border-espresso/10 bg-ivory/95 backdrop-blur"}`}>
        {announceText && (
          <div className="announce px-4 py-1.5 text-center text-[10px] font-medium uppercase leading-5 tracking-[0.14em] text-ivory sm:py-2 sm:text-[11px]">{announceText}</div>
        )}
        <div className="container-site">
          <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center lg:h-[92px]">
            <div className="flex items-center gap-1">
              <button className={`${iconBtn} lg:hidden`} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><Menu size={20} strokeWidth={1.4} /></button>
              <button className={iconBtn} onClick={() => setSearching(true)} aria-label="Search"><Search size={19} strokeWidth={1.4} /></button>
            </div>
            <Logo dark={overHero} />
            <div className="flex items-center justify-end gap-0.5">
              <div className={overHero ? "[&_*]:!text-ivory" : ""}><CurrencySwitcher /></div>
              <Link href="/account" className={`${iconBtn} hidden sm:flex`} aria-label={user ? "My account" : "Sign in"}><User size={19} strokeWidth={1.4} /></Link>
              <Link href="/wishlist" className={`${iconBtn} hidden sm:flex`} aria-label={`Wishlist, ${slugs.length} saved`}>
                <Heart size={19} strokeWidth={1.4} />
                {slugs.length > 0 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />}
              </Link>
              <Link href="/cart" className={iconBtn} aria-label={`Shopping basket, ${count} items`}>
                <ShoppingBag size={19} strokeWidth={1.4} />
                {count > 0 && <span className="absolute right-0.5 top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-gold px-1 text-[9.5px] font-semibold text-ink-deep">{count}</span>}
              </Link>
            </div>
          </div>
          <nav className="hidden justify-center gap-9 pb-4 lg:flex" aria-label="Main">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`nav-link ${overHero ? "!text-ivory/85 hover:!text-ivory aria-[current=page]:!text-ivory aria-[current=page]:!decoration-ivory" : ""}`}>Home</Link>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={`nav-link ${overHero ? "!text-ivory/85 hover:!text-ivory aria-[current=page]:!text-ivory aria-[current=page]:!decoration-ivory" : ""}`}>{l.label}</Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <aside className={`absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-ivory transition-transform duration-500 ease-silk ${open ? "translate-x-0" : "-translate-x-full"}`} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between border-b border-espresso/10 px-5 py-5">
            <Logo />
            <button className="flex h-10 w-10 items-center justify-center" onClick={() => setOpen(false)} aria-label="Close menu"><X size={20} strokeWidth={1.4} /></button>
          </div>
          <nav className="flex flex-1 flex-col overflow-y-auto px-5 py-4" aria-label="Mobile">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS, ...MOBILE_EXTRA].map((l) => (
              <Link key={l.href} href={l.href} className={`border-b border-espresso/5 py-4 font-serif text-2xl ${pathname === l.href ? "text-gold-deep" : ""}`}>{l.label}</Link>
            ))}
          </nav>
          <div className="grid gap-3 border-t border-espresso/10 p-5">
            <Link href="/shop" className="btn-dark">Shop Now</Link>
            <Link href="/account" className="btn-outline">{user ? "My Account" : "Sign In"}</Link>
          </div>
        </aside>
      </div>

      {/* Search overlay */}
      {searching && (
        <div className="fixed inset-0 z-50 animate-fadeIn bg-ivory/97 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Search">
          <div className="container-site flex justify-end pt-6">
            <button className="flex h-10 w-10 items-center justify-center" onClick={() => setSearching(false)} aria-label="Close search"><X size={22} strokeWidth={1.3} /></button>
          </div>
          <form onSubmit={submit} role="search" className="container-site mt-[12vh] max-w-3xl">
            <span className="eyebrow">Search the collection</span>
            <div className="mt-4 flex items-center gap-4 border-b border-espresso/30 pb-3">
              <Search size={22} strokeWidth={1.3} className="text-gold-deep" />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search our collection" placeholder="Search our collection…" className="w-full border-0 bg-transparent p-0 font-serif text-3xl outline-none placeholder:text-[#7a6754]/50 sm:text-5xl" />
            </div>
            {suggestions.length > 0 ? (
              <ul className="mt-6 divide-y divide-espresso/10 border border-espresso/10 bg-linen">
                {suggestions.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/shop/${p.slug}`} className="flex items-center justify-between gap-4 px-4 py-3 text-sm hover:bg-champagne/50"><span>{p.name}</span><span className="text-xs text-gold-deep">{p.price_is_from ? "From " : ""}{fmt(p.price)}</span></Link>
                  </li>
                ))}
              </ul>
            ) : q.trim().length >= 2 ? (
              <p className="mt-4 text-xs text-muted">No matches yet — press enter to search the full shop.</p>
            ) : (
              <div className="mt-8 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => <button type="button" key={s} onClick={() => go(s.split(" ")[0])} className="border border-espresso/15 px-4 py-2 text-xs tracking-wide text-[#53402f] hover:border-espresso">{s}</button>)}
              </div>
            )}
          </form>
        </div>
      )}
    </>
  )
}
