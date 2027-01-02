import { Category, Product } from "@/types"
import {
  FAQItem,
  InternalLink,
  ProductFilterRule,
  SeoNarrativeSection,
} from "@/lib/seo/types"
import { formatINR, getPricing, groupOf } from "@/lib/film"

export { fromPrice } from "@/lib/film"
import { siteConfig } from "@/lib/seo/site"
import { DELIVERY_FROM, PICKUP_ADDRESS_LINE } from "@/lib/seo/locality-content"

/*
 * Customer-facing copy for the city, collection and product pages.
 *
 * Rules: only facts the business already states elsewhere on the site
 * (pickup point, hours, 24-hour billing, delivery from DELIVERY_FROM,
 * deposit wording). Prices come from the product data the page shows.
 * Never write about SEO, rankings or "intent" in visible copy.
 */

const PHONE = siteConfig.phoneDisplay
const HOURS = "8 am to 10 pm, every day"

function includesAny(value: string | undefined, candidates: string[] = []) {
  if (!value) return false
  const lowerValue = value.toLowerCase()
  return candidates.some((candidate) => lowerValue.includes(candidate.toLowerCase()))
}

export function matchesProductFilter(product: Product, filter?: ProductFilterRule) {
  if (!filter) return true

  const matchesBrand = !filter.brandIncludes?.length || includesAny(product.brand, filter.brandIncludes)
  const matchesCategory =
    !filter.categoryIncludes?.length || includesAny(product.category?.name, filter.categoryIncludes)
  const matchesName = !filter.nameIncludes?.length || includesAny(product.name, filter.nameIncludes)
  const excluded = Boolean(filter.nameExcludes?.length) && includesAny(product.name, filter.nameExcludes)

  return matchesBrand && matchesCategory && matchesName && !excluded
}

export function pickProducts(products: Product[], filter?: ProductFilterRule, limit = 8) {
  const filtered = products.filter((product) => matchesProductFilter(product, filter))

  return filtered
    .sort((a, b) => {
      if (a.isAvailable !== b.isAvailable) {
        return a.isAvailable ? -1 : 1
      }

      return a.price - b.price
    })
    .slice(0, limit)
}

/* ---------------------------------------------------------------- */
/* City page (home + /camera-rental-bangalore)                       */
/* ---------------------------------------------------------------- */

const BOOKING_STEPS = [
  "Pick your gear and dates on the site, or tell us what you're shooting and we'll suggest a kit.",
  `Send the booking on WhatsApp or call ${PHONE}. We confirm availability before you pay.`,
  `Collect from Kalyan Nagar, or have it delivered (from ${formatINR(DELIVERY_FROM)}, based on distance).`,
  "Return it at the agreed time. Billing runs in 24-hour blocks from pickup.",
]

export function buildMainCitySections(): SeoNarrativeSection[] {
  return [
    {
      title: "What you can rent",
      paragraphs: [
        "DSLR and mirrorless bodies from Canon, Sony and Nikon, vlogging and cinema cameras, camcorders, lenses for every common mount, DJI drones, GoPro and Insta360 action cameras, gimbals, video and photo lights, wireless mics and recorders, tripods, monitors, batteries and adapters.",
        "Every item on the site shows its current per-day rate and whether it's available right now, so you can build a kit before you message us.",
      ],
      bullets: [
        "Cameras for weddings, events, YouTube, reels and short films",
        "Lenses: wide, standard zoom, fast primes and telephoto",
        "Support gear: gimbals, lights, audio, tripods and power",
      ],
    },
    {
      title: "How booking works",
      paragraphs: [
        "Most bookings are confirmed on WhatsApp in a few messages. You don't need an account to ask about availability.",
      ],
      bullets: BOOKING_STEPS,
    },
    {
      title: "Pickup in Kalyan Nagar, delivery across Bangalore",
      paragraphs: [
        `All gear is handed over from one pickup point: ${PICKUP_ADDRESS_LINE}. We're open ${HOURS}; book first so the gear is checked and ready when you arrive.`,
        `If you can't come to Kalyan Nagar, we can deliver. Delivery starts at ${formatINR(DELIVERY_FROM)} and depends on the distance; we confirm the exact charge before you book.`,
      ],
    },
    {
      title: "Not sure what to rent?",
      paragraphs: [
        "Tell us what you're shooting, where and for how long. For a wedding that might be two bodies, a 24–70mm and a 70–200mm with spare batteries; for a YouTube channel, a mirrorless body, a wireless mic and a light; for a short film, a camera with a gimbal, audio and a small lighting kit. We'll suggest options from what's free on your dates.",
      ],
    },
  ]
}

