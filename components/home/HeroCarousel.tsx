'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useStore } from '@/lib/store'
import { seedSlides } from '@/lib/seed'

/** Time each slide stays on screen. */
export const SLIDE_MS = 5000

export default function HeroCarousel() {
  const { slides, ready } = useStore()
  // Slides come from the database; until some exist (or the table is not created yet) the default slides are shown.
  const list = useMemo(() => {
    const active = slides.filter((s) => s.is_active).sort((a, b) => a.sort_order - b.sort_order)
    return active.length ? active : seedSlides
  }, [slides])
  const count = list.length

  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [kbFocus, setKbFocus] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reduced, setReduced] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  const current = count ? index % count : 0
  const playing = count > 1 && !userPaused && !hover && !kbFocus && !hidden && !reduced

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count])

  // Respect "reduce motion" and pause while the tab is in the background.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    const vis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => { mq.removeEventListener('change', sync); document.removeEventListener('visibilitychange', vis) }
  }, [])

  // Advance every SLIDE_MS. The timer restarts after any manual change or pause, matching the progress bar on the dots.
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS)
    return () => clearTimeout(t)
  }, [playing, current, count])

  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current; touch.current = null
    if (!s) return
    const dx = e.changedTouches[0].clientX - s.x
    const dy = e.changedTouches[0].clientY - s.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) go(current + (dx < 0 ? 1 : -1))
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(current + 1)
    if (e.key === 'ArrowLeft') go(current - 1)
  }

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => setKbFocus(e.target.matches(':focus-visible'))}
      onBlur={() => setKbFocus(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ touchAction: 'pan-y' }}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink-deep text-ivory"
    >
      <h1 className="sr-only">LICHT SIGNATURE SOUVENIRS — premium souvenirs, personalised gifts and curated gift boxes</h1>

      {/* full-bleed photographs, cross-fading */}
      {list.map((s, i) => (
        <div key={s.id} aria-hidden className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}>
          {s.image_url && <Image src={s.image_url} alt="" fill priority={i === 0} sizes="100vw" className="object-cover opacity-75" />}
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-deep/60 via-ink-deep/30 to-ink-deep/75" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_52%,rgba(21,17,14,0.72)_0%,rgba(21,17,14,0.45)_55%,rgba(21,17,14,0)_100%)]" />
      {/* hairline geometry */}
      <div className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex" aria-hidden="true">
        <div className="relative aspect-square h-[78vh] max-h-[760px] rounded-full border border-ivory/25">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ivory/15" />
          <span className="absolute left-[-14vw] right-[-14vw] top-1/2 h-px bg-ivory/15" />
          {['left-1/2 -top-[3px] -translate-x-1/2', 'left-1/2 -bottom-[3px] -translate-x-1/2', '-left-[3px] top-1/2 -translate-y-1/2', '-right-[3px] top-1/2 -translate-y-1/2'].map((pos) => (
            <span key={pos} className={`absolute h-1.5 w-1.5 rounded-full bg-ivory/80 ${pos}`} />
          ))}
        </div>
      </div>

      {!ready && slides.length === 0 ? (
        <div className="relative z-10 h-40 w-full max-w-xl animate-pulse bg-ivory/10" aria-hidden />
      ) : (
        <div className="container-site relative z-10 grid pb-20 pt-40 lg:pt-44" aria-live={playing ? 'off' : 'polite'}>
          {list.map((s, i) => {
            const active = i === current
            return (
              <article
                key={s.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={!active}
                inert={!active}
                className={`col-start-1 row-start-1 flex flex-col items-center text-center transition-all duration-1000 ease-silk ${active ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
              >
                {s.eyebrow && <span className="text-[10.5px] font-medium uppercase tracking-[0.32em] text-champagne [text-shadow:0_1px_12px_rgba(0,0,0,.6)]">{s.eyebrow}</span>}
                <h2 className="hero-title mt-6 max-w-4xl text-balance font-serif text-[2.7rem] uppercase leading-[1.02] tracking-[0.02em] [text-shadow:0_2px_30px_rgba(0,0,0,.55)] sm:text-6xl lg:text-[5.4rem]">
                  <span className="block">{s.title}</span>
                  {s.title_em && <em className="block normal-case !text-champagne">{s.title_em}</em>}
                </h2>
                {s.body && <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-ivory [text-shadow:0_1px_14px_rgba(0,0,0,.7)] sm:text-base">{s.body}</p>}
                {(s.cta_label || s.cta2_label) && (
                  <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    {s.cta_label && s.cta_href && <Link href={s.cta_href} className="btn-light">{s.cta_label}</Link>}
                    {s.cta2_label && s.cta2_href && <Link href={s.cta2_href} className="btn-outline-light bg-ink-deep/35 backdrop-blur-sm">{s.cta2_label}</Link>}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-center gap-3">
          <button aria-label="Previous slide" onClick={() => go(current - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/40 text-ivory transition hover:bg-ivory hover:text-espresso"><ChevronLeft size={16} /></button>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
            {list.map((s, i) => {
              const on = i === current
              return (
                <button key={s.id} role="tab" aria-selected={on} aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)} className={`relative h-1.5 overflow-hidden rounded-full bg-ivory/30 transition-all duration-300 ${on ? 'w-10' : 'w-1.5 hover:bg-ivory/60'}`}>
                  {on && <span key={`${current}-${playing}`} className={`absolute inset-y-0 left-0 rounded-full bg-ivory ${playing ? 'hero-fill' : 'w-full'}`} style={playing ? { animationDuration: `${SLIDE_MS}ms` } : undefined} />}
                </button>
              )
            })}
          </div>
          <button aria-label="Next slide" onClick={() => go(current + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/40 text-ivory transition hover:bg-ivory hover:text-espresso"><ChevronRight size={16} /></button>
          <button aria-label={userPaused || reduced ? 'Play slideshow' : 'Pause slideshow'} onClick={() => { setUserPaused((p) => !p); setReduced(false) }} className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/40 text-ivory transition hover:bg-ivory hover:text-espresso">{userPaused || reduced ? <Play size={14} /> : <Pause size={14} />}</button>
        </div>
      )}
    </section>
  )
}
