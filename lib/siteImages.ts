/** Editorial pictures shared with the LICHT storefront (public/images/site). Product photos are never touched here. */
const B = '/images/site/'
export const SITE_IMAGES = {
  hero: B + 'hero.jpg',
  about: B + 'about.jpg',
  'about-2': B + 'hand-thrown-keepsake-cups.jpg',
  'about-3': B + 'personalised-soy-candle.jpg',
  personalised: B + 'personalised-gifts.jpg',
  corporate: B + 'occasion-corporate-events.jpg',
  bulk: B + 'occasion-celebrations.jpg',
  giftBoxes: B + 'gift-boxes.jpg',
} as const

export const OCCASION_IMAGES: Record<string, string> = {
  weddings: B + 'wedding-souvenirs.jpg',
  birthdays: B + 'birthday-gifts.jpg',
  anniversaries: B + 'occasion-anniversaries.jpg',
  'baby-showers': B + 'occasion-baby-showers.jpg',
  christenings: B + 'pressed-bloom-keepsake-frame.jpg',
  graduations: B + 'linen-notebook-pen-set.jpg',
  corporate: B + 'occasion-corporate-events.jpg',
  special: B + 'occasion-celebrations.jpg',
}

export const GIFT_BOX_IMAGES: Record<string, string> = {
  'The Signature Box': B + 'the-signature-keepsake-box.jpg',
  'The Celebration Box': B + 'gift-boxes.jpg',
  'The Wedding Box': B + 'monogrammed-ring-dish.jpg',
  'The Corporate Box': B + 'leather-travel-pouch.jpg',
  'The Luxury Box': B + 'initial-pendant-necklace.jpg',
}

export const INSTAGRAM_IMAGES = [
  'personalised-soy-candle', 'hand-thrown-keepsake-cups', 'initial-pendant-necklace', 'instagram-4',
  'artisan-chocolate-favour-box', 'occasion-celebrations', 'canvas-event-tote', 'pressed-bloom-keepsake-frame',
].map((n) => `${B}${n}.jpg`)