export function buildMainCityFaqs(): FAQItem[] {
  return [
    {
      question: "How do I book a camera on rent in Bangalore?",
      answer: `Add the gear and your dates to the cart and send the booking on WhatsApp, or call ${PHONE}. We confirm availability before you pay, then you collect from Kalyan Nagar or we deliver.`,
    },
    {
      question: "Where is Book My DSLR located?",
      answer: `Our pickup point is at ${PICKUP_ADDRESS_LINE}. We're open ${HOURS}.`,
    },
    {
      question: "Do you deliver cameras in Bangalore?",
      answer: `Yes. Delivery starts at ${formatINR(DELIVERY_FROM)} and depends on the distance from Kalyan Nagar. We confirm the exact charge when you book.`,
    },
    {
      question: "How is the rental period counted?",
      answer: "In 24-hour blocks from the time you pick up. The minimum rental is one day, which suits single-day shoots, events and weddings.",
    },
    {
      question: "How much does it cost to rent a camera per day?",
      answer: "Each product shows its live per-day rate. Entry-level DSLRs are the cheapest option; full-frame mirrorless and cinema cameras cost more. Longer rentals can qualify for a duration discount.",
    },
    {
      question: "Is a security deposit required?",
      answer: "A refundable security deposit may apply for some equipment or for first-time renters. We tell you upfront when we confirm your booking.",
    },
  ]
}

/* ---------------------------------------------------------------- */
/* Collection / category pages                                       */
/* ---------------------------------------------------------------- */

export function buildCollectionSections({
  title,
  categoryLabel,
  audience,
}: {
  title: string
  categoryLabel: string
  audience: string
}): SeoNarrativeSection[] {
  const label = categoryLabel.toLowerCase()
  return [
    {
      title: `Renting ${label} in Bangalore`,
      paragraphs: [
        `${title} listed here are available to rent by the day from our Kalyan Nagar pickup point. Each item shows its current per-day rate and whether it's free right now. This range is popular with ${audience}.`,
        `To book, add the items and your dates to the cart and send it on WhatsApp, or call ${PHONE}. We confirm availability before you pay.`,
      ],
      bullets: BOOKING_STEPS,
    },
    {
      title: "Building a complete kit",
      paragraphs: [
        "Most shoots need more than one item. A camera usually needs a spare battery and memory card, often a second lens, and a tripod or gimbal for video. Audio and lighting make the biggest difference for interviews and YouTube. Tell us the shoot and we'll suggest add-ons that work with what you've picked.",
      ],
    },
  ]
}

export function buildCollectionFaqs(categoryLabel: string): FAQItem[] {
  const label = categoryLabel.replace(/ collection$/i, "").toLowerCase()
  return [
    {
      question: `How do I rent ${label} from Book My DSLR?`,
      answer: `Add the items and dates to your cart and send the booking on WhatsApp, or call ${PHONE}. We confirm availability, then you collect from Kalyan Nagar or we deliver (from ${formatINR(DELIVERY_FROM)}).`,
    },
    {
      question: "Is the price shown per day?",
      answer: "Yes. Every rate on the site is per day, billed in 24-hour blocks from pickup. Longer rentals can qualify for a duration discount.",
    },
    {
      question: "Can I see the gear before renting?",
      answer: `Yes. Gear is handed over at our Kalyan Nagar pickup point (${HOURS}), and you can check it there before you take it.`,
    },
  ]
}

/* ---------------------------------------------------------------- */
/* Product pages                                                     */
/* ---------------------------------------------------------------- */

const PAIRING: Record<string, string> = {
  cameras: "a spare battery and memory card, a second lens if you need a different focal length, and a tripod or gimbal for steady video. Add a wireless mic for vlogs and interviews.",
  lenses: "a camera body with the matching mount. Check the mount in the product name (Canon EF/EF-S, Canon RF, Sony E, Nikon F or Z); we also rent lens adapters for some combinations.",
  drones: "extra batteries for longer flying sessions. Before flying, check the DGCA Digital Sky airspace map: parts of Bangalore, including the areas around the airports, are restricted.",
  action: "mounts and spare batteries for the activity you're shooting, and a mic adapter if you need better audio.",
  gimbals: "a camera or phone within the gimbal's payload, plus a tripod for static shots.",
  lighting: "light stands, a softbox or diffuser for softer light, and enough power or batteries for the shoot length.",
  audio: "the right cable or adapter for your camera or phone, and spare batteries for wireless sets.",
  accessories: "the camera or kit it's meant for. Message us if you're not sure it fits your setup.",
}

