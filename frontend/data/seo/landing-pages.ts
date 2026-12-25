import { formatINR } from "@/lib/film"
import { siteConfig } from "@/lib/seo/site"
import { gearLandingPages } from "@/data/seo/gear-pages"
import { DELIVERY_FROM, PICKUP_ADDRESS_LINE } from "@/lib/seo/locality-content"
import {
  MarketingLandingPageConfig,
  SeoNarrativeSection,
} from "@/lib/seo/types"

/*
 * Visible copy for /rentals/* pages. Write for renters, not search
 * engines: no talk of keywords, rankings or "intent". Facts only — the
 * product grid and its live prices come from the inventory.
 */

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("")
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
}

function buildIntentSections(config: {
  primaryKeyword: string
  keywordVariants: string[]
  gear: string[]
  audience: string[]
  locations: string[]
}): SeoNarrativeSection[] {
  return [
    {
      title: "What's popular in this range",
      paragraphs: [
        `Renters here usually book ${listJoin(config.gear)}. Every item above shows its current per-day rate and whether it's free right now; tap one for details and related gear.`,
        `It's a common choice for ${listJoin(config.audience)}. If you're not sure which model fits your shoot, message us the brief and we'll suggest options that are available on your dates.`,
      ],
    },
    {
      title: "How booking works",
      paragraphs: ["Most bookings are confirmed on WhatsApp in a few messages."],
      bullets: [
        "Add the gear and your dates to the cart, or just tell us what you're shooting.",
        `Send the booking on WhatsApp or call ${siteConfig.phoneDisplay}. We confirm availability before you pay.`,
        "Collect it, shoot, and return it at the agreed time. Billing runs in 24-hour blocks from pickup.",
      ],
    },
    {
      title: "Pickup and delivery",
      paragraphs: [
        `All gear is handed over from our pickup point at ${PICKUP_ADDRESS_LINE}, open 8 am to 10 pm every day.`,
        `We also deliver across Bangalore, including ${listJoin(config.locations)}. Delivery starts at ${formatINR(DELIVERY_FROM)} and depends on the distance; we confirm the charge before you book.`,
      ],
    },
  ]
}

function buildIntentFaqs(config: {
  primaryKeyword: string
  gearLabel: string
}): MarketingLandingPageConfig["faqs"] {
  return [
    {
      question: `How do I rent ${config.gearLabel}?`,
      answer: `Add the items and dates to your cart and send the booking on WhatsApp, or call ${siteConfig.phoneDisplay}. We confirm availability before you pay, then you collect from Kalyan Nagar or we deliver (from ${formatINR(DELIVERY_FROM)}).`,
    },
    {
      question: "Is the price per day?",
      answer: "Yes. Every rate on the site is per day, billed in 24-hour blocks from pickup. Longer rentals can qualify for a duration discount.",
    },
    {
      question: "Can I rent for just one day?",
      answer: "Yes. The minimum rental is one day (24 hours from pickup), which suits single-day shoots, events and weddings.",
    },
    {
      question: "Is a security deposit required?",
      answer: "A refundable security deposit may apply for some equipment or for first-time renters. We tell you upfront when we confirm your booking.",
    },
  ]
}

