"use client"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Feather,
  Gift,
  HeartHandshake,
  Camera,
  Package,
  Sparkles,
} from "lucide-react"
import { useStore } from "@/lib/store"
import {
  BULK_TIERS,
  COPY,
  CORPORATE_POINTS,
  GIFT_BOXES,
  OCCASIONS,
  PERSONALISE_OPTIONS,
  STEPS,
  USPS,
} from "@/lib/content"
//import { GIFT_BOX_IMAGES, INSTAGRAM_IMAGES, SITE_IMAGES } from '@/lib/siteImages'
import ProductCard from "@/components/shop/ProductCard"
import { Skeleton } from "@/components/ui/bits"
import { Ornament, Reveal } from "@/components/ui/site"
import NewsletterForm from "@/components/site/NewsletterForm"
import Testimonials from "./Testimonials"
import HeroCarousel from "./HeroCarousel"
import {
  GIFT_BOX_IMAGES,
  INSTAGRAM_IMAGES,
  SITE_IMAGES,
} from "@/lib/siteImages"

const CATEGORY_IMAGES: Record<string, string> = {
  "home-appliances": "/images/categories/portable-steam-iron.jpg",
  "tech-accessories": "/images/categories/phone-holder.webp",
  "gifts-lifestyle": "/images/categories/diamond-flask.webp",
}
const ICONS = [Sparkles, Feather, Gift, HeartHandshake, Package]
const LAYOUT = [
  "md:col-span-3 md:row-span-2",
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-6",
]

/** Photo that fills its parent (parent must be `relative`). */
function Pic({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  )
}

