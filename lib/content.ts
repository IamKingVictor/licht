export const OCCASIONS = [
  { id: 'weddings', image: '/images/site/wedding-souvenirs.jpg', title: 'Weddings', text: 'Elegant wedding souvenirs and guest gifts.', category: 'wedding-souvenirs' },
  { id: 'birthdays', image: '/images/site/birthday-gifts.jpg', title: 'Birthdays', text: 'Personalised gifts for children, teenagers and adults.', category: 'birthday-gifts' },
  { id: 'anniversaries', image: '/images/site/occasion-anniversaries.jpg', title: 'Anniversaries', text: 'Beautiful keepsakes for couples and loved ones.', category: 'personalised-gifts' },
  { id: 'baby-showers', image: '/images/site/occasion-baby-showers.jpg', title: 'Baby Showers', text: 'Thoughtful gifts and souvenirs for celebrating new beginnings.', category: 'personalised-gifts' },
  { id: 'christenings', image: '/images/site/pressed-bloom-keepsake-frame.jpg', title: 'Christenings & Religious Celebrations', text: 'Elegant keepsakes for meaningful occasions.', category: 'personalised-gifts' },
  { id: 'graduations', image: '/images/site/linen-notebook-pen-set.jpg', title: 'Graduations', text: 'Celebrate achievements with memorable gifts.', category: 'birthday-gifts' },
  { id: 'corporate', image: '/images/site/occasion-corporate-events.jpg', title: 'Corporate Events', text: 'Professional gifts for conferences, launches, celebrations and client appreciation.', category: 'corporate-gifts' },
  { id: 'special', image: '/images/site/occasion-celebrations.jpg', title: 'Special Celebrations', text: 'We also cater for parties, celebrations and special occasions.', category: '' },
]

export const USPS = [
  { title: 'Beautifully Curated', text: 'Every piece is selected for craft, material and quiet elegance.' },
  { title: 'Personalised', text: 'Names, dates, initials and messages, finished by hand.' },
  { title: 'Premium Presentation', text: 'Keepsake boxes, tissue and ribbon — ready to give.' },
  { title: 'Made for Memories', text: 'Designed to be kept long after the moment has passed.' },
  { title: 'Professional Service', text: 'A dedicated studio contact from first idea to delivery.' },
]

export const STEPS = [
  { n: '01', title: 'Choose', text: 'Browse and select your preferred product.' },
  { n: '02', title: 'Personalise', text: 'Add names, dates, logos, or messages.' },
  { n: '03', title: 'Confirm', text: 'Review and approve the order details.' },
  { n: '04', title: 'Receive', text: 'Get your beautifully packaged order delivered.' },
]

export const PERSONALISE_OPTIONS = ['Names', 'Dates', 'Initials', 'Messages', 'Logos', 'Event details', 'Custom designs']
export const CORPORATE_FOR = ['Companies', 'Organisations', 'Conferences', 'Seminars', 'Staff appreciation', 'Client gifts', 'Business partners', 'Corporate celebrations', 'Promotional events', 'Corporate orders']
export const BULK_HELP = ['Product selection', 'Personalisation', 'Branding', 'Packaging', 'Bulk orders', 'Event souvenirs', 'Corporate gifts', 'Custom gift boxes']

export const FAQS = [
  { cat: "Personalisation", q: "What can be personalised?", a: "Most pieces can carry names, initials, dates or a short message. Selected products also accept logos and event details. Only the options a product supports are shown on its page." },
  { cat: "Personalisation", q: "Will I see a proof before production?", a: "For logo and custom-design orders we email a digital proof for approval before anything is made." },
  { cat: "Bulk orders", q: "Do you offer bulk or event pricing?", a: "Yes. For orders of 20 or more pieces, request a quote and we will prepare tiered pricing for your quantity." },
  { cat: "Custom orders", q: "Can you create something completely bespoke?", a: "We love bespoke commissions. Share your idea through the custom gift enquiry form and our studio will advise on materials, timing and cost." },
  { cat: "Ordering timelines", q: "How far in advance should I order?", a: "Allow 3–10 working days for personalised items and 3–6 weeks for large event orders. Lead times are listed on each product." },
  { cat: "Delivery", q: "How is my order delivered?", a: "Orders are packed in protective outer cartons and sent with tracked delivery where a courier is used. Delivery or collection options are offered at checkout." },
  { cat: "Corporate gifting", q: "Can you deliver to multiple recipients?", a: "Yes — corporate orders can be shipped to a single office or to individual recipients from a spreadsheet you provide." },
  { cat: "Quote requests", q: "How quickly will I receive a quote?", a: "We reply to every enquiry within two working days." },
  { cat: "Payments", q: "Which payment methods do you accept?", a: "At checkout choose bank transfer, a secure card payment link sent by email, or pay on collection. Your order is prepared once payment is confirmed." },
  { cat: "Returns and refunds", q: "Can I return a personalised item?", a: "Personalised items are made for you and cannot be returned unless they arrive damaged or faulty. Non-personalised items may be returned within 14 days in original condition." },
]

