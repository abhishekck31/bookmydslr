import { formatINR } from "@/lib/film"
import { siteConfig } from "@/lib/seo/site"
import { DELIVERY_FROM, PICKUP_ADDRESS_LINE } from "@/lib/seo/locality-content"
import { FAQItem, InternalLink, SeoNarrativeSection } from "@/lib/seo/types"

/*
 * Guides under /guides/*: how-to and comparison articles that help renters
 * choose, each linking to the /rentals page where they can book.
 * Same rules as gear-pages.ts: no typed prices, stock, ratings or reviews;
 * only well-known, stable specs; nothing the site doesn't already state
 * about policies (24-hour billing, pickup in Kalyan Nagar 8 am to 10 pm,
 * delivery from DELIVERY_FROM by distance, deposit may apply).
 */

export interface GuideConfig {
  slug: string
  addedOn: string
  title: string
  description: string
  h1: string
  intro: string
  sections: SeoNarrativeSection[]
  faqs: FAQItem[]
  /** The rental page this guide leads to, shown as the main call to action. */
  rentHref: string
  rentLabel: string
  internalLinks: InternalLink[]
}

const PHONE = siteConfig.phoneDisplay

export const guides: GuideConfig[] = [
  {
    slug: "how-to-rent-a-camera-in-bangalore",
    addedOn: "2026-12-25",
    title: "How to Rent a Camera in Bangalore: Step by Step",
    description:
      "How renting a camera from Book My DSLR works: choosing gear, booking on WhatsApp, pickup or delivery, the 24-hour billing and returning it.",
    h1: "How to Rent a Camera in Bangalore",
    intro:
      "Renting a camera for the first time? Here's how it works at Book My DSLR, from picking gear to giving it back, so there are no surprises on the day.",
    rentHref: "/camera-rental-bangalore",
    rentLabel: "Browse camera rentals",
    sections: [
      {
        title: "1. Decide what you're shooting",
        paragraphs: [
          "Start with the shoot, not the camera: a wedding, a YouTube video, a trip or a college film each need different gear. If you're unsure, message us what you're shooting, where and for how long, and we'll suggest a kit from what's free on your dates.",
        ],
      },
      {
        title: "2. Build your kit and pick dates",
        paragraphs: [
          "Every item on the site shows its per-day rate and whether it's available. Add the camera, lens and any extras (spare battery, mic, tripod) to the cart with your pickup and return times.",
        ],
      },
      {
        title: "3. Send the booking and get it confirmed",
        paragraphs: [
          `Send the cart on WhatsApp or call ${PHONE}. We confirm availability before you pay. A refundable security deposit may apply for some equipment or first-time renters; we tell you upfront if it does.`,
        ],
      },
      {
        title: "4. Collect it or have it delivered",
        paragraphs: [
          `Collect from ${PICKUP_ADDRESS_LINE}, open 8 am to 10 pm every day, or have it delivered across Bangalore from ${formatINR(DELIVERY_FROM)}, depending on distance. Check the gear before you leave: switch it on, take a test shot, and make sure batteries, chargers and caps are in the bag.`,
        ],
      },
      {
        title: "5. Shoot, then return on time",
        paragraphs: [
          "Billing runs in 24-hour blocks from the time you pick up, so a 6 pm pickup is due back by 6 pm the next day for a one-day rental. Return everything you took, packed as you got it. Longer rentals can qualify for a duration discount, so book the full stretch upfront if you'll need it for several days.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need an account to rent?",
        answer: "No. You can ask about availability and book on WhatsApp or by phone.",
      },
      {
        question: "What's the shortest rental?",
        answer: "One day, which is 24 hours from pickup.",
      },
      {
        question: "What if I need the gear for longer?",
        answer: `Message us or call ${PHONE} before the return time and we'll check whether it's free to extend.`,
      },
    ],
    internalLinks: [
      { href: "/rentals/camera-rental-price-bangalore", label: "Camera Rental Prices", description: "Live per-day ranges by gear type." },
      { href: "/guides/what-to-check-when-collecting-rental-gear", label: "Pickup Checklist", description: "What to check before you leave." },
      { href: "/how-it-works", label: "How It Works", description: "The short version." },
    ],
  },
  {
    slug: "what-to-check-when-collecting-rental-gear",
    addedOn: "2026-12-25",
    title: "What to Check When You Collect Rental Camera Gear",
    description:
      "A quick checklist for collecting a rented camera, lens, drone or gimbal: power, cards, sensor, accessories and a test shot before you leave.",
    h1: "What to Check When You Collect Rental Gear",
    intro:
      "Five minutes at pickup saves a ruined shoot. Run through this checklist before you leave with any rented camera, lens, drone or gimbal.",
    rentHref: "/rental-equipment",
    rentLabel: "Browse all rental gear",
    sections: [
      {
        title: "Camera body",
        bullets: [
          "Switch it on, take a photo and record a few seconds of video",
          "Check the battery is charged and the charger is in the bag",
          "Check the card slot works, and bring or ask about memory cards",
          "Look at the screen and viewfinder for anything unusual",
          "Note any marks or scratches and mention them before you leave",
        ],
        paragraphs: [],
      },
      {
        title: "Lenses",
        bullets: [
          "Front and rear caps are there",
          "Autofocus works on your camera and the zoom ring turns smoothly",
          "Glass looks clean, with no fog or scratches",
          "The mount matches your camera, or an adapter is included",
        ],
        paragraphs: [],
      },
      {
        title: "Drones, gimbals and audio",
        bullets: [
          "Drones: every battery charged, controller and propellers in the case, and the app works on your phone",
          "Gimbals: it powers on and balances with your camera and lens",
          "Mics: transmitters and receiver pair, and the right cable for your camera or phone is included",
        ],
        paragraphs: [
          "If anything is missing or doesn't work, say so at pickup. It's much easier to sort out there than in the middle of a shoot.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I test the gear at pickup?",
        answer: "Yes. Gear is handed over at our Kalyan Nagar pickup point, and you can check it there before you take it.",
      },
      {
        question: "What if something isn't working during the shoot?",
        answer: `Call ${PHONE} or WhatsApp us straight away and tell us what's happening.`,
      },
    ],
    internalLinks: [
      { href: "/guides/how-to-rent-a-camera-in-bangalore", label: "How to Rent a Camera", description: "The full booking process." },
      { href: "/rentals/dji-mini-4-pro-rental-bangalore", label: "Drone Rental", description: "Including what to check before you fly." },
      { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbals", description: "Matching a gimbal to your camera." },
    ],
  },
  {
    slug: "sony-fx3-vs-fx30",
    addedOn: "2026-12-25",
    title: "Sony FX3 vs FX30: Which Should You Rent?",
    description:
      "Sony FX3 or FX30 for your shoot? The differences in sensor, low light, lenses and cost, and which one suits weddings, ads and short films.",
    h1: "Sony FX3 vs FX30: Which to Rent",
    intro:
      "The Sony FX3 and FX30 look almost identical and share most of their controls. The real difference is the sensor, and that decides which one suits your shoot.",
    rentHref: "/rentals/sony-fx3-rental-bangalore",
    rentLabel: "Rent the Sony FX3",
    sections: [
      {
        title: "The main difference: sensor size",
        paragraphs: [
          "The FX3 has a full-frame sensor; the FX30 has a smaller Super 35 (APS-C) sensor. Full frame gives cleaner footage in dim light and a shallower depth of field with the same lens. Super 35 crops the image, so a lens looks about 1.5 times longer, which helps when you want reach from a zoom.",
        ],
      },
      {
        title: "What they share",
        bullets: [
          "Compact cinema body with a cooling fan for long takes",
          "S-Log3 and S-Cinetone picture profiles",
          "4K recording with high frame rates for slow motion",
          "Detachable top handle with XLR audio inputs",
          "Sony E-mount lenses",
        ],
        paragraphs: [],
      },
      {
        title: "Which to rent",
        bullets: [
          "Night scenes, dim wedding halls, concerts: FX3",
          "Interviews, daytime ads, events, student films: FX30",
          "Tighter budget: FX30, which usually costs less per day",
        ],
        paragraphs: [
          "Our FX30 listing comes with an 18-105mm power zoom; the FX3 is body only, so add a lens.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can both use the same lenses?",
        answer: "Yes. Both take Sony E-mount lenses. Full-frame lenses work on both; APS-C lenses are meant for the FX30.",
      },
      {
        question: "Is the FX30 a 'real' cinema camera?",
        answer: "Yes. It's part of Sony's Cinema Line, with the same log profiles and body design as the FX3.",
      },
    ],
    internalLinks: [
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "Super 35 with a power zoom." },
      { href: "/rentals/sony-a7s-iii-rental-bangalore", label: "Sony A7S III Rental", description: "Full frame with a viewfinder." },
      { href: "/rentals/music-video-equipment-rental-bangalore", label: "Music Video Kit", description: "Low-light cameras and RGB lights." },
    ],
  },
  {
    slug: "sony-a7-iii-vs-a7-iv",
    addedOn: "2026-12-25",
    title: "Sony A7 III vs A7 IV: Which Should You Rent?",
    description:
      "Sony A7 III or A7 IV for a wedding, portrait or event shoot? Resolution, video, autofocus and cost compared for renters.",
    h1: "Sony A7 III vs A7 IV: Which to Rent",
    intro:
      "Both are full-frame Sony all-rounders that wedding and event photographers rely on. The A7 IV is newer, but the A7 III is still a strong, lower-cost choice. Here's how to decide.",
    rentHref: "/rentals/sony-a7-iv-rental-bangalore",
    rentLabel: "Rent the Sony A7 IV",
    sections: [
      {
        title: "Key differences",
        bullets: [
          "Resolution: 24 MP on the A7 III, 33 MP on the A7 IV, so more room to crop",
          "Video: the A7 IV records 10-bit 4K, which grades better",
          "Screen: the A7 IV's flips fully to the side; the A7 III's only tilts",
          "Autofocus: both track eyes well; the A7 IV is newer and more refined",
        ],
        paragraphs: [],
      },
      {
        title: "Which to rent",
        paragraphs: [
          "For photo-first weddings, portraits and events, the A7 III is plenty and usually costs less per day. If you'll also film, or want more detail to crop, pick the A7 IV. Both have two card slots for backup and take every Sony E-mount lens we rent. We also have both as combos with a Sigma 24-70mm f/2.8.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do they use the same battery?",
        answer: "Yes, both use Sony's Z-series battery (NP-FZ100 type), so spares are interchangeable.",
      },
      {
        question: "Which is better in low light?",
        answer: "Both handle dim halls well. Pick the A7 IV if you want more detail to crop; pick the A7 III if cost matters more.",
      },
    ],
    internalLinks: [
      { href: "/rentals/sony-a7-iii-rental-bangalore", label: "Sony A7 III Rental", description: "Body or combo with Sigma 24-70mm." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Two-body kits with lenses and flash." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Lenses for both bodies." },
    ],
  },
  {
    slug: "osmo-pocket-3-vs-gopro",
    addedOn: "2026-12-25",
    title: "DJI Osmo Pocket 3 vs GoPro: Which to Rent for a Trip?",
    description:
      "Osmo Pocket or GoPro for your trip or vlog? Stabilisation, low light, water, mounting and audio compared, and which one to rent.",
    h1: "DJI Osmo Pocket 3 vs GoPro: Which to Rent",
    intro:
      "Both are small cameras people rent for trips and vlogs, but they're built for different things. The Osmo Pocket is a handheld gimbal camera; a GoPro is a tough, waterproof action camera.",
    rentHref: "/rentals/travel-camera-rental-bangalore",
    rentLabel: "See travel camera rentals",
    sections: [
      {
        title: "Where each one wins",
        bullets: [
          "Smooth walking vlogs and city footage: Osmo Pocket, with a real 3-axis gimbal",
          "Low light, cafes and evenings: Osmo Pocket 3, thanks to its larger 1-inch sensor",
          "Water, rain, rafting and snorkelling: GoPro, waterproof without a case",
          "Helmets, bikes and chest mounts: GoPro, made to be mounted",
          "Rough handling and drops: GoPro",
        ],
        paragraphs: [],
      },
      {
        title: "Audio and screens",
        paragraphs: [
          "The Osmo Pocket 3's rotating screen lets you switch between horizontal and vertical video and see yourself while you talk. GoPros have a front screen for framing. For speaking to camera with either, a clip-on wireless mic sounds much better than the built-in mics; GoPros need a mic adapter for that.",
        ],
      },
      {
        title: "Our pick",
        paragraphs: [
          "For a beach, adventure or bike trip, rent a GoPro. For a city break, a wedding's behind-the-scenes clips or daily vlogs, rent an Osmo Pocket. If the trip mixes both, many renters take one of each.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the Osmo Pocket waterproof?",
        answer: "No. Keep it away from water and heavy rain. Use a GoPro for anything wet.",
      },
      {
        question: "Which records better audio?",
        answer: "Both are fine for ambience. For talking, add a wireless mic to either.",
      },
    ],
    internalLinks: [
      { href: "/rentals/dji-osmo-pocket-rental-bangalore", label: "DJI Osmo Pocket Rental", description: "Pocket 3, Pocket 4 and 4P." },
      { href: "/rentals/gopro-rental-bangalore", label: "GoPro Rental", description: "HERO9 to HERO13 Black." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clip-on mics for vlogs." },
    ],
  },
  {
    slug: "dslr-vs-mirrorless-for-renters",
    addedOn: "2026-12-25",
    title: "DSLR vs Mirrorless: Which Camera Should You Rent?",
    description:
      "DSLR or mirrorless for your shoot? The real differences for renters: video, autofocus, size, lenses, battery life and cost per day.",
    h1: "DSLR vs Mirrorless: Which to Rent",
    intro:
      "Both take excellent photos. The right one for your rental depends on whether you're shooting video, how much you'll carry, and your budget.",
    rentHref: "/rentals/mirrorless-camera-rental-bangalore",
    rentLabel: "Browse mirrorless rentals",
    sections: [
      {
        title: "Where DSLRs still make sense",
        bullets: [
          "Lowest cost per day: entry Canon and Nikon DSLRs are our cheapest cameras",
          "Optical viewfinder with no lag",
          "Long battery life, since there's no electronic viewfinder",
          "Great for students and photo-only functions",
        ],
        paragraphs: [],
      },
      {
        title: "Where mirrorless wins",
        bullets: [
          "Video: most mirrorless bodies record 4K; many DSLRs we rent record Full HD",
          "Autofocus that tracks eyes and faces, for photos and video",
          "Smaller and lighter, easier to travel with",
          "What you see in the viewfinder is the final exposure",
        ],
        paragraphs: [
          "Mirrorless batteries drain faster, so rent a spare for a full day.",
        ],
      },
      {
        title: "Quick picks",
        bullets: [
          "First camera, photos only, tight budget: a Canon 1500D or Nikon D3400",
          "YouTube and reels: Sony ZV-E10 or Canon EOS R50",
          "Weddings and events: a full-frame mirrorless like the Sony A7 IV or Canon EOS R6 Mark II",
        ],
        paragraphs: [],
      },
    ],
    faqs: [
      {
        question: "Can I use DSLR lenses on a mirrorless camera?",
        answer: "Often yes, with an adapter. Canon EF lenses fit Canon R bodies with the RF-to-EF adapter and EOS M bodies with the EF-EOS M adapter. We rent both.",
      },
      {
        question: "Is mirrorless harder to use?",
        answer: "No. Both have auto modes, and many mirrorless cameras have simpler touch controls.",
      },
    ],
    internalLinks: [
      { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Rental", description: "Every Canon and Nikon DSLR." },
      { href: "/rentals/canon-1500d-rental-bangalore", label: "Canon 1500D Rental", description: "Beginner Canon DSLRs." },
      { href: "/rentals/sony-zv-e10-rental-bangalore", label: "Sony ZV-E10 Rental", description: "A creator mirrorless camera." },
    ],
  },
  {
    slug: "camera-rental-vs-buying",
    addedOn: "2026-12-25",
    title: "Camera Rental vs Buying: Which Makes Sense for You?",
    description:
      "Should you rent or buy a camera? When renting is smarter, when buying pays off, and how to use rentals to test gear before you buy.",
    h1: "Camera Rental vs Buying",
    intro:
      "A good camera kit is a big purchase, and gear keeps changing. Here's a simple way to decide whether to rent for your next shoot or buy.",
    rentHref: "/rentals/camera-rental-price-bangalore",
    rentLabel: "See current rental prices",
    sections: [
      {
        title: "Renting makes sense when",
        bullets: [
          "You shoot a few times a year: a wedding, a trip, a college project",
          "You need specialist gear for one job: a cinema camera, a long lens, a drone",
          "You want to try a camera before spending on it",
          "You need extra bodies or lenses for one big event",
        ],
        paragraphs: [],
      },
      {
        title: "Buying makes sense when",
        bullets: [
          "You shoot every week, for work or for a growing channel",
          "You need the camera at short notice, every time",
          "You've already rented the model and know it suits you",
        ],
        paragraphs: [],
      },
      {
        title: "A simple test",
        paragraphs: [
          "Add up the day rate of the kit you'd rent (each item shows it on the site) times the days you expect to shoot in a year. If that's a small part of the purchase price, keep renting. If it's close to it, and you'll keep shooting, buying may pay off. Many people do both: own a basic kit and rent the special pieces.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I rent a camera to test before buying?",
        answer: "Yes. Rent it for a day or two on a real shoot; it tells you more than any review.",
      },
      {
        question: "Are longer rentals cheaper per day?",
        answer: "Longer rentals can qualify for a duration discount. Ask us for a multi-day quote.",
      },
    ],
    internalLinks: [
      { href: "/rentals/camera-rental-price-bangalore", label: "Camera Rental Prices", description: "Live per-day ranges by gear type." },
      { href: "/guides/how-to-rent-a-camera-in-bangalore", label: "How to Rent a Camera", description: "The booking process step by step." },
      { href: "/rentals", label: "All Rental Pages", description: "Find the gear for your shoot." },
    ],
  },
  {
    slug: "choosing-a-gimbal-for-your-camera",
    addedOn: "2026-12-25",
    title: "How to Choose a Gimbal for Your Camera",
    description:
      "Which gimbal should you rent? Match payload to your camera and lens, phone vs camera gimbals, and tips for smooth footage.",
    h1: "How to Choose a Gimbal for Your Camera",
    intro:
      "A gimbal only works if it can carry and balance your setup. Here's how to pick the right size, and get smooth footage from the first take.",
    rentHref: "/rentals/camera-gimbal-rental-bangalore",
    rentLabel: "Rent a camera gimbal",
    sections: [
      {
        title: "Phone or camera gimbal?",
        paragraphs: [
          "Phone gimbals like the DJI Osmo Mobile are small and cheap, and only hold a phone. Camera gimbals like the DJI RS series hold mirrorless and cinema cameras. If you'll film on a phone, don't rent a camera gimbal: it won't grip or balance a phone properly.",
        ],
      },
      {
        title: "Match the gimbal to your weight",
        paragraphs: [
          "Weigh the camera with lens, battery, card and anything you'll mount on it. Then pick a gimbal rated comfortably above that. As a rough guide:",
        ],
        bullets: [
          "Light APS-C body with a small prime: DJI RS3 Mini",
          "Full-frame body with a 24-70mm f/2.8: DJI RS3, RSC 2 or RS 4",
          "Cinema camera with a monitor or transmitter: DJI RS 4 Pro",
        ],
      },
      {
        title: "Balance first, then shoot",
        paragraphs: [
          "Balance on all three axes with the motors off, so the camera stays put in any position. Lock the zoom, use a lens that doesn't extend when focusing, and walk heel to toe with bent elbows. Charge the gimbal fully; long shoot days need a power bank or a spare.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I change lenses on a gimbal?",
        answer: "You'll need to rebalance after each change, so choose one lens for gimbal shots if you can.",
      },
      {
        question: "Which gimbal suits a Sony FX3?",
        answer: "An FX3 with a mid-size lens suits the DJI RS 4. Add a monitor or wireless transmitter and the RS 4 Pro is safer.",
      },
    ],
    internalLinks: [
      { href: "/rentals/mobile-gimbal-rental-bangalore", label: "Mobile Gimbal Rental", description: "Phone gimbals for reels." },
      { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbal Rental", description: "DJI RS and Zhiyun gimbals." },
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "A popular gimbal camera." },
    ],
  },
  {
    slug: "drone-rules-bangalore-for-renters",
    addedOn: "2027-01-02",
    title: "Drone Rules in Bangalore: A Guide for Renters",
    description:
      "Where you can fly a rented drone in Bangalore, which zones need permission, and when a remote pilot licence is needed, from India's Drone Rules, 2021.",
    h1: "Drone Rules in Bangalore for Renters",
    intro:
      "Renting a drone for a trip, a wedding or a property shoot? Here is what India's Drone Rules, 2021 say about where you can fly and who needs a licence, in plain words. Rules can change, so always check DGCA's Digital Sky platform before you fly.",
    rentHref: "/rental-equipment/drones",
    rentLabel: "See drones on rent",
    sections: [
      {
        title: "Check the airspace map first",
        paragraphs: [
          "The Ministry of Civil Aviation's airspace map on DGCA's Digital Sky platform splits India into green, yellow and red zones. It is free to use and needs no login. Look up the exact spot you plan to fly from before the shoot, because zones can change and Bangalore has airports and other restricted areas.",
        ],
        bullets: [
          "Green zone: no permission is needed to fly, up to 400 feet, or up to 200 feet in the area 8 to 12 km from an operational airport's perimeter",
          "Yellow zone: you need permission from the air traffic control authority for that area",
          "Red zone: a no-drone zone, where flying needs approval from the Central Government",
        ],
      },
      {
        title: "Drone categories by weight",
        bullets: [
          "Nano: 250 grams or less",
          "Micro: more than 250 grams, up to 2 kg",
          "Small: more than 2 kg, up to 25 kg",
        ],
        paragraphs: [
          "The DJI Mini 4 Pro weighs under 250 g, so it's a nano drone. The DJI Phantom 4 weighs well over 250 g, so it's in the micro category.",
        ],
      },
      {
        title: "Do you need a remote pilot licence?",
        paragraphs: [
          "Under the Drone Rules, 2021, no remote pilot licence is needed to fly a nano drone, or a micro drone for non-commercial use. If you fly a micro or larger drone for paid or business work, the rules require a remote pilot licence from a DGCA-authorised drone school.",
          "If your shoot is for a client, check what your drone and your work need on Digital Sky before the shoot day.",
        ],
      },
      {
        title: "Good habits on the day",
        bullets: [
          "Check the zone again on the day you fly, at the exact spot",
          "Keep the drone in sight and away from crowds",
          "Ask the venue or property owner before you fly over their space",
          "Charge every battery the night before",
        ],
        paragraphs: [],
      },
    ],
    faqs: [
      {
        question: "Can I fly a drone anywhere in Bangalore?",
        answer: "No. Some areas, such as the zones around airports, are yellow or red on DGCA's Digital Sky airspace map and need permission. Check the map for your exact location before you fly.",
      },
      {
        question: "Do I need a licence to fly the DJI Mini 4 Pro?",
        answer: "It weighs under 250 g, which makes it a nano drone, and the Drone Rules, 2021 say nano drones don't need a remote pilot licence. You still have to follow the zone rules on the airspace map.",
      },
      {
        question: "What is the highest I can fly in a green zone?",
        answer: "Up to 400 feet, or up to 200 feet in the area 8 to 12 km from an operational airport's perimeter.",
      },
      {
        question: "Which drone should I rent for a first flight?",
        answer: `A light drone with obstacle sensing, such as the DJI Mini 4 Pro, is easiest to learn on. Call ${PHONE} and tell us what you're shooting.`,
      },
    ],
    internalLinks: [
      { href: "/rentals/dji-mini-4-pro-rental-bangalore", label: "DJI Mini 4 Pro Rental", description: "A light drone for travel and event aerials." },
      { href: "/rental-equipment/drones", label: "All Drones", description: "Every drone we rent, with daily rates." },
      { href: "/rentals/real-estate-photography-equipment-rental-bangalore", label: "Real Estate Photography", description: "Cameras, lenses and drones for property shoots." },
    ],
  },
]

{
  const seen = new Set<string>()
  for (const g of guides) {
    if (seen.has(g.slug)) throw new Error(`Duplicate /guides slug: ${g.slug}`)
    seen.add(g.slug)
  }
}