export default function HomeView() {
  const { categories, products, ready, settings } = useStore()
  const bestsellers = (
    products.filter((p) => p.is_bestseller).length
      ? products.filter((p) => p.is_bestseller)
      : products
  ).slice(0, 8)
  const cols = categories.slice(0, 5)
  const handle = settings.instagram_handle.replace("@", "")
  const catLink = (slug: string) =>
    slug === "personalised-gifts"
      ? "/personalised-gifts"
      : slug === "corporate-gifts"
        ? "/corporate-gifts"
        : slug === "gift-boxes"
          ? "/gift-boxes"
          : `/shop?category=${slug}`

  return (
    <>
      <HeroCarousel />

      {/* Featured collections: an asymmetric editorial grid */}
      <section
        id="collections"
        className="container-site scroll-mt-24 py-24 lg:py-32"
      >
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="eyebrow">The Collections</span>
          <h2 className="display-lg text-balance">
            Gifts Made for <em>Every</em> Occasion.
          </h2>
          <p className="lede max-w-xl">
            Considered collections, each composed to hold a different kind of
            moment.
          </p>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-6 md:grid-rows-[repeat(2,minmax(0,300px))] lg:grid-rows-[repeat(2,minmax(0,340px))]">
          {!ready &&
            [0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-[280px] md:col-span-2" />
            ))}
          {cols.map((c, i) => {
            const image = CATEGORY_IMAGES[c.slug] ?? c.image_url
            const layout =
              cols.length === 3 ? LAYOUT[i] : (LAYOUT[i] ?? "md:col-span-2")
            return (
              <Reveal
                key={c.id}
                delay={i * 90}
                className={`${layout} ${i === 0 ? "col-span-2" : ""}`}
              >
                <Link
                  href={catLink(c.slug)}
                  className={`group relative block overflow-hidden bg-champagne md:h-full ${i === 0 ? "h-[440px]" : "h-[280px]"}`}
                >
                  {image && (
                    <Pic
                      src={image}
                      alt={c.name}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="product-photo transition-transform duration-[1600ms] ease-silk group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/75 via-ink-deep/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory sm:p-8">
                    <span className="text-[10px] uppercase tracking-[0.32em] text-gold-soft">
                      0{i + 1}
                    </span>
                    <h3
                      className={`mt-2 font-serif leading-none ${i === 0 ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-3 max-w-xs text-sm text-ivory/75 ${i === 0 ? "" : "hidden sm:block"}`}
                    >
                      {c.description}
                    </p>
                    <span className="link-underline mt-5 text-ivory">
                      Explore collection <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Signature collection */}
      <section
        id="products"
        className="border-t border-espresso/10 bg-champagne/40 py-24 lg:py-32"
      >
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="flex max-w-2xl flex-col items-start gap-4">
              <span className="eyebrow">Bestsellers</span>
              <h2 className="display-lg text-balance">
                Our Signature Collection
              </h2>
              <p className="lede max-w-xl">
                The pieces our clients return to — refined, personal and made to
                be kept.
              </p>
            </Reveal>
            <Link href="/shop" className="link-underline shrink-0">
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {!ready &&
              [0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="aspect-[4/5]" />
              ))}
            {bestsellers.map((p, i) => (
              <Reveal
                key={p.slug}
                delay={(i % 4) * 80}
                className={i >= 4 ? "hidden sm:block" : ""}
              >
                <ProductCard product={p} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About the brand: an editorial collage around oversized type */}
      <section className="relative overflow-hidden py-24 lg:py-36">
        <div className="container-site relative grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            <p className="font-serif text-[3.3rem] leading-[0.95] text-gold-deep sm:text-7xl lg:text-[6.5rem]">
              More
            </p>
          </Reveal>
          <Reveal
            delay={120}
            className="lg:col-span-4 lg:col-start-6 lg:row-span-2 lg:row-start-1"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-champagne">
              <Pic src={SITE_IMAGES.about} alt="A gift tied with ribbon" />
            </div>
            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#7a6754]">
              Hand-tied, every time
            </p>
          </Reveal>
          <Reveal
            delay={60}
            className="lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:mt-16 lg:self-start"
          >
            <p className="text-right font-serif text-[3.3rem] italic leading-[0.95] text-gold-deep sm:text-7xl lg:text-[6.5rem]">
              than a gift.
            </p>
          </Reveal>
          <Reveal
            delay={160}
            className="hidden lg:col-span-3 lg:col-start-1 lg:row-start-2 lg:mt-24 lg:block"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-champagne">
              <Pic
                src={SITE_IMAGES["about-2"]}
                alt="Hand-thrown ceramic cups"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-4 lg:row-start-3 lg:mt-16">
            <h2 className="display-md">{COPY.about.heading}</h2>
            <p className="lede mt-6">{COPY.about.body}</p>
            <Link href="/about" className="btn-outline mt-9">
              Explore Our Story
            </Link>
          </Reveal>
          <Reveal
            delay={200}
            className="hidden lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:mt-36 lg:block"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-champagne">
              <Pic src={SITE_IMAGES["about-3"]} alt="A lit candle" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose LICHT */}
      <section className="bg-cocoa py-24 text-champagne lg:py-28">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">
              The Signature Difference
            </span>
            <h2 className="display-lg mt-4 text-ivory">
              Why Choose LICHT Signature?
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-champagne/10 sm:grid-cols-2 lg:grid-cols-5">
            {USPS.map((u, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <Reveal
                  key={u.title}
                  delay={i * 80}
                  className="flex flex-col items-center bg-cocoa px-6 py-10 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold-soft">
                    <Icon size={20} strokeWidth={1.2} />
                  </span>
                  <h3 className="mt-6 font-serif text-xl text-ivory">
                    {u.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-champagne/70">
                    {u.text}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Events & occasions: a horizontal gallery of tall frames */}
      <section className="py-24 lg:py-32">
        <div className="container-site flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="flex max-w-2xl flex-col items-start gap-4">
            <span className="eyebrow">Events &amp; Occasions</span>
            <h2 className="display-lg text-balance">
              For the moments <em>worth keeping.</em>
            </h2>
          </Reveal>
          <Link href="/events" className="link-underline shrink-0">
            All occasions <ArrowRight size={13} />
          </Link>
        </div>
        <div className="scrollbar-none mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-12">
          {OCCASIONS.map((o, i) => (
            <Link
              key={o.id}
              href={`/events#${o.id}`}
              className="group relative w-[72vw] max-w-[320px] shrink-0 snap-start sm:w-[300px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-champagne">
                <Pic
                  src={o.image}
                  alt={o.title}
                  sizes="320px"
                  className="transition-transform duration-[1600ms] ease-silk group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                <span className="text-[10px] tracking-[0.32em] text-gold-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-serif text-2xl leading-tight">
                  {o.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Make it personal */}
      <section className="bg-champagne/50">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] overflow-hidden bg-champagne lg:min-h-[640px]">
            <Pic src={SITE_IMAGES.personalised} alt="Personalised gifts" />
          </div>
          <div className="flex items-center px-5 py-20 sm:px-12 lg:px-20">
            <Reveal className="max-w-lg">
              <span className="eyebrow">Personalised Gifting</span>
              <h2 className="display-lg mt-4">{COPY.personalised.heading}</h2>
              <p className="lede mt-6">{COPY.personalised.body}</p>
              <ul className="mt-9 flex flex-wrap gap-2">
                {PERSONALISE_OPTIONS.map((o) => (
                  <li
                    key={o}
                    className="border border-espresso/15 bg-ivory/70 px-4 py-2 font-serif text-lg italic"
                  >
                    {o}
                  </li>
                ))}
              </ul>
              <Link href="/personalised-gifts" className="btn-dark mt-10">
                Create Something Personal
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Corporate gifting */}
      <section className="relative overflow-hidden bg-ink-deep py-24 text-ivory lg:py-36">
        <Image
          src={SITE_IMAGES.corporate}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/80 to-ink-deep/30" />
        <div className="container-site relative">
          <Reveal className="max-w-xl">
            <span className="text-[11px] uppercase tracking-[0.32em] text-gold-soft">
              Corporate Gifting
            </span>
            <h2 className="display-lg mt-4">{COPY.corporate.heading}</h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-ivory/75">
              {COPY.corporate.body}
            </p>
            <ul className="mt-8 space-y-3">
              {CORPORATE_POINTS.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 text-sm text-ivory/85"
                >
                  <span className="h-px w-6 bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/corporate-gifts#quote" className="btn-light">
                Request a Corporate Quote
              </Link>
              <Link href="/corporate-gifts" className="btn-outline-light">
                Shop corporate gifts
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gift boxes */}
      <section className="container-site py-24 lg:py-32">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="eyebrow">Curated Gift Boxes</span>
          <h2 className="display-lg text-balance">
            Composed, wrapped, ready to give.
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {GIFT_BOXES.map((b, i) => (
            <Reveal
              key={b.title}
              delay={i * 80}
              className={i === 4 ? "col-span-2 lg:col-span-1" : ""}
            >
              <Link href="/gift-boxes" className="group block">
                <div
                  className={`relative overflow-hidden bg-champagne ${i === 4 ? "aspect-[2/1] lg:aspect-[3/4]" : "aspect-[3/4]"}`}
                >
                  <Pic
                    src={GIFT_BOX_IMAGES[b.title]}
                    alt={b.title}
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="transition-transform duration-[1400ms] ease-silk group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl">{b.title}</h3>
                <p className="mt-1 text-[13px] text-[#7a6754]">{b.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/gift-boxes" className="btn-outline">
            Discover gift boxes
          </Link>
        </div>
      </section>

      {/* Bulk & event orders */}
      <section className="border-y border-espresso/10 bg-ivory">
        <div className="container-site grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <span className="eyebrow">Bulk &amp; Event Orders</span>
            <h2 className="display-lg mt-4">{COPY.bulk.heading}</h2>
            <p className="lede mt-6 max-w-lg">{COPY.bulk.body}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/quote?type=bulk" className="btn-dark">
                Request a Quote
              </Link>
              <Link href="/quote?tab=booking" className="link-underline">
                Book a consultation
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 gap-px border border-espresso/10 bg-espresso/10">
            {BULK_TIERS.map((t, i) => (
              <Reveal
                key={t}
                delay={i * 90}
                className="flex aspect-[4/3] flex-col items-center justify-center bg-ivory"
              >
                <span className="font-serif text-5xl font-light text-gold-deep sm:text-6xl">
                  {t}
                </span>
                <span className="mt-2 text-[10px] uppercase tracking-[0.32em] text-[#7a6754]">
                  souvenirs
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-site py-24 lg:py-32">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="eyebrow">How It Works</span>
          <h2 className="display-lg text-balance">Four quiet steps.</h2>
        </Reveal>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.n}
              delay={i * 100}
              className="relative lg:border-espresso/10 lg:px-8 lg:[&:not(:first-child)]:border-l"
            >
              <span className="font-serif text-6xl font-light text-gold/70">
                {s.n}
              </span>
              <h3 className="mt-4 text-[12px] font-medium uppercase tracking-[0.32em]">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#7a6754]">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      <Testimonials />

      {/* Instagram */}
      <section className="py-24 lg:py-28" aria-label="Instagram">
        <div className="container-site flex flex-col items-center text-center">
          <span className="eyebrow">{settings.instagram_handle}</span>
          <h2 className="display-md mt-3">From the studio, on Instagram</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-8">
          {INSTAGRAM_IMAGES.map((src, n) => (
            <a
              key={src}
              href={`https://instagram.com/${handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden bg-champagne"
              aria-label={`Instagram post ${n + 1}`}
            >
              <Pic
                src={src}
                alt=""
                sizes="(max-width: 640px) 50vw, 13vw"
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink-deep/0 text-ivory opacity-0 transition group-hover:bg-ink-deep/30 group-hover:opacity-100">
                <Camera size={20} strokeWidth={1.4} />
              </span>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={`https://instagram.com/${handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Follow Us
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-espresso/10 py-24">
        <Reveal className="container-site flex max-w-xl flex-col items-center text-center">
          <Ornament />
          <h2 className="display-md mt-6">Letters from the studio</h2>
          <p className="lede mt-4">
            New collections, gifting notes and the occasional private offer.
            Never more than once a month.
          </p>
          <div className="mt-8 w-full">
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </>
  )
}