export const POLICIES: Record<string, { title: string; intro: string; sections: { h: string; p: string }[] }> = {
  delivery: {
    title: 'Delivery information',
    intro: 'How and when your LICHT SIGNATURE order reaches you.',
    sections: [
      { h: 'Delivery options', p: 'Choose home or event-venue delivery, or collect your order from us by appointment. Delivery charges are shown at checkout; orders over the free-delivery threshold ship free.' },
      { h: 'Preparation time', p: 'Ready-to-ship items are usually dispatched within 2–3 working days. Personalised products are made to order — the preparation time is shown on each product page and confirmed when we approve your details.' },
      { h: 'Bulk and event orders', p: 'Delivery for large orders is arranged with you individually, so that your souvenirs arrive safely and in good time for your event.' },
      { h: 'Tracking', p: 'Track any order with your order number and email on the Track order page. We will also share a tracking reference where a courier is used.' },
    ],
  },
  returns: {
    title: 'Returns & refunds',
    intro: 'We want you to love what you receive.',
    sections: [
      { h: 'Ready-made products', p: 'If something is not right, contact us within 14 days of delivery. Items must be unused and in their original packaging.' },
      { h: 'Personalised and custom items', p: 'Because personalised products are made specifically for you, they cannot be returned unless they arrive damaged or differ from the details you approved. If that happens we will remake or refund them.' },
      { h: 'Damaged or incorrect orders', p: 'Please contact us within 48 hours of delivery with your order number and a photo so that we can put it right quickly.' },
      { h: 'Refunds', p: 'Approved refunds are returned to your original payment method within 5–10 working days.' },
    ],
  },
  terms: {
    title: 'Terms & conditions',
    intro: 'The terms that apply when you order from LICHT SIGNATURE SOUVENIRS.',
    sections: [
      { h: 'Orders', p: 'An order is confirmed when we send you written confirmation. We may contact you to approve personalisation details before production begins.' },
      { h: 'Pricing and payment', p: 'Prices are shown in the store currency and include no delivery unless stated. Orders are prepared once payment has been received or agreed.' },
      { h: 'Personalisation', p: 'You are responsible for checking the spelling and accuracy of the details you submit. We will reproduce them exactly as provided.' },
      { h: 'Quotations and bookings', p: 'Quotations are valid for 14 days unless stated otherwise. Bookings are confirmed by us in writing and can be rescheduled with 24 hours’ notice.' },
      { h: 'Liability', p: 'Nothing in these terms limits your statutory rights. Our liability for any order is limited to the value of that order.' },
    ],
  },
  privacy: {
    title: 'Privacy policy',
    intro: 'How we collect, use and protect your information.',
    sections: [
      { h: 'What we collect', p: 'Details you give us when you order, request a quote, make a booking, contact us or subscribe: name, email, phone, delivery address and order details.' },
      { h: 'How we use it', p: 'To fulfil your orders, respond to enquiries, send order updates and — only if you subscribe — send occasional gifting inspiration. We never sell your data.' },
      { h: 'Storage and security', p: 'Your data is stored securely with our database provider and is accessible only to authorised staff. Payment card details are never stored by us.' },
      { h: 'Your rights', p: 'You can ask to see, correct or delete your data, or unsubscribe at any time by contacting us.' },
      { h: 'Cookies and storage', p: 'We use local storage to remember your basket and wishlist, and optional analytics to understand how the site is used.' },
    ],
  },
}

export const VALUES = [
  ['Intention', 'Every piece is chosen for the moment it will hold, not to fill a shelf.'],
  ['Craft', 'We work with makers who care about material, finish and longevity.'],
  ['Presentation', 'The unwrapping is part of the gift. We treat it that way.'],
] as const

export const GIFT_BOXES = [
  { title: 'The Signature Box', text: 'Our house collection of small treasures.' },
  { title: 'The Celebration Box', text: 'Joyful pieces for birthdays and milestones.' },
  { title: 'The Wedding Box', text: 'For the couple, the party and the guests.' },
  { title: 'The Corporate Box', text: 'Polished gifting for clients and teams.' },
  { title: 'The Luxury Box', text: 'Our most indulgent, fully personalised.' },
] as const

export const CORPORATE_POINTS = ['Logo embossing & foil stamping', 'Curated gift boxes in your brand palette', 'Delivery to one office or many recipients', 'Invoicing and dedicated account support']
export const BULK_TIERS = ['20', '50', '100', '500+']
export const COPY = {
  about: { heading: "More Than a Gift. It's a Memory.", body: 'LICHT Signature Souvenirs was founded on a simple belief: the most meaningful gifts are the ones that hold a moment. We curate, personalise and present every piece with the care of a keepsake — so an ordinary gift becomes something that is kept, remembered and treasured.' },
  personalised: { heading: 'Make It Personal.', body: 'Every piece can carry the details that make it yours — finished by hand in our studio.' },
  corporate: { heading: 'Corporate Gifting, With a Signature Touch.', body: 'From welcome kits to client appreciation and milestone celebrations, we design branded gifts that feel personal — with logo personalisation, multi-address delivery and a dedicated studio contact.' },
  bulk: { heading: 'Planning an Event? Let Us Help.', body: 'Weddings, conferences, launches and celebrations — we produce beautifully consistent souvenirs at scale, with tiered pricing and a single point of contact.' },
}