export function buildProductSections(product: Product): SeoNarrativeSection[] {
  const { price } = getPricing(product)
  const group = groupOf(product).key
  const rate = price > 0 ? `${formatINR(price)} per day` : "a per-day rate"

  return [
    {
      title: `Renting the ${product.name}`,
      paragraphs: [
        `The ${product.name} rents for ${rate}, billed in 24-hour blocks from pickup. ${product.isAvailable ? "It's available right now" : "It's currently booked; message us for the next free dates"}.`,
        `Collect it from our pickup point at ${PICKUP_ADDRESS_LINE} (${HOURS}), or have it delivered anywhere in Bangalore from ${formatINR(DELIVERY_FROM)}, depending on distance.`,
      ],
      bullets: BOOKING_STEPS,
    },
    {
      title: "What to rent with it",
      paragraphs: [`Most renters pair it with ${PAIRING[group] ?? PAIRING.accessories}`],
    },
  ]
}

export function buildProductFaqs(product: Product): FAQItem[] {
  const { price } = getPricing(product)
  return [
    {
      question: `How much does it cost to rent the ${product.name}?`,
      answer: price > 0
        ? `${formatINR(price)} per day, billed in 24-hour blocks from pickup. Longer rentals can qualify for a duration discount.`
        : "The per-day rate is shown on this page. Billing runs in 24-hour blocks from pickup.",
    },
    {
      question: `Can I rent the ${product.name} for just one day?`,
      answer: "Yes. The minimum rental is one day (24 hours from pickup).",
    },
    {
      question: `How do I book the ${product.name}?`,
      answer: `Add it to the cart with your dates and send the booking on WhatsApp, or call ${PHONE}. We confirm availability before you pay.`,
    },
    {
      question: "Is a security deposit required?",
      answer: "A refundable security deposit may apply for some equipment or for first-time renters. We tell you upfront when we confirm your booking.",
    },
  ]
}

/** Rental pages and guides that answer the searches each category gets. */
const CATEGORY_LINKS: Record<string, InternalLink[]> = {
  "gopro-insta360": [
    { href: "/rentals/gopro-rental-bangalore", label: "GoPro Rental Bangalore", description: "GoPro action cameras on rent, by the day." },
    { href: "/rentals/insta360-rental-bangalore", label: "Insta360 Rental Bangalore", description: "360 and action cameras from Insta360 on rent." },
    { href: "/rentals/dji-osmo-pocket-rental-bangalore", label: "DJI Osmo Pocket Rental", description: "Pocket gimbal cameras for vlogs and travel." },
    { href: "/guides/osmo-pocket-3-vs-gopro", label: "Osmo Pocket 3 vs GoPro", description: "Which one to rent for your trip or shoot." },
  ],
  "gimbals-mobile-gimbals": [
    { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbal Rental", description: "Gimbals for DSLR and mirrorless cameras." },
    { href: "/rentals/mobile-gimbal-rental-bangalore", label: "Mobile Gimbal Rental", description: "Phone gimbals for reels and vlogs." },
    { href: "/guides/choosing-a-gimbal-for-your-camera", label: "Choosing a Gimbal", description: "Match the gimbal to your camera and lens." },
  ],
  drones: [
    { href: "/rentals/dji-mini-4-pro-rental-bangalore", label: "DJI Mini 4 Pro Rental", description: "A light drone for travel and event aerials." },
    { href: "/guides/drone-rules-bangalore-for-renters", label: "Drone Rules for Renters", description: "Where you can fly in Bangalore and what needs permission." },
  ],
}

export function buildCategoryLinks(category?: Category): InternalLink[] {
  const label = category?.name ?? "Rental Equipment"

  return [
    ...((category && CATEGORY_LINKS[category.slug]) || []),
    { href: "/camera-rental-bangalore", label: "Camera Rental Bangalore", description: "Pickup, delivery and rental areas across Bangalore." },
    { href: "/rental-equipment", label: "All Rental Equipment", description: `Go beyond ${label} and browse the full inventory.` },
    { href: "/contact", label: "Need a Custom Kit?", description: `Call or WhatsApp ${PHONE} and we'll put a kit together.` },
  ]
}