const coreLandingPages: MarketingLandingPageConfig[] = [
  {
    slug: "dslr-camera-rental-bangalore",
    title: "DSLR Camera Rental Bangalore | Book My DSLR",
    description: "Rent DSLR cameras in Bangalore with flexible daily plans, verified gear, and fast pickup from Kalyan Nagar.",
    h1: "DSLR Camera Rental in Bangalore",
    intro: "Find reliable DSLR camera rentals for weddings, events, creator shoots, photography practice, and college projects across Bangalore.",
    primaryKeyword: "DSLR camera rental Bangalore",
    keywordVariants: ["DSLR rental Bangalore", "cheap DSLR rental Bangalore", "camera on rent Bangalore"],
    heroBullets: [
      "Daily DSLR rentals for weddings, college shoots, and events",
      "Canon and Nikon DSLR bodies with lens add-ons",
      "Pickup from Kalyan Nagar and service across Bangalore",
    ],
    filter: {
      categoryIncludes: ["camera"],
      nameIncludes: ["canon", "nikon", "dslr", "eos", "d3", "d5", "d7", "1200", "1500", "700d", "80d"],
    },
    sections: buildIntentSections({
      primaryKeyword: "DSLR camera rental Bangalore",
      keywordVariants: ["DSLR rental Bangalore", "cheap DSLR rental Bangalore", "camera on rent Bangalore"],
      gear: ["entry-level DSLR bodies", "mid-range DSLR kits", "portrait lenses", "tripods"],
      audience: ["students", "wedding photographers", "event shooters", "new creators"],
      locations: ["Kalyan Nagar", "Hennur", "Koramangala", "Indiranagar"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "DSLR camera rental Bangalore", gearLabel: "DSLR cameras and accessories" }),
    internalLinks: [
      { href: "/cameras", label: "All Cameras", description: "Browse the broader camera rental inventory." },
      { href: "/rentals/cheap-dslr-rental-bangalore", label: "Budget DSLR Rentals", description: "Lower-cost DSLR options for one-day shoots and students." },
      { href: "/rentals/lens-rental-bangalore", label: "Lens Rental Bangalore", description: "Pair DSLR bodies with the right portrait, telephoto, or wide lens." },
      { href: "/guides/dslr-vs-mirrorless-for-renters", label: "DSLR vs Mirrorless", description: "Which type of camera to rent." },
    ],
  },
  {
    slug: "mirrorless-camera-rental-bangalore",
    title: "Mirrorless Camera Rental Bangalore | Book My DSLR",
    description: "Rent mirrorless cameras in Bangalore for YouTube, weddings, reels, and commercial shoots with fast support.",
    h1: "Mirrorless Camera Rental in Bangalore",
    intro: "Explore mirrorless camera rentals for content creation, YouTube, weddings, interviews, and brand campaigns in Bangalore.",
    primaryKeyword: "mirrorless camera rental Bangalore",
    keywordVariants: ["camera rental Bangalore", "camera on rent Bangalore", "professional camera rental Bangalore"],
    heroBullets: [
      "Mirrorless camera bodies from Sony, Canon, and Nikon",
      "Ideal for creators, videographers, and hybrid shooters",
      "Fast booking support from Bangalore's northeast corridor",
    ],
    filter: {
      // Sony/Nikon mirrorless categories don't contain "camera", so match on model names.
      nameIncludes: ["alpha", "a7", "a6", "zv-e", "fx3", "fx30", "eos r", "eos m", "m50", "m200", "z50", "z 50", "z5", "z6", "z fc", "r10", "r50", "mirrorless"],
      nameExcludes: ["mm", "adapter", "flash", "battery"],
    },
    sections: buildIntentSections({
      primaryKeyword: "mirrorless camera rental Bangalore",
      keywordVariants: ["camera rental Bangalore", "professional camera rental Bangalore", "camera on rent Bangalore"],
      gear: ["creator mirrorless bodies", "fast zoom lenses", "gimbals", "wireless audio"],
      audience: ["YouTubers", "wedding filmmakers", "brand teams", "course creators"],
      locations: ["Kalyan Nagar", "Hennur", "Whitefield", "HSR Layout"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "mirrorless camera rental Bangalore", gearLabel: "mirrorless camera kits" }),
    internalLinks: [
      { href: "/cameras", label: "Browse Camera Inventory", description: "See all camera bodies available to rent." },
      { href: "/rentals/sony-camera-rental-bangalore", label: "Sony Camera Rentals", description: "Popular mirrorless kits for creators and filmmakers." },
      { href: "/accessories", label: "Accessories and Audio", description: "Add gimbals, lights, mics, batteries, and support gear." },
    ],
  },
  {
    slug: "sony-camera-rental-bangalore",
    title: "Sony Camera Rental Bangalore | Book My DSLR",
    description: "Rent Sony mirrorless and video cameras in Bangalore for weddings, YouTube, ads, and commercial productions.",
    h1: "Sony Camera Rental in Bangalore",
    intro: "Access popular Sony camera bodies and creator-friendly kits for photography, filmmaking, interviews, and online content.",
    primaryKeyword: "Sony camera rental Bangalore",
    keywordVariants: ["Sony mirrorless camera rental Bangalore", "camera rental Bangalore", "professional camera rental Bangalore"],
    heroBullets: [
      "Sony Alpha and hybrid creator camera rentals",
      "Reliable autofocus, low-light performance, and video-ready kits",
      "Strong fit for YouTubers, agencies, and wedding teams",
    ],
    filter: {
      brandIncludes: ["sony"],
      // Sony body categories are "Sony Crop (APS-C) Mirrorless" / "Sony Full-Frame & E-Mount", not "camera".
      nameIncludes: ["alpha", "a7", "a6", "zv", "fx3", "fx30", "rx100", "nx"],
      nameExcludes: ["mm", "battery", "np-"],
    },
    sections: buildIntentSections({
      primaryKeyword: "Sony camera rental Bangalore",
      keywordVariants: ["Sony mirrorless camera rental Bangalore", "camera rental Bangalore", "professional camera rental Bangalore"],
      gear: ["Sony Alpha bodies", "portrait lenses", "creator zooms", "stabilization support"],
      audience: ["YouTubers", "reels creators", "wedding filmmakers", "commercial teams"],
      locations: ["Kalyan Nagar", "Indiranagar", "Koramangala", "Whitefield"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "Sony camera rental Bangalore", gearLabel: "Sony camera bodies and accessories" }),
    internalLinks: [
      { href: "/cameras", label: "Sony and Other Cameras", description: "Compare Sony bodies with other available camera options." },
      { href: "/rentals/mirrorless-camera-rental-bangalore", label: "Mirrorless Camera Rentals", description: "Explore broader creator and hybrid camera choices." },
      { href: "/rentals/lens-rental-bangalore", label: "Sony Lens Rentals", description: "Add portrait, wide, or telephoto glass to your camera booking." },
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "Full-frame cinema camera for ads and music videos." },
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "Hybrid full-frame body for photo and video." },
    ],
  },
  {
    slug: "canon-camera-rental-bangalore",
    title: "Canon Camera Rental Bangalore | Book My DSLR",
    description: "Rent Canon cameras in Bangalore for portraits, events, YouTube, and commercial shoots with flexible daily rentals.",
    h1: "Canon Camera Rental in Bangalore",
    intro: "Choose Canon camera rentals for photography, video, wedding coverage, interviews, and creator-led productions in Bangalore.",
    primaryKeyword: "Canon camera rental Bangalore",
    keywordVariants: ["Canon DSLR rental Bangalore", "camera on rent Bangalore", "professional camera rental Bangalore"],
    heroBullets: [
      "Canon DSLR and mirrorless camera rental options",
      "Strong fit for portrait, wedding, and event photographers",
      "Daily pricing and quick support for Bangalore shoots",
    ],
    filter: {
      brandIncludes: ["canon"],
      categoryIncludes: ["camera"],
    },
    sections: buildIntentSections({
      primaryKeyword: "Canon camera rental Bangalore",
      keywordVariants: ["Canon DSLR rental Bangalore", "camera on rent Bangalore", "professional camera rental Bangalore"],
      gear: ["Canon DSLR bodies", "Canon mirrorless cameras", "EF and RF lens options", "flash support"],
      audience: ["portrait photographers", "wedding teams", "event shooters", "students"],
      locations: ["Kalyan Nagar", "Hennur", "Jayanagar", "Electronic City"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "Canon camera rental Bangalore", gearLabel: "Canon camera kits" }),
    internalLinks: [
      { href: "/cameras", label: "All Camera Rentals", description: "Compare Canon bodies with Sony, Nikon, and other available gear." },
      { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Camera Rental Bangalore", description: "Browse DSLR-focused camera rentals." },
      { href: "/rentals/lens-rental-bangalore", label: "Canon Lens Rental Bangalore", description: "Add portrait zooms, primes, and event lenses." },
      { href: "/rentals/canon-eos-r6-mark-ii-rental-bangalore", label: "Canon EOS R6 Mark II", description: "Canon's full-frame wedding and event body." },
      { href: "/rentals/canon-eos-r50-rental-bangalore", label: "Canon EOS R50", description: "A light, easy mirrorless camera for beginners." },
    ],
  },
  {
    slug: "lens-rental-bangalore",
    title: "Lens Rental Bangalore | Book My DSLR",
    description: "Rent camera lenses in Bangalore for portraits, weddings, wildlife, creator shoots, and filmmaking projects.",
    h1: "Lens Rental in Bangalore",
    intro: "Book the right lens for portraits, weddings, interviews, travel films, product shoots, and commercial productions without buying expensive glass.",
    primaryKeyword: "lens rental Bangalore",
    keywordVariants: ["camera lens rental Bangalore", "Canon lens rental Bangalore", "Sony lens rental Bangalore"],
    heroBullets: [
      "Wide, portrait, telephoto, and creator lens options",
      "Pair lenses with Canon, Sony, Nikon, and cinema camera rentals",
      "Ideal for weddings, portraits, interviews, and product shoots",
    ],
    filter: {
      categoryIncludes: ["lens"],
    },
    sections: buildIntentSections({
      primaryKeyword: "lens rental Bangalore",
      keywordVariants: ["camera lens rental Bangalore", "Canon lens rental Bangalore", "Sony lens rental Bangalore"],
      gear: ["portrait primes", "24-70mm zooms", "70-200mm telephoto lenses", "wide-angle options"],
      audience: ["wedding photographers", "commercial shooters", "creators", "students"],
      locations: ["Kalyan Nagar", "Hennur", "Koramangala", "Marathahalli"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "lens rental Bangalore", gearLabel: "camera lenses" }),
    internalLinks: [
      { href: "/lenses", label: "Browse All Lenses", description: "See the current lens catalog and compare daily prices." },
      { href: "/cameras", label: "Camera Body Rentals", description: "Match your lens choice with a compatible camera body." },
      { href: "/rentals/professional-camera-rental-bangalore", label: "Professional Camera Rentals", description: "Ideal for commercial and wedding packages." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Premium Sony zooms and primes." },
      { href: "/rentals/telephoto-lens-rental-bangalore", label: "Telephoto Lenses", description: "Long lenses for wildlife, birds and sports." },
    ],
  },
  {
    slug: "filmmaking-equipment-rental-bangalore",
    title: "Filmmaking Equipment Rental Bangalore | Book My DSLR",
    description: "Rent filmmaking equipment in Bangalore including cinema cameras, lenses, gimbals, drones, lights, and audio gear.",
    h1: "Filmmaking Equipment Rental in Bangalore",
    intro: "Build full production kits for short films, ads, interviews, documentaries, corporate shoots, music videos, and branded content.",
    primaryKeyword: "filmmaking equipment rental Bangalore",
    keywordVariants: ["cinema camera rental Bangalore", "video equipment rental Bangalore", "professional camera rental Bangalore"],
    heroBullets: [
      "Cinema cameras, creator video kits, lights, audio, and support gear",
      "Best-fit page for DOPs, directors, production managers, and agencies",
      "Fast commercial rental support for Bangalore shoots",
    ],
    filter: {
      categoryIncludes: ["camera", "gimbal", "drone", "tripod", "flash", "mic", "light", "accessories"],
    },
    sections: buildIntentSections({
      primaryKeyword: "filmmaking equipment rental Bangalore",
      keywordVariants: ["cinema camera rental Bangalore", "video equipment rental Bangalore", "professional camera rental Bangalore"],
      gear: ["cinema and hybrid cameras", "lenses", "gimbals", "audio gear", "lighting", "support equipment"],
      audience: ["DOPs", "production houses", "agencies", "indie filmmakers"],
      locations: ["Kalyan Nagar", "Koramangala", "HSR Layout", "Electronic City"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "filmmaking equipment rental Bangalore", gearLabel: "filmmaking gear and support equipment" }),
    internalLinks: [
      { href: "/rental-equipment", label: "Complete Rental Inventory", description: "Browse all filmmaking categories in one place." },
      { href: "/accessories", label: "Accessories and Support Gear", description: "Gimbals, batteries, lights, mics, and other production essentials." },
      { href: "/camera-rental-bangalore", label: "Camera Rental Bangalore", description: "Pickup, delivery and rental areas across Bangalore." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "A complete small-crew package." },
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "Super 35 cinema camera with a power zoom." },
    ],
  },
  {
    slug: "professional-camera-rental-bangalore",
    title: "Professional Camera Rental Bangalore | Book My DSLR",
    description: "Rent professional cameras in Bangalore for weddings, commercial shoots, events, and creator productions.",
    h1: "Professional Camera Rental in Bangalore",
    intro: "Book dependable camera gear for paid client work, production jobs, high-pressure events, and premium creator shoots.",
    primaryKeyword: "professional camera rental Bangalore",
    keywordVariants: ["camera rental Bangalore", "camera on rent Bangalore", "best camera rental Bangalore"],
    heroBullets: [
      "Built for photographers, agencies, wedding teams, and production crews",
      "Premium cameras, lenses, and dependable support gear",
      "Availability confirmed on WhatsApp before you pay",
    ],
    filter: {
      categoryIncludes: ["camera"],
    },
    sections: buildIntentSections({
      primaryKeyword: "professional camera rental Bangalore",
      keywordVariants: ["camera rental Bangalore", "camera on rent Bangalore", "best camera rental Bangalore"],
      gear: ["professional camera bodies", "event-ready lenses", "backup batteries", "lighting and support kits"],
      audience: ["freelancers", "agencies", "wedding teams", "event professionals"],
      locations: ["Kalyan Nagar", "Indiranagar", "Whitefield", "JP Nagar"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "professional camera rental Bangalore", gearLabel: "professional camera systems" }),
    internalLinks: [
      { href: "/cameras", label: "Camera Rentals", description: "See camera bodies suited for paid assignments." },
      { href: "/rentals/lens-rental-bangalore", label: "Lens Rentals", description: "Build a complete pro kit with the right glass." },
      { href: "/services", label: "Production Services", description: "Explore adjacent production support and services." },
    ],
  },
  {
    slug: "cheap-dslr-rental-bangalore",
    title: "Cheap DSLR Rental Bangalore | Book My DSLR",
    description: "Affordable DSLR rentals in Bangalore for students, practice shoots, events, and short projects.",
    h1: "Cheap DSLR Rental in Bangalore",
    intro: "Get budget-friendly DSLR rentals without compromising on reliability, availability, or fast support for short shoots.",
    primaryKeyword: "cheap DSLR rental Bangalore",
    keywordVariants: ["budget DSLR rental Bangalore", "DSLR rental Bangalore", "camera on rent Bangalore"],
    heroBullets: [
      "Affordable DSLR options for one-day and weekend rentals",
      "Great fit for students, beginners, and short-format projects",
      "Budget pricing without losing access to real camera brands",
    ],
    filter: {
      categoryIncludes: ["camera"],
      nameIncludes: ["canon", "nikon", "1200", "1300", "1500", "3300", "3400", "5200", "5300", "5600"],
    },
    sections: buildIntentSections({
      primaryKeyword: "cheap DSLR rental Bangalore",
      keywordVariants: ["budget DSLR rental Bangalore", "DSLR rental Bangalore", "camera on rent Bangalore"],
      gear: ["entry-level DSLR bodies", "starter lenses", "tripods", "basic accessories"],
      audience: ["students", "beginners", "practice shooters", "one-day renters"],
      locations: ["Kalyan Nagar", "Hennur", "BTM Layout", "Hebbal"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "cheap DSLR rental Bangalore", gearLabel: "budget DSLR kits" }),
    internalLinks: [
      { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Camera Rental Bangalore", description: "See the full DSLR-focused landing page." },
      { href: "/cameras", label: "Browse Camera Inventory", description: "Compare entry-level and premium camera options." },
      { href: "/how-it-works", label: "How the Rental Process Works", description: "Understand verification, pickup, and return steps." },
    ],
  },
  {
    slug: "photography-equipment-rental-bangalore",
    title: "Photography Equipment Rental Bangalore | Book My DSLR",
    description: "Rent photography equipment in Bangalore including cameras, lenses, flashes, lights, tripods, and accessories.",
    h1: "Photography Equipment Rental in Bangalore",
    intro: "Access complete photography kits for portraits, ecommerce, weddings, events, food shoots, and creator-led productions.",
    primaryKeyword: "photography equipment rental Bangalore",
    keywordVariants: ["camera rental Bangalore", "lens rental Bangalore", "photography gear rental Bangalore"],
    heroBullets: [
      "Complete photography kits for portraits, products, and weddings",
      "Cameras, lenses, lights, flashes, tripods, and support gear",
      "Strong commercial page for photographers planning real shoots",
    ],
    filter: {
      categoryIncludes: ["camera", "lens", "flash", "tripod", "reflector", "battery", "light"],
    },
    sections: buildIntentSections({
      primaryKeyword: "photography equipment rental Bangalore",
      keywordVariants: ["camera rental Bangalore", "lens rental Bangalore", "photography gear rental Bangalore"],
      gear: ["camera bodies", "lenses", "flashes", "lights", "tripods", "reflectors"],
      audience: ["portrait photographers", "ecommerce teams", "wedding photographers", "brand creators"],
      locations: ["Kalyan Nagar", "Koramangala", "Indiranagar", "Jayanagar"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "photography equipment rental Bangalore", gearLabel: "photography equipment" }),
    internalLinks: [
      { href: "/rental-equipment", label: "All Rental Equipment", description: "Browse the full photography and video equipment catalog." },
      { href: "/lenses", label: "Lens Collection", description: "Find portrait, telephoto, and wide-angle lenses." },
      { href: "/accessories", label: "Lighting and Accessories", description: "Explore flashes, batteries, support gear, and lighting tools." },
    ],
  },
  {
    slug: "camera-gear-rental-india",
    title: "Camera Gear Rental India | Book My DSLR",
    description: "Explore camera gear rental for creators and production teams in India, anchored by a strong Bangalore rental base.",
    h1: "Camera Gear Rental in India",
    intro: "We rent from Bangalore. Shooting elsewhere in India? Collect the gear from our Kalyan Nagar pickup point before you travel, or call us to plan an outstation booking.",
    primaryKeyword: "camera gear rental India",
    keywordVariants: ["camera rental India", "camera on rent India", "video equipment rental India"],
    heroBullets: [
      "All gear is handed over from our Bangalore pickup point",
      "Useful for creators planning shoots while traveling to Bangalore",
      "Supports broader discovery beyond city-only search terms",
    ],
    filter: {
      categoryIncludes: ["camera", "lens", "gimbal", "drone", "tripod", "flash", "mic"],
    },
    sections: buildIntentSections({
      primaryKeyword: "camera gear rental India",
      keywordVariants: ["camera rental India", "camera on rent India", "video equipment rental India"],
      gear: ["cameras", "lenses", "audio gear", "drones", "lighting", "support accessories"],
      audience: ["traveling creators", "brands", "production managers", "outstation teams"],
      locations: ["Bangalore", "Kalyan Nagar", "Hennur", "Whitefield"],
    }),
    faqs: buildIntentFaqs({ primaryKeyword: "camera gear rental India", gearLabel: "camera gear" }),
    internalLinks: [
      { href: "/camera-rental-bangalore", label: "Bangalore Camera Rental", description: "Pickup, delivery and rental areas across Bangalore." },
      { href: "/rentals/filmmaking-equipment-rental-bangalore", label: "Filmmaking Equipment Rental", description: "Commercial production gear for teams landing in Bangalore." },
      { href: "/contact", label: "Contact for Outstation Shoots", description: "Reach out when you need a custom rental plan or delivery discussion." },
    ],
  },
]

/** Every /rentals/* page: the original category pages plus model and shoot-type pages. */
export const marketingLandingPages: MarketingLandingPageConfig[] = [
  ...coreLandingPages.map((page) => ({ kind: "category" as const, ...page })),
  ...gearLandingPages,
]

// Fail the build on a duplicated slug rather than silently shadowing a page.
{
  const seen = new Set<string>()
  for (const page of marketingLandingPages) {
    if (seen.has(page.slug)) throw new Error(`Duplicate /rentals slug: ${page.slug}`)
    seen.add(page.slug)
  }
}
