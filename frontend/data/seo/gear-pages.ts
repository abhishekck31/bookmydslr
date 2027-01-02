import { formatINR } from "@/lib/film"
import { siteConfig } from "@/lib/seo/site"
import { DELIVERY_FROM, PICKUP_ADDRESS_LINE } from "@/lib/seo/locality-content"
import { FAQItem, MarketingLandingPageConfig, SeoNarrativeSection } from "@/lib/seo/types"

/*
 * Model, gear-type and shoot-type pages under /rentals/*.
 *
 * Every page here must answer a real search from Search Console with gear
 * that is actually in the inventory. Rules (see the SEO plan in the
 * project files, "bookmydslr-seo/PLAN.md"):
 * - Write for renters. No talk of keywords or rankings in visible copy.
 * - Never type a price, stock count, rating or review. Prices and
 *   availability come from the live product grid and the page title.
 * - Only state camera specs that are well known and stable; when unsure,
 *   leave the spec out.
 * - Each page needs its own sections and FAQs. The shared booking block
 *   below is the only repeated copy.
 */

const PHONE = siteConfig.phoneDisplay

function bookingSection(gearLabel: string): SeoNarrativeSection {
  return {
    title: "Booking, pickup and delivery",
    paragraphs: [
      `Add the ${gearLabel} and your dates to the cart and send the booking on WhatsApp, or call ${PHONE}. We confirm availability before you pay. Billing runs in 24-hour blocks from pickup, and longer rentals can qualify for a duration discount.`,
      `Collect from ${PICKUP_ADDRESS_LINE} (8 am to 10 pm, every day), or have it delivered across Bangalore from ${formatINR(DELIVERY_FROM)}, depending on distance.`,
    ],
  }
}

const DEPOSIT_FAQ: FAQItem = {
  question: "Is a security deposit required?",
  answer:
    "A refundable security deposit may apply for some equipment or for first-time renters. We tell you upfront when we confirm your booking.",
}

function priceFaq(gearLabel: string): FAQItem {
  return {
    question: `What does it cost to rent the ${gearLabel} per day?`,
    answer: `Each item on this page shows its live per-day rate, billed in 24-hour blocks from pickup. Call ${PHONE} or WhatsApp us for a multi-day quote; longer rentals can qualify for a duration discount.`,
  }
}

export const gearLandingPages: MarketingLandingPageConfig[] = [
  /* ------------------------------------------------------------ */
  /* Sony cinema and mirrorless bodies                             */
  /* ------------------------------------------------------------ */
  {
    slug: "sony-fx3-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony FX3 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Sony FX3 full-frame cinema camera in Bangalore by the day. Pair it with G Master lenses, a DJI RS 4 gimbal and wireless audio.",
    h1: "Sony FX3 Rental in Bangalore",
    intro:
      "The Sony FX3 is the compact full-frame cinema camera many Bangalore crews pick for music videos, ads, weddings and documentary work. Rent it by the day, with or without lenses and support gear.",
    primaryKeyword: "Sony FX3 rent in Bangalore",
    keywordVariants: ["fx3 rental price", "fx3 rent per day", "sony fx3 for rent"],
    heroBullets: [
      "Full-frame cinema body for ads, music videos and weddings",
      "Add G Master lenses, a gimbal and wireless audio",
      "Pickup in Kalyan Nagar or delivery across Bangalore",
    ],
    filter: { nameIncludes: ["fx3"], nameExcludes: ["fx30"] },
    alsoShow: {
      nameIncludes: ["fe 24-70mm f/2.8 gm", "35mm f/1.4 gm", "85mm f/1.4 gm", "rs 4 gimbal", "pyro s", "zoom h6", "np-z100"],
    },
    sections: [
      {
        title: "Why crews rent the FX3",
        paragraphs: [
          "The FX3 puts a 12 MP full-frame sensor tuned for video into a small body with a built-in cooling fan, so it can record long takes without overheating. It shoots 4K up to 120 fps for slow motion, and offers S-Cinetone for a finished look straight from the camera or S-Log3 when you plan to grade.",
          "The detachable top handle adds two XLR inputs, so you can plug in professional microphones without a separate recorder. There's no viewfinder, which is why many shooters add an external monitor or work off the flip-out screen.",
        ],
      },
      {
        title: "Building an FX3 kit",
        paragraphs: [
          "Most FX3 bookings include a fast zoom for coverage and one or two primes for close-ups. On the Sony side we stock G Master lenses like the 24-70mm f/2.8, 35mm f/1.4 and 85mm f/1.4, plus Sigma and Samyang alternatives at lower rates.",
        ],
        bullets: [
          "Gimbal: the DJI RS 4 or RS 5 for moving shots",
          "Audio: a wireless lapel kit or a shotgun mic into the XLR handle",
          "Power: spare Sony batteries for a full shoot day",
          "Wireless video: the Hollyland Pyro S to send a live feed to a director's monitor",
        ],
      },
      bookingSection("FX3"),
    ],
    faqs: [
      priceFaq("Sony FX3"),
      {
        question: "Does the FX3 come with a lens?",
        answer:
          "The FX3 listing is the camera body. Add any Sony E-mount lens from the site, or tell us the shoot and we'll suggest a lens that's free on your dates.",
      },
      {
        question: "Should I rent the FX3 or the FX30?",
        answer:
          "Both use the same body style. The FX3 has a full-frame sensor with better low-light performance; the FX30 has a smaller Super 35 sensor and usually costs less per day. For dim venues and shallow focus, pick the FX3.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "The Super 35 sibling of the FX3, often at a lower day rate." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Fast zooms and primes that suit the FX3." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Kit", description: "Camera, audio, light and support for a small crew." },
      { href: "/guides/sony-fx3-vs-fx30", label: "FX3 vs FX30", description: "Which of the two to rent." },
    ],
  },
  {
    slug: "sony-fx30-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony FX30 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Sony FX30 Super 35 cinema camera with the E PZ 18-105mm F4 power zoom in Bangalore. Daily rates, pickup in Kalyan Nagar.",
    h1: "Sony FX30 Rental in Bangalore",
    intro:
      "The Sony FX30 is a Super 35 cinema camera in the same compact body as the FX3. Our listing comes with the Sony E PZ 18-105mm F4 G OSS power zoom, so it's ready to shoot interviews, events and short films.",
    primaryKeyword: "Sony FX30 rental Bangalore",
    keywordVariants: ["fx30 rent", "sony fx30 on rent", "cinema camera rental bangalore"],
    heroBullets: [
      "Super 35 cinema camera with an 18-105mm power zoom",
      "Good for interviews, events, ads and student films",
      "Add a gimbal, wireless mics and lights",
    ],
    filter: { nameIncludes: ["fx30"] },
    alsoShow: { nameIncludes: ["tamron 17-70mm", "sigma 30mm f/1.4", "rs 4 gimbal", "rode wireless go ii", "np-z100", "lilliput"] },
    sections: [
      {
        title: "What the FX30 is good at",
        paragraphs: [
          "The FX30 records 4K with S-Log3 and S-Cinetone picture profiles and has a cooling fan for long recording. Its Super 35 (APS-C) sensor adds a crop to every lens, which helps when you want more reach from a zoom.",
          "The included 18-105mm F4 power zoom covers wide to short-telephoto with smooth, motorised zooming, which suits interviews and stage events where you can't move closer.",
        ],
      },
      {
        title: "Lenses and extras that suit it",
        paragraphs: [
          "For low light or a softer background, add a fast APS-C lens such as the Sigma 30mm f/1.4 or the Tamron 17-70mm f/2.8. Full-frame Sony E-mount lenses fit too.",
        ],
        bullets: [
          "A DJI RS gimbal for walking shots",
          "Rode Wireless GO II or Hollyland Lark M2 for interviews",
          "An external monitor for focus pulling",
          "Spare Sony batteries for a full day",
        ],
      },
      bookingSection("FX30"),
    ],
    faqs: [
      priceFaq("Sony FX30"),
      {
        question: "Which lens comes with the FX30?",
        answer: "The listing includes the Sony E PZ 18-105mm F4 G OSS power zoom. You can add other Sony E-mount lenses from the site.",
      },
      {
        question: "Is the FX30 a good choice for a college short film?",
        answer:
          "Yes. It's a true cinema camera with log profiles for grading, and the kit lens covers most scenes. Add a wireless mic and a light or two and you have a complete small-crew setup.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "Full-frame version for low light and shallow focus." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "Everything a small crew needs for a shoot." },
      { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbals", description: "DJI RS gimbals sized for mirrorless and cinema bodies." },
    ],
  },
  {
    slug: "sony-a7-iii-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony A7 III Rental Bangalore | Body or Combo | Book My DSLR",
    description:
      "Rent the Sony A7 III full-frame mirrorless camera in Bangalore, body only or as a combo with the Sigma 24-70mm f/2.8. Daily rates.",
    h1: "Sony A7 III Rental in Bangalore",
    intro:
      "The Sony A7 III is a reliable full-frame all-rounder for weddings, portraits, events and travel. Rent the body on its own, or the combo with a Sigma 24-70mm f/2.8 so you have one lens that covers most of the day.",
    primaryKeyword: "rent Sony A7 III camera in Bangalore",
    keywordVariants: ["sony a7iii rent", "a7 iii rental bangalore", "sony a7m3 on rent"],
    heroBullets: [
      "Full-frame body for weddings, portraits and events",
      "Body only or combo with a Sigma 24-70mm f/2.8",
      "Fast primes and telephoto zooms to add",
    ],
    filter: { nameIncludes: ["a7 iii", "a7m3"], nameExcludes: ["a7r", "a7s"] },
    alsoShow: { nameIncludes: ["fe 85mm f/1.4 gm", "sigma 85mm", "sony fe 70–200mm", "fe 50mm f/1.8", "v860iii", "v1 pro flash"] },
    sections: [
      {
        title: "Why the A7 III is still a popular rental",
        paragraphs: [
          "It has a 24 MP full-frame sensor that handles dim halls and evening receptions well, dependable eye autofocus, in-body stabilisation and two SD card slots, which wedding photographers use to record a backup of every shot.",
          "It records 4K video too, so one body covers both photos and short clips. If video is the main job, the A7 IV or A7S III are stronger choices.",
        ],
      },
      {
        title: "Body only or the combo?",
        paragraphs: [
          "Pick the combo if you want a single versatile zoom: the Sigma 24-70mm f/2.8 covers group shots, candids and details. Pick the body only if you already own Sony E-mount lenses or want to build a kit with primes like an 85mm for portraits.",
        ],
        bullets: [
          "Portraits: an 85mm f/1.4 or the Sony 50mm f/1.8",
          "Stage and ceremony: a 70-200mm",
          "Indoor events: a Godox flash made for Sony",
        ],
      },
      bookingSection("A7 III"),
    ],
    faqs: [
      priceFaq("Sony A7 III"),
      {
        question: "What's included in the A7 III combo?",
        answer: "The combo listing pairs the A7 III body with a Sigma 24-70mm f/2.8 lens. The body-only listing has no lens.",
      },
      {
        question: "A7 III or A7 IV for a wedding?",
        answer:
          "Both work well. The A7 III costs less per day and is plenty for photos. The A7 IV has a higher-resolution sensor and better video options, so it suits a photographer who also films.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "Newer hybrid body with more resolution and better video." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Bodies, lenses and flashes for a full wedding day." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Premium Sony zooms and primes." },
      { href: "/guides/sony-a7-iii-vs-a7-iv", label: "A7 III vs A7 IV", description: "Which Sony to rent for your shoot." },
    ],
  },
  {
    slug: "sony-a7-iv-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony A7 IV Rental Bangalore | Book My DSLR",
    description:
      "Rent the Sony A7 IV in Bangalore, body only or with the Sigma 24-70mm f/2.8. The newer Sony A7 V is also available. Daily rates.",
    h1: "Sony A7 IV Rental in Bangalore",
    intro:
      "The Sony A7 IV is the hybrid full-frame camera for shooters who need strong photos and strong video from one body. Rent it on its own, as a combo with a Sigma 24-70mm f/2.8, or step up to the newer Sony A7 V.",
    primaryKeyword: "Sony A7 IV rental Bangalore",
    keywordVariants: ["sony a7iv rent", "sony a7m4 rent", "sony a7v rent"],
    heroBullets: [
      "33 MP full-frame hybrid for photo and video",
      "Body, combo with Sigma 24-70mm, or the newer A7 V",
      "Pairs with Sony G Master and Sigma lenses",
    ],
    filter: { nameIncludes: ["a7m4", "a7 v ", "a7 v mirrorless", "a75"] },
    alsoShow: { nameIncludes: ["fe 24-70mm f/2.8 gm", "16-35mm f/2.8 gm", "70-200mm f2.8 gm2", "rs3 gimbal", "dji mic mini", "np-z100"] },
    sections: [
      {
        title: "What the A7 IV adds",
        paragraphs: [
          "The A7 IV has a 33 MP full-frame sensor, so you can crop wedding and event photos and still print them large. For video it records 10-bit 4K, which holds up better when you colour-grade, and its autofocus tracks faces and eyes reliably for both stills and video.",
          "It uses the same Sony E mount as the rest of our Sony range, so any of our Sony, Sigma, Tamron or Samyang lenses fit.",
        ],
      },
      {
        title: "A7 IV or A7 V?",
        paragraphs: [
          "We also rent the Sony A7 V, the next generation of the same all-rounder line. If you've used it before or your client asks for it, book it; if not, the A7 IV is a proven choice with plenty of lens options. Message us your shoot and we'll tell you which one is free on your dates.",
        ],
      },
      bookingSection("A7 IV"),
    ],
    faqs: [
      priceFaq("Sony A7 IV"),
      {
        question: "Does the A7 IV come with a lens?",
        answer: "The body-only listing has no lens. The combo listing includes a Sigma 24-70mm f/2.8. Any Sony E-mount lens from the site will fit.",
      },
      {
        question: "Can I use the A7 IV for a full wedding day?",
        answer: "Yes. Bring or rent at least two spare batteries and two memory cards so you can record to both card slots for backup.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-a7-iii-rental-bangalore", label: "Sony A7 III Rental", description: "A lower-cost full-frame body for photo-first shoots." },
      { href: "/rentals/sony-a7s-iii-rental-bangalore", label: "Sony A7S III Rental", description: "Video-first full-frame body for low light." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Two-body wedding kits with lenses and flash." },
    ],
  },
  {
    slug: "sony-a7s-iii-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony A7S III Rental Bangalore | Book My DSLR",
    description:
      "Rent the Sony A7S III in Bangalore for low-light video, weddings and music videos. The older A7S II is also available. Daily rates.",
    h1: "Sony A7S III Rental in Bangalore",
    intro:
      "The Sony A7S III is a video-first full-frame camera known for clean footage in low light. It's a favourite for wedding films, concerts, music videos and night shoots. We also rent the older A7S II for simpler, lower-cost jobs.",
    primaryKeyword: "Sony A7S III rental Bangalore",
    keywordVariants: ["a7s3 rent", "sony a7siii on rent", "a7s ii rent"],
    heroBullets: [
      "Video-first full frame with strong low-light results",
      "4K up to 120 fps for slow motion",
      "A7S II available for lower-cost shoots",
    ],
    filter: { nameIncludes: ["a7s iii", "a7s ii"] },
    alsoShow: { nameIncludes: ["fe 24-70mm f/2.8 gm", "35mm f/1.4 gm", "rs 4 gimbal", "zoom h6", "pyro s", "np-z100"] },
    sections: [
      {
        title: "Why video shooters ask for the A7S III",
        paragraphs: [
          "Its 12 MP full-frame sensor has large pixels, which keeps noise low in dark venues. It records 10-bit 4K up to 120 fps, has in-body stabilisation and a fully articulating screen, and takes Sony's S-Log3 and S-Cinetone profiles.",
          "Compared with the FX3, it has a built-in viewfinder and no XLR handle, which suits run-and-gun shooters who work at eye level.",
        ],
      },
      {
        title: "A7S III or A7S II?",
        paragraphs: [
          "The A7S II records 8-bit 4K at up to 30 fps and has older autofocus. It's fine for simple interviews or a second angle on a budget. For grading, slow motion or tracking autofocus, choose the A7S III.",
        ],
      },
      bookingSection("A7S III"),
    ],
    faqs: [
      priceFaq("Sony A7S III"),
      {
        question: "Is the A7S III good for photos?",
        answer: "It takes good photos, but at 12 MP there's less room to crop. For a photo-first shoot, the A7 IV or A7 III is the better pick.",
      },
      {
        question: "What should I rent with it for a concert?",
        answer: "A fast lens such as a 35mm f/1.4 or 24-70mm f/2.8, a gimbal for moving shots, an audio recorder like the Zoom H6, and spare batteries.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "Cinema body with XLR inputs and a cooling fan." },
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "Hybrid body with higher resolution for photos." },
      { href: "/rentals/event-videography-equipment-rental-bangalore", label: "Event Video Kit", description: "Cameras, audio and support for event coverage." },
    ],
  },
  {
    slug: "sony-a6700-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony A6700 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Sony A6700 APS-C mirrorless camera in Bangalore for travel, reels and YouTube. Add fast Sigma and Tamron lenses. Daily rates.",
    h1: "Sony A6700 Rental in Bangalore",
    intro:
      "The Sony A6700 is a compact APS-C camera with strong autofocus and in-body stabilisation, a good fit for travel, reels, YouTube and small events. Rent the body and pick the lens that suits your shoot.",
    primaryKeyword: "Sony A6700 rent",
    keywordVariants: ["a6700 rental", "sony a6700 rent bangalore", "a6700 on rent"],
    heroBullets: [
      "Compact APS-C body with in-body stabilisation",
      "Strong subject-tracking autofocus for people and pets",
      "Fast Sigma and Tamron lenses to pair",
    ],
    filter: { nameIncludes: ["a6700"] },
    alsoShow: { nameIncludes: ["sigma 30mm f/1.4", "tamron 17-70mm", "sony 50mm f/1.8 (aps-c)", "55–210mm", "dji mic mini", "rs3 mini"] },
    sections: [
      {
        title: "Who the A6700 suits",
        paragraphs: [
          "It's light enough to carry all day on a trip, records 4K video up to 120 fps (with a crop at the highest frame rate), and its subject recognition locks onto faces, eyes and animals. In-body stabilisation helps with handheld walking shots.",
          "Its APS-C sensor makes every lens look about 1.5x longer, which is handy for portraits and wildlife at a distance.",
        ],
      },
      {
        title: "Lenses we'd pair with it",
        paragraphs: ["Choose one zoom for flexibility or one fast prime for low light and soft backgrounds."],
        bullets: [
          "Tamron 17-70mm f/2.8: one lens for most travel and event shots",
          "Sigma 30mm f/1.4: low light, vlogs and food",
          "Sony 55-210mm: zoom for sports days and distant subjects",
        ],
      },
      bookingSection("A6700"),
    ],
    faqs: [
      priceFaq("Sony A6700"),
      {
        question: "Does the A6700 come with a lens?",
        answer: "The A6700 listing is the body. Add a Sony E-mount lens from the site; APS-C and full-frame E-mount lenses both fit.",
      },
      {
        question: "A6700 or ZV-E10 for YouTube?",
        answer:
          "The ZV-E10 costs less and is built around vlogging. The A6700 adds in-body stabilisation, a viewfinder and better autofocus, so it's the better all-round camera if you also shoot photos.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "ZV-E10, Osmo Pocket and other creator cameras." },
      { href: "/rentals/mirrorless-camera-rental-bangalore", label: "Mirrorless Camera Rental", description: "All mirrorless bodies from Sony, Canon and Nikon." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clip-on mics for vlogs and interviews." },
    ],
  },
  {
    slug: "sony-g-master-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Sony G Master Lens Rental Bangalore | Book My DSLR",
    description:
      "Rent Sony G Master lenses in Bangalore: 24-70mm f/2.8 GM and GM II, 16-35mm GM, 35mm and 85mm f/1.4 GM, 70-200mm GM II. Daily rates.",
    h1: "Sony G Master Lens Rental in Bangalore",
    intro:
      "Sony's G Master lenses are its top line for sharpness, fast autofocus and smooth background blur. Rent the exact focal length you need for a wedding, ad or portrait shoot instead of buying a lens you'll use a few times a year.",
    primaryKeyword: "Sony lens rental Bangalore",
    keywordVariants: ["sony gm lens rent", "sony 35mm f1.4 gm rental", "sony 24-70 gm rent"],
    heroBullets: [
      "24-70mm f/2.8 GM and GM II, 16-35mm f/2.8 GM",
      "35mm and 85mm f/1.4 GM primes, 70-200mm f/2.8 GM II",
      "Fits every Sony E-mount body we rent",
    ],
    filter: { nameIncludes: [" gm", "gm2", "g master"], nameExcludes: ["camera"] },
    alsoShow: { nameIncludes: ["200-600mm"] },
    sections: [
      {
        title: "Which G Master lens to rent",
        paragraphs: ["Pick by what you're shooting and how close you can get."],
        bullets: [
          "24-70mm f/2.8 GM or GM II: the do-everything zoom for weddings and events",
          "16-35mm f/2.8 GM: interiors, real estate, landscapes and tight rooms",
          "35mm f/1.4 GM: storytelling, documentary and low-light video",
          "85mm f/1.4 GM: portraits and bride-groom close-ups with a soft background",
          "70-200mm f/2.8 GM II: ceremonies, stage shows and sports from a distance",
        ],
      },
      {
        title: "Lower-cost alternatives",
        paragraphs: [
          "If the shoot doesn't need G Master quality, Sigma, Tamron and Samyang make E-mount lenses at similar focal lengths for a lower day rate, such as the Sigma 24-70mm f/2.8 and Samyang 85mm f/1.4. For wildlife, the Sony FE 200-600mm G gives far more reach.",
        ],
      },
      bookingSection("lens"),
    ],
    faqs: [
      priceFaq("Sony G Master lenses"),
      {
        question: "Will these lenses work on a Sony APS-C camera like the A6700?",
        answer: "Yes. Full-frame E-mount lenses fit APS-C Sony bodies; the field of view just becomes about 1.5x narrower.",
      },
      {
        question: "What's the difference between the 24-70mm GM and GM II?",
        answer: "The GM II is the newer, lighter version with faster autofocus. Both give excellent results; the original GM usually costs a little less per day.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/35mm-lens-rental-bangalore", label: "35mm Lens Rental", description: "The everyday lens for travel, street and weddings." },
      { href: "/lenses", label: "All Lens Rentals", description: "Canon, Nikon, Sony and third-party lenses." },
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "A full-frame body to pair with G Master glass." },
      { href: "/rentals/telephoto-lens-rental-bangalore", label: "Telephoto Lenses", description: "Long lenses for wildlife, birds and sports." },
    ],
  },

  /* ------------------------------------------------------------ */
  /* Canon, Nikon, Blackmagic                                      */
  /* ------------------------------------------------------------ */
  {
    slug: "canon-eos-r50-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Canon EOS R50 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Canon EOS R50 with the RF-S 18-45mm lens in Bangalore. A light, easy mirrorless camera for beginners, vlogs and trips.",
    h1: "Canon EOS R50 Rental in Bangalore",
    intro:
      "The Canon EOS R50 is a small, easy mirrorless camera that comes with an 18-45mm kit lens. It's a good first camera to rent for a trip, a family function, a college project or your first YouTube videos.",
    primaryKeyword: "Canon R50 rent",
    keywordVariants: ["canon eos r50 rent", "canon r50 rental bangalore", "beginner camera on rent"],
    heroBullets: [
      "Light APS-C mirrorless with an 18-45mm kit lens",
      "Simple controls and a flip screen for vlogging",
      "Add RF lenses or adapt Canon EF lenses",
    ],
    filter: { nameIncludes: ["r50"] },
    alsoShow: { nameIncludes: ["rf 24–105mm f4-7.1", "mount adapter (rf to ef)", "ef 50mm f/1.8", "lp-e17", "rode wireless go"] },
    sections: [
      {
        title: "Why the R50 is a good first rental",
        paragraphs: [
          "It records 4K video, has a fully articulating screen you can flip to face you, and Canon's subject-tracking autofocus keeps faces sharp. The menus are friendly if you've only used a phone before.",
          "The 18-45mm kit lens covers wide group shots to light portraits. For a softer background, add a Canon EF 50mm f/1.8 with the RF-to-EF adapter.",
        ],
      },
      {
        title: "Useful add-ons",
        bullets: [
          "A spare Canon LP-E17 battery for a full day out",
          "The RF-to-EF mount adapter to use Canon EF lenses",
          "A wireless mic if you're speaking to the camera",
        ],
        paragraphs: [],
      },
      bookingSection("EOS R50"),
    ],
    faqs: [
      priceFaq("Canon EOS R50"),
      {
        question: "Which lens comes with the R50?",
        answer: "Our R50 listing includes the Canon RF-S 18-45mm kit lens.",
      },
      {
        question: "Can I use my Canon EF lenses on the R50?",
        answer: "Yes, with the Canon RF-to-EF mount adapter, which you can rent with the camera.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/canon-camera-rental-bangalore", label: "Canon Camera Rental", description: "All Canon DSLR and mirrorless bodies." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Compact cameras for creators." },
      { href: "/rentals/cheap-dslr-rental-bangalore", label: "Budget DSLR Rental", description: "The lowest-cost cameras for students and first-timers." },
      { href: "/rentals/canon-eos-m50-mark-ii-rental-bangalore", label: "Canon EOS M50 Mark II", description: "A compact Canon for vlogs and travel." },
    ],
  },
  {
    slug: "canon-eos-r6-mark-ii-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Canon EOS R6 Mark II Rental Bangalore | Book My DSLR",
    description:
      "Rent the Canon EOS R6 Mark II full-frame mirrorless camera in Bangalore for weddings, events and video. Add RF or adapted EF lenses.",
    h1: "Canon EOS R6 Mark II Rental in Bangalore",
    intro:
      "The Canon EOS R6 Mark II is Canon's full-frame workhorse for weddings, events and hybrid photo-video shoots. Rent the body and add RF lenses, or use Canon EF lenses through an adapter.",
    primaryKeyword: "Canon R6 Mark II rental Bangalore",
    keywordVariants: ["canon r6 ii rent", "canon r6 mark ii on rent", "canon full frame camera rental"],
    heroBullets: [
      "24 MP full-frame body with in-body stabilisation",
      "Reliable eye autofocus for weddings and events",
      "Use RF lenses or Canon EF lenses with an adapter",
    ],
    filter: { nameIncludes: ["r6 mark ii"] },
    alsoShow: { nameIncludes: ["rf 24–105mm f/4 l", "mount adapter (rf to ef)", "ef 85mm f/1.8", "tamron sp 24–70mm", "ef 100–400mm", "v1 flash for canon", "lp-e6"] },
    sections: [
      {
        title: "What makes the R6 Mark II a wedding favourite",
        paragraphs: [
          "Its full-frame sensor keeps photos clean in dim halls, its autofocus follows eyes and faces through a busy ceremony, and in-body stabilisation helps with slower shutter speeds and handheld video. Two card slots let you keep a backup of every frame.",
        ],
      },
      {
        title: "Lenses for the R6 Mark II",
        paragraphs: [
          "Start with the Canon RF 24-105mm f/4 L for coverage. With the RF-to-EF adapter you can also use our Canon EF lenses, such as the 85mm f/1.8 for portraits, the Tamron 24-70mm f/2.8 for low light, or the 100-400mm for distant moments.",
        ],
      },
      bookingSection("EOS R6 Mark II"),
    ],
    faqs: [
      priceFaq("Canon EOS R6 Mark II"),
      {
        question: "Does the R6 Mark II use the same battery as older Canon cameras?",
        answer: "It uses Canon LP-E6 type batteries, the same family as the Canon 5D and 80D series. Rent spares from the batteries section.",
      },
      {
        question: "Is the R6 Mark II body only?",
        answer: "Yes, the listing is the body. Add a lens and, if you want to use EF lenses, the RF-to-EF adapter.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/canon-camera-rental-bangalore", label: "Canon Camera Rental", description: "Every Canon body in the inventory." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Two-body kits with lenses and flash." },
      { href: "/rental-equipment/canon-rf-lenses", label: "Canon RF Lenses", description: "Native lenses for Canon mirrorless bodies." },
    ],
  },
  {
    slug: "nikon-camera-rental-bangalore",
    kind: "brand",
    addedOn: "2026-12-20",
    title: "Nikon Camera Rental Bangalore | DSLR and Z | Book My DSLR",
    description:
      "Rent Nikon DSLRs and Z mirrorless cameras in Bangalore: D850, D7500, D5600, D3400, Z50, Z30 and more, with Nikon-mount lenses.",
    h1: "Nikon Camera Rental in Bangalore",
    intro:
      "We rent Nikon DSLRs from beginner D3000-series bodies to the 45.7 MP D850, plus Nikon Z mirrorless cameras and Nikon-mount lenses. If you already shoot Nikon, you can rent a body that matches the controls you know.",
    primaryKeyword: "Nikon camera rental Bangalore",
    keywordVariants: ["nikon dslr on rent bangalore", "nikon d850 rent", "nikon z50 rent"],
    heroBullets: [
      "Beginner to pro Nikon DSLRs, including the D850",
      "Nikon Z50 and Z30 mirrorless kits",
      "Nikon F-mount lenses from Nikon, Sigma and Tamron",
    ],
    filter: { nameIncludes: ["d3200", "d3300", "d3400", "d5200", "d5300", "d5600", "d610", "d7200", "d7500", "d850", "z50", "z 30"] },
    alsoShow: { nameIncludes: ["nikon 50mm", "24-120mm", "tamron 70-200mm f2.8 lense (nikon", "sigma 150–500mm (nikon", "en-el14a"] },
    sections: [
      {
        title: "Which Nikon to rent",
        bullets: [
          "D3200, D3300, D3400, D5200: simple and light for students and first-timers",
          "D5300 and D5600: flip screen and dual-lens kits for travel and functions",
          "D7200 and D7500: faster handling for events and sports",
          "D610 and D850: full frame for weddings, portraits and landscapes",
          "Z50 and Z30: compact mirrorless for vlogs and travel",
        ],
        paragraphs: [],
      },
      {
        title: "Nikon lenses we stock",
        paragraphs: [
          "For F-mount DSLRs we have the Nikon 50mm f/1.8, the AF-S 24-120mm f/4, a Tamron 70-200mm f/2.8 and Sigma's 150-500mm and 24mm f/1.4 Art. For Z mirrorless there's the Z DX 50-250mm. Check the mount in each product name before you book.",
        ],
      },
      bookingSection("Nikon camera"),
    ],
    faqs: [
      priceFaq("Nikon cameras"),
      {
        question: "Do the Nikon DSLRs come with a lens?",
        answer: "Some do: listings marked 'with lens', 'dual lens' or 'kit' include lenses. Others, like the D850, are body only. The product name says which.",
      },
      {
        question: "Will Nikon DSLR lenses fit the Z50?",
        answer: "F-mount lenses need Nikon's FTZ adapter to fit Z cameras. Message us before booking and we'll suggest a combination that works.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rental-equipment/nikon-cameras-lenses", label: "Nikon Cameras and Lenses", description: "The full Nikon DSLR and lens category." },
      { href: "/rental-equipment/nikon-mirrorless", label: "Nikon Mirrorless", description: "Z-series bodies and lenses." },
      { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Rental Bangalore", description: "Canon and Nikon DSLRs side by side." },
      { href: "/rentals/nikon-d850-rental-bangalore", label: "Nikon D850 Rental", description: "45.7 MP full frame for weddings and detail." },
    ],
  },
  {
    slug: "blackmagic-pocket-cinema-camera-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Blackmagic Pocket Cinema Camera 4K Rental Bangalore",
    description:
      "Rent the Blackmagic Pocket Cinema Camera 4K with an OM System 40-150mm lens in Bangalore. Shoot Blackmagic RAW or ProRes for grading.",
    h1: "Blackmagic Pocket Cinema Camera 4K Rental in Bangalore",
    intro:
      "The Blackmagic Pocket Cinema Camera 4K records Blackmagic RAW and ProRes, which gives colourists the most room to grade. Our listing comes with an OM System 40-150mm f/4-5.6 zoom.",
    primaryKeyword: "cinema camera rental in Bangalore",
    keywordVariants: ["blackmagic camera rent bangalore", "bmpcc 4k rental", "cinema camera on rent"],
    heroBullets: [
      "Blackmagic RAW and ProRes recording",
      "Micro Four Thirds mount, with a 40-150mm zoom",
      "Suits short films, music videos and ads",
    ],
    filter: { brandIncludes: ["blackmagic"] },
    alsoShow: { nameIncludes: ["lp-e6", "zoom h6", "lilliput", "rs4 pro", "tl60"] },
    sections: [
      {
        title: "What to know before you rent it",
        paragraphs: [
          "The camera has a large 5-inch rear screen and records to SD or CFast cards, or to an external SSD over USB-C. RAW and ProRes files are large, so plan for fast cards or a drive and time to offload.",
          "Battery life is short. It takes Canon LP-E6 type batteries, which we rent separately; bring several for a shoot day. There's no in-body stabilisation, so use a tripod, a slider or a gimbal for steady shots.",
        ],
      },
      {
        title: "A small-crew kit around it",
        bullets: [
          "Several LP-E6 batteries",
          "A Zoom H6 recorder for clean sound",
          "A DJI RS gimbal or a slider for movement",
          "An LED kit like the Godox TL60 tubes for lighting",
        ],
        paragraphs: [],
      },
      bookingSection("Blackmagic Pocket Cinema Camera 4K"),
    ],
    faqs: [
      priceFaq("Blackmagic Pocket Cinema Camera 4K"),
      {
        question: "Which lens comes with it?",
        answer: "The listing includes an OM System M.Zuiko Digital ED 40-150mm f/4-5.6 Micro Four Thirds zoom.",
      },
      {
        question: "Is it a good first cinema camera?",
        answer:
          "It's rewarding but less forgiving than a Sony FX30: manual focus is the norm and RAW needs grading. If you want autofocus and simpler files, the FX30 is easier.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "Audio, lights and support for a full shoot." },
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "Autofocus cinema camera with a power zoom." },
      { href: "/rental-equipment/cinematic", label: "Cinema Cameras", description: "The full cinema camera category." },
    ],
  },

  /* ------------------------------------------------------------ */
  /* Compact and action cameras                                    */
  /* ------------------------------------------------------------ */
  {
    slug: "dji-osmo-pocket-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "DJI Osmo Pocket 3 and Pocket 4 Rental Bangalore",
    description:
      "Rent the DJI Osmo Pocket 3, Osmo Pocket 4 Creator Combo or Pocket 4P Vlog Combo in Bangalore. Pocket-sized gimbal cameras for vlogs and travel.",
    h1: "DJI Osmo Pocket Rental in Bangalore",
    intro:
      "DJI's Osmo Pocket cameras put a stabilised camera on a handheld gimbal small enough for a shirt pocket. We rent the Osmo Pocket 3, the Osmo Pocket 4 Creator Combo and the Osmo Pocket 4P Vlog Combo.",
    primaryKeyword: "DJI Osmo Pocket 3 rent",
    keywordVariants: ["dji osmo pocket 4 rent", "osmo pocket 4p rent", "osmo pocket rental bangalore"],
    heroBullets: [
      "Osmo Pocket 3, Pocket 4 Creator Combo and Pocket 4P Vlog Combo",
      "Smooth gimbal footage without extra gear",
      "Good for travel vlogs, reels, weddings and events",
    ],
    filter: { nameIncludes: ["osmo pocket"] },
    alsoShow: { nameIncludes: ["dji mic mini", "rode wireless go ii", "gorillapod"] },
    sections: [
      {
        title: "Why creators rent an Osmo Pocket",
        paragraphs: [
          "The built-in 3-axis gimbal keeps footage smooth while you walk, and face tracking keeps you in frame when you hold it at arm's length. It's light enough to carry all day and quick to pull out for a moment you'd miss with a bigger camera.",
          "The Osmo Pocket 3 has a 1-inch sensor and a rotating touchscreen that switches between horizontal and vertical video, so one camera covers YouTube and reels.",
        ],
      },
      {
        title: "Pocket 3, Pocket 4 or Pocket 4P?",
        paragraphs: [
          "The Pocket 4 and Pocket 4P are DJI's newer generation; the combos include extra accessories for creators. The Pocket 3 is a proven option and usually costs less per day. If you aren't sure which to book, message us what you're filming and we'll tell you which is free.",
        ],
      },
      bookingSection("Osmo Pocket"),
    ],
    faqs: [
      priceFaq("DJI Osmo Pocket"),
      {
        question: "Can I record good audio with an Osmo Pocket?",
        answer: "The built-in mics are fine for ambience. For speaking to camera, add a wireless mic such as the DJI Mic Mini 2S, which you can rent with it.",
      },
      {
        question: "Is the Osmo Pocket good for a wedding?",
        answer: "It's popular for candid behind-the-scenes clips and reels at weddings. For the main coverage, most teams still use a mirrorless camera.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "More compact cameras for creators." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clip-on mics that pair with the Pocket." },
      { href: "/rental-equipment/vlogging-cameras", label: "Vlogging Cameras", description: "The full vlogging camera category." },
      { href: "/guides/osmo-pocket-3-vs-gopro", label: "Osmo Pocket vs GoPro", description: "Which to take on a trip." },
    ],
  },
  {
    slug: "gopro-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "GoPro Rental Bangalore | HERO13, 12, 11 | Book My DSLR",
    description:
      "Rent a GoPro in Bangalore: HERO13, HERO12, HERO11, HERO10 and HERO9 Black, plus the DJI Osmo Action 5 Pro. Daily rates, pickup or delivery.",
    h1: "GoPro Rental in Bangalore",
    intro:
      "Rent a GoPro for a trek, a bike ride, a beach trip or underwater shots. We stock GoPro HERO9 to HERO13 Black, the Max Lens Mod and a mic adapter, plus DJI's Osmo Action 5 Pro as an alternative.",
    primaryKeyword: "GoPro rental Bangalore",
    keywordVariants: ["go pro rent bangalore", "gopro for rent", "action camera rental bangalore"],
    heroBullets: [
      "GoPro HERO9 to HERO13 Black",
      "DJI Osmo Action 5 Pro Adventure Combo",
      "Max Lens Mod and 3.5mm mic adapter",
    ],
    filter: { nameIncludes: ["gopro", "osmo action"], nameExcludes: ["mic adapter", "lens mod"] },
    alsoShow: { nameIncludes: ["gopro max lens mod", "gopro mic adapter", "gorillapod"] },
    sections: [
      {
        title: "Which action camera to rent",
        bullets: [
          "HERO13 Black: the newest GoPro, for the best image quality",
          "HERO12 and HERO11 Black: excellent stabilisation at a lower rate",
          "HERO9 and HERO10 Black: the budget pick for a trek or a road trip",
          "DJI Osmo Action 5 Pro: a strong alternative if you prefer DJI",
        ],
        paragraphs: [
          "All of these are waterproof without a housing for swimming and snorkelling depths, and all record stabilised 4K or higher.",
        ],
      },
      {
        title: "Tips before your trip",
        paragraphs: [
          "Charge every battery the night before and carry a power bank; action cameras drain fast in 4K. Format the card in the camera before you start, and rinse the camera in fresh water after the sea. Tell us the activity and we'll suggest the right mount.",
        ],
      },
      bookingSection("GoPro"),
    ],
    faqs: [
      priceFaq("GoPro"),
      {
        question: "Can I take a rented GoPro underwater?",
        answer:
          "The HERO9 to HERO13 Black are waterproof for swimming and snorkelling without a housing. For diving, ask us first so we can check what depth your plan needs.",
      },
      {
        question: "Can I rent a GoPro for a multi-day trip outside Bangalore?",
        answer: "Yes. Book the full trip dates; billing runs in 24-hour blocks and longer rentals can qualify for a duration discount.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/insta360-rental-bangalore", label: "Insta360 Rental", description: "360-degree cameras for treks and rides." },
      { href: "/rental-equipment/gopro-insta360", label: "GoPro and Insta360", description: "The full action camera category." },
      { href: "/rentals/dji-osmo-pocket-rental-bangalore", label: "DJI Osmo Pocket Rental", description: "Pocket gimbal cameras for travel vlogs." },
      { href: "/rentals/travel-camera-rental-bangalore", label: "Travel Camera Rental", description: "Which camera to take on your trip." },
    ],
  },
  {
    slug: "insta360-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Insta360 Rental Bangalore | X5, X4, X3 | Book My DSLR",
    description:
      "Rent an Insta360 360-degree camera in Bangalore: X5, X5 Essentials Kit, X4, ONE X3 and ONE R. Daily rates, pickup in Kalyan Nagar.",
    h1: "Insta360 Rental in Bangalore",
    intro:
      "Insta360 cameras record in every direction at once, so you choose the framing later. They're popular for bike rides, treks, travel reels, real-estate walkthroughs and events.",
    primaryKeyword: "Insta360 for rent in Bangalore",
    keywordVariants: ["insta 360 rent", "insta360 x5 rent", "insta 360 rental bangalore"],
    heroBullets: [
      "Insta360 X5 and X5 Essentials Kit",
      "Insta360 X4, ONE X3 and ONE R",
      "Reframe 360 footage into normal video later",
    ],
    filter: { nameIncludes: ["insta360"] },
    alsoShow: { nameIncludes: ["gorillapod", "monopod"] },
    sections: [
      {
        title: "How 360 cameras help",
        paragraphs: [
          "Because the camera captures the full sphere, you don't need to aim it. Afterwards, in the Insta360 app, you pick the angle, add pans, or cut a normal flat video for YouTube or a vertical reel. The selfie stick disappears from the shot because it sits in the blind spot between the two lenses.",
        ],
      },
      {
        title: "Which Insta360 to rent",
        bullets: [
          "X5 or X5 Essentials Kit: the newest model, for the cleanest footage",
          "X4: high-resolution 360 at a lower day rate",
          "ONE X3: a budget 360 camera for trips",
          "ONE R: a modular action camera",
        ],
        paragraphs: [
          "Editing 360 footage takes a phone or laptop with the Insta360 app and some free storage; files are large.",
        ],
      },
      bookingSection("Insta360"),
    ],
    faqs: [
      priceFaq("Insta360"),
      {
        question: "Does a selfie stick come with the Insta360?",
        answer: "Ask when you book; kit contents vary by listing. The X5 Essentials Kit includes more accessories than the camera-only listing.",
      },
      {
        question: "Can I use it on a bike helmet?",
        answer: "Yes, with the right mount. Tell us how you'll mount it and we'll check what's available with your booking.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/gopro-rental-bangalore", label: "GoPro Rental", description: "Action cameras for treks and water." },
      { href: "/rental-equipment/gopro-insta360", label: "GoPro and Insta360", description: "The full action camera category." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Cameras built for creators." },
    ],
  },

  /* ------------------------------------------------------------ */
  /* Support, audio, intercom, lenses                              */
  /* ------------------------------------------------------------ */
  {
    slug: "camera-gimbal-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Camera Gimbal Rental Bangalore | DJI RS 4, RS 5",
    description:
      "Rent a camera gimbal in Bangalore: DJI RS 5, RS 4, RS 4 Pro, RS3, RS3 Mini, RSC 2, Ronin-S and Zhiyun Crane. Match it to your camera's weight.",
    h1: "Camera Gimbal Rental in Bangalore",
    intro:
      "A 3-axis gimbal turns walking shots into smooth, cinematic movement. We rent DJI RS gimbals from the light RS3 Mini to the RS 4 Pro and RS 5, plus Zhiyun Crane models.",
    primaryKeyword: "gimbal rent in Bangalore",
    keywordVariants: ["gimbal for rent bangalore", "dji rs4 rent", "camera gimbal on rent"],
    heroBullets: [
      "DJI RS 5, RS 4, RS 4 Pro, RS3 and RS3 Mini",
      "DJI RSC 2, Ronin-S and Zhiyun Crane 2 and 3S",
      "Matched to your camera and lens weight",
    ],
    filter: { categoryIncludes: ["gimbal"], nameIncludes: ["rs", "ronin", "crane"], nameExcludes: ["mobile", "osmo"] },
    sections: [
      {
        title: "Picking a gimbal by weight",
        paragraphs: [
          "A gimbal only balances what it can carry, so start with the camera and lens you'll mount. Light mirrorless setups like a Sony A6700 with a small prime fit the RS3 Mini. Full-frame bodies with a 24-70mm f/2.8 suit the RS3, RS 4 or RSC 2. Heavier cinema rigs with a monitor or wireless transmitter need a larger gimbal like the RS 4 Pro.",
          "Tell us your camera and lens when you book and we'll suggest the right size.",
        ],
      },
      {
        title: "Tips for smooth footage",
        bullets: [
          "Balance the camera on all three axes before switching on",
          "Use a lens without a moving front element, or lock zoom",
          "Walk heel-to-toe and keep your elbows bent",
          "Carry the charger or a power bank for long days",
        ],
        paragraphs: [],
      },
      bookingSection("gimbal"),
    ],
    faqs: [
      priceFaq("camera gimbal"),
      {
        question: "Which gimbal fits my camera?",
        answer: "Tell us the camera body and lens you'll mount when you book, and we'll suggest a gimbal that can carry that weight.",
      },
      {
        question: "Can I use a camera gimbal with my phone?",
        answer: "Not well. For phones, rent a mobile gimbal such as the DJI Osmo Mobile instead.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/mobile-gimbal-rental-bangalore", label: "Mobile Gimbal Rental", description: "Phone gimbals for reels and travel." },
      { href: "/rental-equipment/gimbals-mobile-gimbals", label: "All Gimbals", description: "Camera and phone gimbals in one list." },
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "A compact cinema body that suits the RS 4." },
      { href: "/guides/choosing-a-gimbal-for-your-camera", label: "Choosing a Gimbal", description: "Match the gimbal to your setup." },
    ],
  },
  {
    slug: "mobile-gimbal-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Mobile Gimbal Rental Bangalore | DJI Osmo Mobile",
    description:
      "Rent a phone gimbal in Bangalore: DJI Osmo Mobile 6, Osmo 7P and DJI Mobile Gimbal models. Smooth reels and travel video from your phone.",
    h1: "Mobile Gimbal Rental in Bangalore",
    intro:
      "A phone gimbal keeps your mobile video smooth while you walk, run or pan. Rent one for a wedding reel, a trip, a property walkthrough or a product video.",
    primaryKeyword: "mobile gimbal for rent near me",
    keywordVariants: ["gimbal for phone rent", "dji osmo mobile rent", "mobile gimbal rent bangalore"],
    heroBullets: [
      "DJI Osmo Mobile 6 and Osmo 7P",
      "DJI Mobile Gimbal 2 and 8",
      "Folds small and charges over USB",
    ],
    filter: { categoryIncludes: ["gimbal"], nameIncludes: ["mobile", "osmo 7p"] },
    alsoShow: { nameIncludes: ["dji mic mini", "boya wireless", "simpex ring led"] },
    sections: [
      {
        title: "Why use a gimbal with your phone",
        paragraphs: [
          "Phone stabilisation crops the image and still shows footsteps. A 3-axis gimbal physically keeps the phone level, so walking shots look smooth, and DJI's app adds face tracking, timelapse and one-tap rotation between horizontal and vertical.",
        ],
      },
      {
        title: "Getting the most out of it",
        bullets: [
          "Remove a thick phone case so the clamp grips properly",
          "Lock exposure in the camera app so brightness doesn't jump",
          "Add a clip-on wireless mic if anyone is speaking",
        ],
        paragraphs: [],
      },
      bookingSection("mobile gimbal"),
    ],
    faqs: [
      priceFaq("mobile gimbal"),
      {
        question: "Will it fit my phone?",
        answer: "DJI phone gimbals fit most current phones. If your phone is very large or heavy, tell us the model and we'll check before you book.",
      },
      {
        question: "Do I need an app?",
        answer: "The gimbal stabilises without one, but DJI's free app unlocks tracking and extra shooting modes.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbal Rental", description: "Larger gimbals for mirrorless and cinema cameras." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clean audio for phone videos." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Upgrade from a phone to a creator camera." },
    ],
  },
  {
    slug: "wireless-mic-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Wireless Mic Rental Bangalore | Rode, DJI, Hollyland",
    description:
      "Rent wireless mics in Bangalore: Rode Wireless GO II, DJI Mic Mini 2S, Hollyland Lark M2, Godox MoveLink II, RodeLink and BOYA. Daily rates.",
    h1: "Wireless Mic Rental in Bangalore",
    intro:
      "Bad sound ruins good video faster than anything else. Rent a clip-on wireless mic for interviews, vlogs, podcasts, wedding vows and corporate videos.",
    primaryKeyword: "wireless mic for rent",
    keywordVariants: ["mic for rent", "collar mic rental near me", "mic rent bangalore"],
    heroBullets: [
      "Rode Wireless GO II, DJI Mic Mini 2S, Hollyland Lark M2",
      "Godox MoveLink II, RodeLink kit and BOYA lapel mics",
      "Works with cameras, phones and laptops",
    ],
    filter: { categoryIncludes: ["microphone"], nameIncludes: ["wireless", "lark", "movelink", "rodelink", "mic mini"] },
    alsoShow: { nameIncludes: ["zoom h6", "rode videomic", "shotgun microphone"] },
    sections: [
      {
        title: "Which wireless mic to rent",
        bullets: [
          "Rode Wireless GO II (dual): two speakers into one receiver, ideal for interviews",
          "DJI Mic Mini 2S and Hollyland Lark M2: very small, good for vlogs and reels",
          "Godox MoveLink II and BOYA: lower-cost options for simple talking shots",
          "RodeLink Filmmaker Kit: a traditional bodypack system for longer events",
        ],
        paragraphs: [],
      },
      {
        title: "Connecting to your camera or phone",
        paragraphs: [
          "Most kits plug into a camera's 3.5mm mic input, and many include or support phone connectors. Tell us what you're recording into, camera model or phone, and we'll make sure you have the right cable or adapter in the bag.",
          "For a whole-room recording or a backup track, add the Zoom H6 recorder.",
        ],
      },
      bookingSection("wireless mic"),
    ],
    faqs: [
      priceFaq("wireless mic"),
      {
        question: "Can two people use one kit?",
        answer: "Yes, with a dual kit like the Rode Wireless GO II, which has two transmitters and one receiver.",
      },
      {
        question: "Will it work with my iPhone or Android phone?",
        answer: "Usually, with the right adapter. Tell us your phone when you book and we'll check the connector.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rental-equipment/microphones-audio-gear", label: "All Audio Gear", description: "Mics, recorders and podcast kits." },
      { href: "/rentals/podcast-equipment-rental-bangalore", label: "Podcast Equipment", description: "Mics, mixer, cameras and lights for a podcast." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Cameras that pair with these mics." },
    ],
  },
  {
    slug: "wireless-intercom-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Wireless Intercom Rental Bangalore | Hollyland, Godox",
    description:
      "Rent wireless headset intercoms in Bangalore: Hollyland Solidcom SE-8S for 8 people and Godox SkyTalk Air 5S for 5. For shoots and events.",
    h1: "Wireless Intercom Headset Rental in Bangalore",
    intro:
      "On a shoot or a live event, the crew needs to talk without shouting. Rent a full-duplex wireless headset intercom so the director, camera operators and floor team can all speak and hear at once.",
    primaryKeyword: "Hollyland intercom rental",
    keywordVariants: ["hollyland headset rental", "godox walkie talkie", "walkie talkie rental bangalore"],
    heroBullets: [
      "Hollyland Solidcom SE-8S: 8-person headset system",
      "Godox SkyTalk Air 5S: 5-person full-duplex system",
      "For multi-camera shoots, weddings and live events",
    ],
    filter: { nameIncludes: ["intercom"] },
    alsoShow: { nameIncludes: ["pyro s", "lilliput"] },
    sections: [
      {
        title: "Intercom or walkie-talkie?",
        paragraphs: [
          "Walkie-talkies are push-to-talk: one person speaks at a time. A full-duplex intercom works like a phone call for the whole team, so a director can call shots while operators reply without pressing anything. The headsets leave hands free for the camera.",
        ],
      },
      {
        title: "Choosing a system",
        paragraphs: [
          "Pick by headcount. The Godox SkyTalk Air 5S covers up to five people, which suits a small multi-camera shoot or a wedding team. The Hollyland Solidcom SE-8S covers up to eight, for larger events and stage productions.",
          "Charge every headset the night before and keep the base and headsets within range of each other; walls and crowds shorten range.",
        ],
      },
      bookingSection("intercom"),
    ],
    faqs: [
      priceFaq("intercom system"),
      {
        question: "How many people can use it?",
        answer: "The Godox SkyTalk Air 5S supports five headsets and the Hollyland Solidcom SE-8S supports eight, as listed on each product.",
      },
      {
        question: "Do you rent normal walkie-talkies?",
        answer: "Our walkie-talkie category lists the intercom systems above. Message us if you need something different and we'll tell you what's available.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rental-equipment/walkie-talkie", label: "Walkie-Talkie and Intercom", description: "The full communication category." },
      { href: "/rentals/event-videography-equipment-rental-bangalore", label: "Event Video Kit", description: "Cameras and support for multi-camera events." },
      { href: "/rental-equipment/video-transmitter", label: "Wireless Video Transmitter", description: "Send a live camera feed to a monitor." },
    ],
  },
  {
    slug: "telephoto-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-20",
    title: "Telephoto Lens Rental Bangalore | Wildlife and Birds",
    description:
      "Rent telephoto lenses in Bangalore for wildlife, birding and sports: Sony 200-600mm, Sigma 150-500mm, Canon 100-400mm, Canon RF 600mm and more.",
    h1: "Telephoto Lens Rental in Bangalore",
    intro:
      "Wildlife, birds, sports days and stage shows all need reach. Rent a long telephoto lens for the weekend instead of buying one you'll use a few times a year.",
    primaryKeyword: "telephoto lens rental Bangalore",
    keywordVariants: ["wildlife lens rent bangalore", "200-600mm rent", "150-500mm lens rent"],
    heroBullets: [
      "Sony FE 200-600mm G and Tamron 70-300mm for Sony",
      "Sigma 150-500mm for Canon EF and Nikon F",
      "Canon EF 100-400mm and RF 600mm f/11",
    ],
    filter: { nameIncludes: ["200-600", "150-500", "150–500", "100–400", "600mm f/11", "70-300", "75–300", "55–250", "50–250", "55–210"] },
    sections: [
      {
        title: "Match the lens to your camera mount",
        bullets: [
          "Sony E-mount: FE 200-600mm G, Tamron 70-300mm, Sony 55-210mm (APS-C)",
          "Canon EF (and RF with adapter): Sigma 150-500mm, Canon EF 100-400mm, EF 75-300mm, EF-S 55-250mm",
          "Canon RF: RF 600mm f/11",
          "Nikon F: Sigma 150-500mm; Nikon Z: Z DX 50-250mm",
        ],
        paragraphs: ["Check the mount in the product name before you book, or tell us your camera and we'll match it."],
      },
      {
        title: "Shooting tips for long lenses",
        paragraphs: [
          "Use a fast shutter speed, at least 1/1000 s for birds in flight, and turn on stabilisation. Long lenses are heavy, so a monopod helps on long waits. Morning and late-afternoon light gives the best results and the most animal activity. Many sanctuaries and parks charge camera fees; check their rules before you go.",
        ],
      },
      bookingSection("lens"),
    ],
    faqs: [
      priceFaq("telephoto lens"),
      {
        question: "Which lens is best for birds?",
        answer: "The longest you can handle: the Sony 200-600mm on Sony, or the Sigma 150-500mm on Canon or Nikon. On an APS-C body, they reach even further.",
      },
      {
        question: "Can I rent a camera and telephoto lens together?",
        answer: "Yes. Add both to the cart, or tell us your plan and we'll put together a matching body and lens.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/lenses", label: "All Lens Rentals", description: "Every lens, from wide to telephoto." },
      { href: "/rentals/sony-a6700-rental-bangalore", label: "Sony A6700 Rental", description: "An APS-C body that adds reach to any lens." },
      { href: "/rental-equipment/tripods-sliders-supports", label: "Tripods and Monopods", description: "Support for heavy lenses." },
      { href: "/rentals/canon-eos-r7-r10-rental-bangalore", label: "Canon EOS R7 and R10", description: "Crop-sensor bodies that add reach." },
    ],
  },

  /* ------------------------------------------------------------ */
  /* Shoot types                                                   */
  /* ------------------------------------------------------------ */
  {
    slug: "wedding-camera-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "Wedding Camera Rental Bangalore | Kits | Book My DSLR",
    description:
      "Rent cameras, lenses, flashes and gimbals for a wedding in Bangalore. Sony, Canon and Nikon bodies with 24-70mm, 70-200mm and 85mm lenses.",
    h1: "Wedding Camera Rental in Bangalore",
    intro:
      "Weddings run long, move fast and don't repeat. Rent a complete kit for the day, from two full-frame bodies and fast lenses to flashes, a gimbal and spare batteries, and we'll check it all before you collect it.",
    primaryKeyword: "wedding camera rental Bangalore",
    keywordVariants: ["camera on rent for wedding", "daily DSLR rental for wedding shoot Bangalore", "wedding photography equipment rental"],
    heroBullets: [
      "Full-frame bodies: Sony A7 IV, A7 III, Canon R6 Mark II, Nikon D850",
      "Lenses: 24-70mm f/2.8, 70-200mm f/2.8, 85mm f/1.4",
      "Flashes, gimbals and spare batteries",
    ],
    filter: { nameIncludes: ["a7m4", "a7 iii", "a7m3", "r6 mark ii", "d850", "d610"], nameExcludes: ["a7r", "a7s"] },
    alsoShow: { nameIncludes: ["fe 24-70mm f/2.8 gm", "70-200mm f2.8 gm2", "fe 85mm f/1.4 gm", "v1 pro flash", "ad200 pro"] },
    sections: [
      {
        title: "A typical wedding kit",
        paragraphs: [
          "Most wedding photographers carry two bodies so they never stop to change lenses during a key moment: one with a 24-70mm for the wide and middle shots, and one with a 70-200mm or an 85mm for faces and the stage.",
        ],
        bullets: [
          "Two full-frame bodies with dual card slots",
          "24-70mm f/2.8 and 70-200mm f/2.8 zooms",
          "An 85mm f/1.4 for portraits",
          "An on-camera flash and a portable flash like the Godox AD200",
          "Four or more batteries and spare cards",
        ],
      },
      {
        title: "Adding video",
        paragraphs: [
          "For the wedding film, add a video-first body like the Sony A7S III or FX3, a DJI RS gimbal for entry and couple shots, and a wireless mic for vows and speeches. For drone shots, check the venue's permission and the DGCA Digital Sky map first; parts of Bangalore are restricted.",
        ],
      },
      bookingSection("wedding kit"),
    ],
    faqs: [
      priceFaq("wedding kit"),
      {
        question: "Can I collect the gear the night before the wedding?",
        answer: "Yes. Billing runs in 24-hour blocks from pickup, so plan your pickup time so the rental covers the whole event. We're open 8 am to 10 pm.",
      },
      {
        question: "What if I'm not sure what to rent?",
        answer: `Message us the venue, timings and whether you're shooting photos, video or both, or call ${PHONE}. We'll suggest a kit from what's free on your dates.`,
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "A hybrid body for photo and film." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Fast zooms and primes for wedding days." },
      { href: "/rental-equipment/photography-lights-flash", label: "Flashes and Lights", description: "On-camera and portable flash units." },
      { href: "/rentals/pre-wedding-shoot-camera-rental-bangalore", label: "Pre-Wedding Shoot Kit", description: "Portrait lenses, a gimbal and a drone." },
    ],
  },
  {
    slug: "youtube-vlogging-camera-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "YouTube and Vlogging Camera Rental Bangalore",
    description:
      "Rent a camera for YouTube, vlogs and reels in Bangalore: Sony ZV-E10, ZV-E10 II, DJI Osmo Pocket, Canon PowerShot V10 and EOS M50 Mark II.",
    h1: "YouTube and Vlogging Camera Rental in Bangalore",
    intro:
      "Try a real creator camera before you buy one, or rent one for a trip or a launch video. These are the cameras YouTubers and reel creators in Bangalore book most, plus the mics and lights that make the biggest difference.",
    primaryKeyword: "mirrorless camera on rent for YouTube Bangalore",
    keywordVariants: ["vlogging camera near me", "youtube camera rent", "camera for reels rent"],
    heroBullets: [
      "Sony ZV-E10, ZV-E10 II and A6700",
      "DJI Osmo Pocket and Canon PowerShot V10",
      "Canon EOS M50 Mark II, M200 and R50",
    ],
    filter: { nameIncludes: ["zv-e10", "osmo pocket", "powershot v10", "m50 mark ii", "eos m200", "z 30"] },
    alsoShow: { nameIncludes: ["dji mic mini", "rode wireless go ii", "simpex ring led", "godox ml100bi", "gorillapod"] },
    sections: [
      {
        title: "Which camera suits your channel",
        bullets: [
          "Talking head at a desk: Sony ZV-E10 or ZV-E10 II with a wide lens",
          "Walk-and-talk vlogs: DJI Osmo Pocket, for built-in stabilisation",
          "Simple, pocketable vlogs: Canon PowerShot V10",
          "Photos and video for a brand page: Sony A6700 or Canon EOS M50 Mark II",
        ],
        paragraphs: [],
      },
      {
        title: "Spend on sound and light first",
        paragraphs: [
          "Viewers forgive soft video but not bad audio. A clip-on wireless mic like the DJI Mic Mini 2S or Rode Wireless GO II makes the biggest jump in quality. A soft key light, such as a Godox ML100Bi with a softbox or a ring light, does the rest.",
        ],
      },
      bookingSection("vlogging camera"),
    ],
    faqs: [
      priceFaq("vlogging camera"),
      {
        question: "Can I rent a camera to test before buying one?",
        answer: "Yes. Many renters book a day or two with a camera they're thinking of buying to see how it fits their workflow.",
      },
      {
        question: "Do I need a gimbal for vlogging?",
        answer: "Not with the Osmo Pocket, which has one built in. With a ZV-E10, a small gimbal or a GorillaPod helps for walking shots.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/dji-osmo-pocket-rental-bangalore", label: "DJI Osmo Pocket Rental", description: "Pocket gimbal cameras for vlogs." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clean audio for talking videos." },
      { href: "/rentals/podcast-equipment-rental-bangalore", label: "Podcast Equipment", description: "A full studio setup for video podcasts." },
      { href: "/rentals/sony-zv-e10-rental-bangalore", label: "Sony ZV-E10 Rental", description: "Sony's creator camera with a flip screen." },
    ],
  },
  {
    slug: "podcast-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "Podcast Equipment Rental Bangalore | Mics, Cameras, Lights",
    description:
      "Rent podcast equipment in Bangalore: a Simpex dynamic mic kit with mixer, Zoom H6 recorder, wireless mics, cameras and LED lights.",
    h1: "Podcast Equipment Rental in Bangalore",
    intro:
      "Recording a video podcast or an interview series? Rent the microphones, cameras and lights for the session instead of buying a studio. We stock a two-mic podcast kit with mixer, a Zoom H6 recorder, wireless lapel mics and soft LED lights.",
    primaryKeyword: "podcast equipment rental Bangalore",
    keywordVariants: ["podcast mic rent", "podcast setup on rent", "video podcast equipment rental"],
    heroBullets: [
      "Simpex USB/XLR dynamic two-mic kit with mixer and stands",
      "Zoom H6 recorder and wireless lapel mics",
      "Cameras and soft LED lights for video",
    ],
    filter: { nameIncludes: ["podcasting", "zoom h6", "wireless go ii", "lark m2"] },
    alsoShow: { nameIncludes: ["zv-e10", "a7 iii (full", "godox ml100bi", "lp600r", "octa softbox with stand", "vct-888rm"] },
    sections: [
      {
        title: "A two-person podcast setup",
        bullets: [
          "Audio: the Simpex two-mic dynamic kit with mixer, or the Zoom H6 with two mics",
          "Cameras: one wide shot and one close-up, for example a Sony ZV-E10 and a Sony A7 III",
          "Light: two soft LED lights, like the Godox ML100Bi or LP600R, with softboxes",
          "Support: tripods for each camera",
        ],
        paragraphs: [
          "Dynamic mics pick up less room echo than condenser mics, which helps in untreated offices and living rooms.",
        ],
      },
      {
        title: "Recording tips",
        paragraphs: [
          "Record a test minute and listen back on headphones before you start. Keep each mic a hand's width from the speaker's mouth. Turn off fans and AC if you can, and record audio separately as a backup to the camera's own track.",
        ],
      },
      bookingSection("podcast gear"),
    ],
    faqs: [
      priceFaq("podcast equipment"),
      {
        question: "Can the podcast mics connect to a laptop?",
        answer: "The Simpex kit is listed as USB/XLR, so it can connect over USB or to a mixer. Tell us your setup and we'll confirm the cables.",
      },
      {
        question: "Can I rent for a single recording day?",
        answer: "Yes. The minimum rental is one day, 24 hours from pickup.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Lapel mics for guests and interviews." },
      { href: "/rental-equipment/videography-lights", label: "Video Lights", description: "LED panels and softboxes." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube Cameras", description: "Cameras for talking-head video." },
    ],
  },
  {
    slug: "short-film-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "Short Film Equipment Rental Bangalore | Book My DSLR",
    description:
      "Rent short film equipment in Bangalore: cinema cameras, lenses, gimbals, monitors, wireless video, sound recorders, lights and sliders.",
    h1: "Short Film Equipment Rental in Bangalore",
    intro:
      "Student project, festival entry or a passion film: rent the camera, sound, light and support gear your crew needs for the shoot days, all from one pickup point in Kalyan Nagar.",
    primaryKeyword: "camera rental for student short film Bangalore",
    keywordVariants: ["short film camera rent", "film shooting equipment rental bangalore", "best rental gear for short film"],
    heroBullets: [
      "Cinema cameras: Sony FX30, FX3, Blackmagic Pocket 4K",
      "Sound: Zoom H6, RodeLink and shotgun mics",
      "Gimbals, sliders, monitors and LED lights",
    ],
    filter: { nameIncludes: ["fx30", "alpha fx3", "blackmagic", "a7s iii", "zoom h6", "rodelink", "pyro s", "lilliput", "slider", "tl60"] },
    sections: [
      {
        title: "A small-crew package",
        bullets: [
          "Camera: Sony FX30 for a first film, FX3 or A7S III for night scenes",
          "Lenses: a zoom plus one fast prime",
          "Sound: a shotgun mic on a boom, lapel mics, and a Zoom H6 recorder",
          "Light: a key light with a softbox, plus RGB tubes like the Godox TL60 for colour",
          "Support: tripod, slider and a DJI RS gimbal",
          "Monitoring: a Lilliput monitor, and the Hollyland Pyro S to send video to the director",
        ],
        paragraphs: [],
      },
      {
        title: "Plan the rental around your schedule",
        paragraphs: [
          "Rentals run in 24-hour blocks from pickup, so collect the evening before your first shoot day to test everything. Multi-day shoots can qualify for a duration discount. Send us your shot list and shoot dates and we'll suggest a kit that fits your budget.",
        ],
      },
      bookingSection("film kit"),
    ],
    faqs: [
      priceFaq("short film kit"),
      {
        question: "Do you offer a student discount?",
        answer: `Ask us when you book. Longer rentals can qualify for a duration discount; call ${PHONE} or WhatsApp us with your dates for a quote.`,
      },
      {
        question: "Can you suggest a kit for our script?",
        answer: "Yes. Send the number of shoot days, locations, whether you're shooting at night, and your budget. We'll reply with options that are free on your dates.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/filmmaking-equipment-rental-bangalore", label: "Filmmaking Equipment", description: "The wider filmmaking range." },
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "A cinema camera that suits first films." },
      { href: "/rentals/camera-gimbal-rental-bangalore", label: "Camera Gimbals", description: "DJI RS gimbals for moving shots." },
      { href: "/rentals/music-video-equipment-rental-bangalore", label: "Music Video Kit", description: "Low-light cameras, RGB lights and movement." },
    ],
  },
  {
    slug: "event-videography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "Camcorder & Event Video Gear Rental Bangalore | Book My DSLR",
    description:
      "Rent event video gear in Bangalore: Canon XA40, Sony NX200 and Panasonic camcorders, tripods, wireless mics, intercoms and video transmitters.",
    h1: "Camcorder Rental in Bangalore",
    intro:
      "Conferences, college fests, corporate events and stage shows need cameras that record for hours with a long zoom. Rent professional camcorders and the audio, support and communication gear that goes with them.",
    primaryKeyword: "camera rental for corporate event",
    keywordVariants: ["camcorder rental near me", "video camera for rent", "event video camera rental bangalore"],
    heroBullets: [
      "Camcorders: Canon XA40, Sony NX200, Panasonic models",
      "Tripods, wireless mics and audio recorders",
      "Crew intercoms and wireless video transmitters",
    ],
    filter: { categoryIncludes: ["camcorder"] },
    alsoShow: { nameIncludes: ["vct-888rm", "e-image tripod", "rodelink", "zoom h6", "intercom", "pyro s"] },
    sections: [
      {
        title: "Why camcorders for events",
        paragraphs: [
          "A camcorder has a built-in zoom lens that covers a whole stage from the back of a hall, records for long periods without stopping, and has proper audio inputs. That makes it easier than a mirrorless camera for keynotes, panels and performances where you can't move close.",
        ],
      },
      {
        title: "A two-camera event setup",
        bullets: [
          "One camcorder on a tripod for the wide stage shot",
          "A second camcorder or mirrorless camera for close-ups",
          "A feed from the venue's sound desk, or wireless mics on speakers",
          "A headset intercom so operators can coordinate",
        ],
        paragraphs: [
          "Ask the venue's AV team early whether you can take an audio feed from their mixer; it's usually the cleanest sound.",
        ],
      },
      bookingSection("event kit"),
    ],
    faqs: [
      priceFaq("event video kit"),
      {
        question: "Can you deliver to the event venue?",
        answer: `Yes. Delivery across Bangalore starts at ${formatINR(DELIVERY_FROM)} and depends on distance; we confirm the charge when you book.`,
      },
      {
        question: "Do you provide a camera operator?",
        answer: "Our photographers and cinematographers take on events too. See the services page or message us with the date and venue.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/services", label: "Shoot Services", description: "Our photographers and cinematographers for events." },
      { href: "/rentals/wireless-intercom-rental-bangalore", label: "Wireless Intercoms", description: "Headset systems for the crew." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Lapel and bodypack mics for speakers." },
    ],
  },
  {
    slug: "camera-rental-price-bangalore",
    kind: "price",
    addedOn: "2026-12-20",
    priceGuide: true,
    title: "Camera Rental Price in Bangalore Per Day | Book My DSLR",
    description:
      "How much does it cost to rent a camera in Bangalore? Live per-day price ranges for DSLRs, mirrorless and cinema cameras, lenses, drones and more.",
    h1: "Camera Rental Price in Bangalore",
    intro:
      "Here's what renting costs at Book My DSLR right now, by type of gear. The ranges below are calculated from the live per-day rates on the site, so they update when our prices change.",
    primaryKeyword: "camera rental Bangalore price",
    keywordVariants: ["camera rent price per day", "dslr camera rent per day", "one day camera rent price"],
    heroBullets: [
      "Live per-day price ranges by gear type",
      "Billing in 24-hour blocks from pickup",
      "Duration discounts on longer rentals",
    ],
    sections: [
      {
        title: "What changes the price",
        bullets: [
          "The camera type: entry-level DSLRs cost the least, full-frame mirrorless and cinema cameras the most",
          "Whether a lens is included: combos and kits cost more than body-only listings",
          "Rental length: billing is per 24 hours, and longer rentals can qualify for a duration discount",
          "Delivery: collecting from Kalyan Nagar avoids a delivery charge; delivery depends on distance",
        ],
        paragraphs: [],
      },
      {
        title: "How to get the best rate",
        paragraphs: [
          "Book only what the shoot needs, pick up instead of delivery if you can, and book a longer block if you'll shoot on several days. If you're unsure which camera is enough, tell us the shoot and we'll suggest the lowest-cost option that does the job.",
        ],
      },
      bookingSection("gear"),
    ],
    faqs: [
      {
        question: "What's the cheapest camera I can rent?",
        answer: "Entry-level Canon and Nikon DSLRs have the lowest day rates. The table on this page shows the current lowest rate for each type of gear.",
      },
      {
        question: "Is the rental price per day or per shoot?",
        answer: "Per day, billed in 24-hour blocks from the time you pick up.",
      },
      {
        question: "Do prices include a lens?",
        answer: "Only where the product name says so, such as 'with lens', 'kit', 'dual lens' or 'combo'. Body-only listings have no lens.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/cheap-dslr-rental-bangalore", label: "Budget DSLR Rental", description: "The lowest-cost cameras to rent." },
      { href: "/rental-equipment", label: "All Rental Equipment", description: "Every item with its live day rate." },
      { href: "/how-it-works", label: "How Renting Works", description: "Booking, pickup, return and deposit." },
      { href: "/guides/camera-rental-vs-buying", label: "Rent or Buy?", description: "When renting makes more sense." },
    ],
  },
  /* ------------------------------------------------------------ */
  /* Batch added 2026-12-23                                        */
  /* ------------------------------------------------------------ */
  {
    slug: "sony-zv-e10-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Sony ZV-E10 Rental Bangalore | ZV-E10 II | Book My DSLR",
    description:
      "Rent the Sony ZV-E10 or ZV-E10 Mark II in Bangalore for YouTube, reels and vlogs. Add a wide lens, a wireless mic and a light.",
    h1: "Sony ZV-E10 Rental in Bangalore",
    intro:
      "The Sony ZV-E10 and ZV-E10 Mark II are interchangeable-lens cameras built for creators: a flip-out screen, a good built-in mic and settings that make talking-to-camera videos easy. Rent one for a channel launch, a brand shoot or a trip.",
    primaryKeyword: "Sony ZV-E10 rental Bangalore",
    keywordVariants: ["zv-e10 rent", "zv-e10 ii rent", "vlogging camera on rent"],
    heroBullets: [
      "ZV-E10 and ZV-E10 Mark II creator cameras",
      "Flip-out screen and creator modes",
      "Takes any Sony E-mount lens",
    ],
    filter: { nameIncludes: ["zv-e10"] },
    alsoShow: { nameIncludes: ["sigma 30mm f/1.4", "sony 50mm f/1.8 (aps-c)", "tamron 17-70mm", "dji mic mini", "simpex ring led", "gorillapod"] },
    sections: [
      {
        title: "What makes it a creator camera",
        paragraphs: [
          "Both models have a side-flipping screen so you can frame yourself, a three-capsule mic with a windscreen, a product showcase setting that shifts focus to an item you hold up, and a one-button background blur. They use the Sony E mount, so you can swap lenses for wide vlogs or blurry-background interviews.",
          "There's no viewfinder and no in-body stabilisation, so for walking shots use a lens with stabilisation, a small gimbal, or switch to a DJI Osmo Pocket.",
        ],
      },
      {
        title: "ZV-E10 or Mark II?",
        paragraphs: [
          "The Mark II is the newer version, with a higher-resolution sensor, 10-bit 4K video for better colour grading and a much larger battery, so it lasts longer on a shoot day. The original ZV-E10 costs less per day and is plenty for talking-head videos and reels.",
        ],
      },
      bookingSection("ZV-E10"),
    ],
    faqs: [
      priceFaq("Sony ZV-E10"),
      {
        question: "Which lens should I rent with a ZV-E10 for vlogging?",
        answer: "A wide, fast lens works best at arm's length. The Sigma 30mm f/1.4 is popular for desk videos and low light; the Tamron 17-70mm f/2.8 covers wider walk-and-talk shots.",
      },
      {
        question: "Do I still need an external mic?",
        answer: "The built-in mic is good indoors at close range. Outdoors or more than an arm's length away, a clip-on wireless mic sounds far better.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Compare creator cameras side by side." },
      { href: "/rentals/sony-a6700-rental-bangalore", label: "Sony A6700 Rental", description: "Step up to stabilisation and a viewfinder." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Clip-on mics for talking videos." },
    ],
  },
  {
    slug: "sony-a6000-a6100-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Sony A6000 and A6100 Rental Bangalore | Book My DSLR",
    description:
      "Rent a budget Sony mirrorless camera in Bangalore: the Sony A6000 with lens or the A6100 with dual lenses. Good for students and trips.",
    h1: "Sony A6000 and A6100 Rental in Bangalore",
    intro:
      "The Sony A6000 and A6100 are small, affordable mirrorless cameras that still take sharp photos and use the same E-mount lenses as Sony's bigger bodies. They're a good pick for students, family functions and travel when you want more than a phone.",
    primaryKeyword: "Sony A6000 rent Bangalore",
    keywordVariants: ["sony a6100 rent", "budget mirrorless camera rental", "sony camera for rent"],
    heroBullets: [
      "A6000 with lens and A6100 with dual lenses",
      "Light, simple and low cost per day",
      "Upgrade lenses any time with Sony E mount",
    ],
    filter: { nameIncludes: ["a6000", "ilce-6100"] },
    alsoShow: { nameIncludes: ["sony 50mm f/1.8 (aps-c)", "55–210mm", "sigma 30mm f/1.4", "vct-888rm"] },
    sections: [
      {
        title: "Which one to choose",
        paragraphs: [
          "The A6000 is the lowest-cost Sony body we rent and shoots good 24 MP photos and Full HD video, with a built-in viewfinder for bright days. The A6100 adds 4K video, a screen that flips up for selfies and vlogs, and faster subject-tracking autofocus. Ours comes with two lenses, so you can switch from wide to zoom.",
        ],
      },
      {
        title: "Getting better results",
        bullets: [
          "Add the Sony 50mm f/1.8 for portraits with a soft background",
          "Add the 55-210mm zoom for stage shows and sports days",
          "Carry a spare battery; these small bodies use them up fast",
        ],
        paragraphs: [],
      },
      bookingSection("Sony A6000 or A6100"),
    ],
    faqs: [
      priceFaq("Sony A6000 and A6100"),
      {
        question: "Do they come with lenses?",
        answer: "Yes. The A6000 listing includes a lens and the A6100 listing includes two lenses, as the product names say.",
      },
      {
        question: "Is the A6000 good for a beginner?",
        answer: "Yes. Put it on auto mode for a first outing, then try aperture priority for portraits once you're comfortable.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/sony-zv-e10-rental-bangalore", label: "Sony ZV-E10 Rental", description: "A creator-focused Sony at a similar price." },
      { href: "/rentals/cheap-dslr-rental-bangalore", label: "Budget DSLR Rental", description: "Low-cost Canon and Nikon options." },
      { href: "/rentals/sony-camera-rental-bangalore", label: "Sony Camera Rental", description: "Every Sony body we rent." },
    ],
  },
  {
    slug: "sony-a7r-v-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Sony A7R V Rental Bangalore | High-Resolution | Book My DSLR",
    description:
      "Rent the Sony A7R V or A7R III in Bangalore for product, fashion, architecture and landscape photos that need maximum detail.",
    h1: "Sony A7R V Rental in Bangalore",
    intro:
      "When the photos will be printed large, cropped hard or used for catalogues, rent a high-resolution body. We have the Sony A7R V, which also records 8K video, and the lower-cost A7R III.",
    primaryKeyword: "Sony A7R V rental Bangalore",
    keywordVariants: ["sony a7r5 rent", "a7r iii rent", "high resolution camera rental"],
    heroBullets: [
      "A7R V: 61 MP full frame with 8K video",
      "A7R III: 42 MP at a lower day rate",
      "Pairs with Sony G Master lenses",
    ],
    filter: { nameIncludes: ["a7rv", "a7r iii"] },
    alsoShow: { nameIncludes: ["fe 90mm macro", "16-35mm f/2.8 gm", "fe 24-70mm f/2.8 gm", "85mm f/1.4 gm", "vct-888rm"] },
    sections: [
      {
        title: "Who needs this much resolution",
        paragraphs: [
          "The A7R V's 61 MP sensor captures enough detail to crop a single product out of a group shot or print a landscape wall-size. That's why product, e-commerce, fashion, architecture and landscape photographers rent it. The A7R III's 42 MP is still far more than most cameras and costs less per day.",
          "For everyday events and weddings, the extra resolution mostly means bigger files; an A7 IV or A7 III is usually the better fit there.",
        ],
      },
      {
        title: "Lenses that keep up",
        paragraphs: [
          "High-resolution sensors show every weakness in a lens, so pair them with sharp glass: the Sony FE 90mm Macro for products, the 16-35mm f/2.8 GM for interiors, and the 24-70mm or 85mm GM for fashion. Use a tripod for product and architecture work.",
        ],
      },
      bookingSection("A7R"),
    ],
    faqs: [
      priceFaq("Sony A7R V"),
      {
        question: "Will I need bigger memory cards?",
        answer: "Yes. Files from a 61 MP camera are large, especially in RAW. Bring fast, high-capacity cards and plan time to copy them.",
      },
      {
        question: "Are these body only?",
        answer: "Yes, both listings are bodies. Add any Sony E-mount lens from the site.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/product-photography-equipment-rental-bangalore", label: "Product Photography Kit", description: "Lights, macro lens and support for products." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Sharp Sony glass for high-resolution bodies." },
      { href: "/rentals/sony-a7-iv-rental-bangalore", label: "Sony A7 IV Rental", description: "A hybrid body for events and weddings." },
    ],
  },
  {
    slug: "canon-eos-r7-r10-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Canon EOS R7 and R10 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Canon EOS R7 or EOS R10 APS-C mirrorless cameras in Bangalore for sports, wildlife, events and travel. RF and adapted EF lenses.",
    h1: "Canon EOS R7 and R10 Rental in Bangalore",
    intro:
      "The Canon EOS R7 and R10 are fast APS-C mirrorless cameras. Their crop sensor gives every lens extra reach, which suits sports days, birds and stage events. Both take Canon RF lenses, and Canon EF lenses with an adapter.",
    primaryKeyword: "Canon R7 rental Bangalore",
    keywordVariants: ["canon r10 rent", "canon eos r7 on rent", "canon mirrorless camera rental"],
    heroBullets: [
      "EOS R7: 32.5 MP with in-body stabilisation",
      "EOS R10: 24.2 MP, light and lower cost",
      "RF lenses, or EF lenses with an adapter",
    ],
    filter: { nameIncludes: ["eos r7", "eos r10"] },
    alsoShow: { nameIncludes: ["rf 24–105mm f/4 l", "rf 600mm", "mount adapter (rf to ef)", "ef 100–400mm", "sigma 150-500mm f/5-6.3 dg", "lp-e6"] },
    sections: [
      {
        title: "R7 or R10?",
        paragraphs: [
          "The R7 has a 32.5 MP sensor, in-body stabilisation and two card slots, so it handles long lenses and paid jobs well. The R10 is lighter, has a 24.2 MP sensor and one card slot, and costs less per day. Both have quick subject-tracking autofocus and shoot fast bursts for action.",
        ],
      },
      {
        title: "Lenses for reach",
        paragraphs: [
          "With the RF-to-EF adapter, our Canon EF 100-400mm and Sigma 150-500mm fit and become even longer on these crop sensors, good for birds and sports. The RF 600mm f/11 is a light option for wildlife. For general use, the RF 24-105mm covers most situations.",
        ],
      },
      bookingSection("EOS R7 or R10"),
    ],
    faqs: [
      priceFaq("Canon EOS R7 and R10"),
      {
        question: "Are the R7 and R10 body only?",
        answer: "The listings are the camera bodies. Add an RF lens, or EF lenses with the RF-to-EF adapter.",
      },
      {
        question: "Which battery do they use?",
        answer: "The R7 uses Canon LP-E6 type batteries, which we rent. Ask us about spares for the R10 when you book.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/telephoto-lens-rental-bangalore", label: "Telephoto Lenses", description: "Long lenses for wildlife and sports." },
      { href: "/rentals/canon-eos-r6-mark-ii-rental-bangalore", label: "Canon EOS R6 Mark II", description: "Canon full frame for weddings and low light." },
      { href: "/rentals/canon-camera-rental-bangalore", label: "Canon Camera Rental", description: "Every Canon body we rent." },
    ],
  },
  {
    slug: "canon-eos-m50-mark-ii-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Canon EOS M50 Mark II Rental Bangalore | Book My DSLR",
    description:
      "Rent the Canon EOS M50 Mark II or EOS M200 in Bangalore for vlogs, reels and travel. Add EF-M lenses or adapt Canon EF lenses.",
    h1: "Canon EOS M50 Mark II Rental in Bangalore",
    intro:
      "The Canon EOS M50 Mark II is a compact mirrorless camera with a fully articulating screen and Canon's dependable face-tracking autofocus. It's a favourite for vlogs, reels and travel. The smaller EOS M200 is a lower-cost option.",
    primaryKeyword: "Canon M50 Mark II rent",
    keywordVariants: ["canon m50 rent bangalore", "canon m200 rent", "canon vlogging camera rental"],
    heroBullets: [
      "EOS M50 Mark II and EOS M200",
      "Flip screen and face-tracking autofocus",
      "EF-M lenses, or Canon EF lenses with an adapter",
    ],
    filter: { nameIncludes: ["m50 mark ii", "eos m200"] },
    alsoShow: { nameIncludes: ["sigma 16mm f/1.4", "ef-m 18–150mm", "viltrox ef-eos m", "ef 50mm f/1.8", "lp-e12", "rode wireless go ii"] },
    sections: [
      {
        title: "Why vloggers like the M50 Mark II",
        paragraphs: [
          "The screen flips round to face you, the autofocus follows your eyes as you move, and the body is small enough for a day bag. It has a viewfinder for bright outdoor photos, a mic input for an external mic, and records 4K, though Full HD is where its autofocus works best.",
          "The EOS M200 is even smaller and simpler, with a flip-up screen, and suits casual vlogs and family trips.",
        ],
      },
      {
        title: "Lenses for EF-M",
        bullets: [
          "Sigma 16mm f/1.4: wide and bright, the classic vlogging lens",
          "Canon EF-M 18-150mm: one zoom for travel",
          "Canon EF lenses like the 50mm f/1.8 via the EF-EOS M adapter",
        ],
        paragraphs: [],
      },
      bookingSection("EOS M50 Mark II"),
    ],
    faqs: [
      priceFaq("Canon EOS M50 Mark II"),
      {
        question: "Will Canon RF lenses fit the M50 Mark II?",
        answer: "No. It uses the EF-M mount. EF-M lenses fit directly, and Canon EF/EF-S lenses fit with an EF-EOS M adapter, which we rent.",
      },
      {
        question: "Is the M50 Mark II good for photos too?",
        answer: "Yes. Its 24 MP APS-C sensor takes good photos for events, portraits and travel.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Other creator cameras to compare." },
      { href: "/rental-equipment/canon-ef-m-lenses", label: "Canon EF-M Lenses", description: "Lenses that fit the M50 and M200." },
      { href: "/rentals/canon-eos-r50-rental-bangalore", label: "Canon EOS R50 Rental", description: "Canon's newer beginner mirrorless camera." },
    ],
  },
  {
    slug: "canon-80d-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Canon 80D Rental Bangalore | Canon 70D, 77D | Book My DSLR",
    description:
      "Rent the Canon EOS 80D DSLR in Bangalore, or the 70D, 77D and 7D Mark II. Reliable for events, college shoots and photography practice.",
    h1: "Canon 80D Rental in Bangalore",
    intro:
      "The Canon EOS 80D is a dependable mid-range DSLR with a vari-angle touchscreen and smooth Dual Pixel autofocus for video. We also rent the 70D, 77D and the sports-oriented 7D Mark II, all on the same Canon EF lens system.",
    primaryKeyword: "Canon 80D rent",
    keywordVariants: ["canon 80d on rent bangalore", "canon 70d rent", "canon dslr rental"],
    heroBullets: [
      "Canon 80D, 70D, 77D and 7D Mark II",
      "Vari-angle screen and Dual Pixel autofocus",
      "Works with every Canon EF and EF-S lens",
    ],
    filter: { nameIncludes: ["80d", "70d", "77d", "7d mark ii"] },
    alsoShow: { nameIncludes: ["ef 50mm f/1.8", "ef-s 10–18mm", "tamron sp 24–70mm", "ef-s 55–250mm", "lp-e6"] },
    sections: [
      {
        title: "Choosing a mid-range Canon DSLR",
        bullets: [
          "80D: 24 MP, the best all-rounder of the group, with a weather-sealed body",
          "77D: similar image quality in a lighter body",
          "70D: older and lower cost, still good for photos and Full HD video",
          "7D Mark II: fast burst shooting for sports and birds",
        ],
        paragraphs: [
          "These cameras record Full HD video rather than 4K. For 4K, look at the Canon EOS R50 or a Sony mirrorless body.",
        ],
      },
      {
        title: "Lenses to pair",
        paragraphs: [
          "The EF 50mm f/1.8 is the cheapest way to get soft-background portraits. The EF-S 10-18mm is great for interiors and landscapes, the Tamron 24-70mm f/2.8 for events in low light, and the EF-S 55-250mm for stage and sports.",
        ],
      },
      bookingSection("Canon 80D"),
    ],
    faqs: [
      priceFaq("Canon 80D"),
      {
        question: "Does the 80D come with a lens?",
        answer: "Check the product name; body-only listings have no lens. Add any Canon EF or EF-S lens from the site.",
      },
      {
        question: "Which battery does the 80D use?",
        answer: "Canon LP-E6 type batteries, which we rent separately. One spare is enough for most event days.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Rental Bangalore", description: "Every Canon and Nikon DSLR." },
      { href: "/rentals/canon-1500d-rental-bangalore", label: "Canon 1500D Rental", description: "Entry-level Canon DSLRs at a lower rate." },
      { href: "/rental-equipment/canon-ef-ef-s-lenses", label: "Canon EF and EF-S Lenses", description: "Lenses that fit these cameras." },
    ],
  },
  {
    slug: "canon-1500d-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Canon 1500D Rental Bangalore | Beginner DSLR | Book My DSLR",
    description:
      "Rent the Canon EOS 1500D, 1200D, 1300D, 200D or 750D in Bangalore. Low-cost beginner DSLRs for college projects, trips and functions.",
    h1: "Canon 1500D Rental in Bangalore",
    intro:
      "Entry-level Canon DSLRs like the EOS 1500D are the cheapest way to shoot with a real camera and interchangeable lenses. They're popular with students, first-time photographers and families covering a function.",
    primaryKeyword: "Canon 1500D on rent",
    keywordVariants: ["canon 1500d rent bangalore", "canon 200d rent", "beginner dslr rental"],
    heroBullets: [
      "Canon 1500D, 1300D, 1200D, 1100D and 550D",
      "Canon 200D, 200D Mark II and 750D with flip or touch screens",
      "Add an EF 50mm f/1.8 for portraits",
    ],
    filter: { nameIncludes: ["1500d", "1300d", "1200d", "1100d", "550d", "200d", "750d"] },
    alsoShow: { nameIncludes: ["ef 50mm f/1.8", "ef-s 55–250mm", "ef 75–300mm", "lp-e10"] },
    sections: [
      {
        title: "Which beginner Canon to pick",
        bullets: [
          "1500D, 1300D, 1200D: simple controls and Wi-Fi on the newer models; the best value",
          "200D and 200D Mark II: small and light with a flip-out touchscreen",
          "750D: a touchscreen and slightly faster handling",
          "550D and 1100D: the lowest-cost bodies for practice",
        ],
        paragraphs: [],
      },
      {
        title: "First-shoot tips",
        paragraphs: [
          "Start in the green auto mode, then try portrait or aperture-priority (Av) mode for blurry backgrounds. Keep the sun behind you for group photos and use the flash indoors. Charge the battery the night before, and carry a spare if you'll shoot all day.",
        ],
      },
      bookingSection("Canon DSLR"),
    ],
    faqs: [
      priceFaq("Canon 1500D"),
      {
        question: "Do these cameras come with a kit lens?",
        answer: "Check each product name. Where it isn't listed, tell us when you book and we'll suggest a lens that's free on your dates.",
      },
      {
        question: "Can I shoot video on a 1500D?",
        answer: "Yes, in Full HD. For 4K or vlogs with a flip screen, consider the Canon EOS R50 or Sony ZV-E10.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/cheap-dslr-rental-bangalore", label: "Budget DSLR Rental", description: "All the lowest-cost cameras." },
      { href: "/rentals/canon-80d-rental-bangalore", label: "Canon 80D Rental", description: "A step up for events and video." },
      { href: "/rentals/canon-eos-r50-rental-bangalore", label: "Canon EOS R50 Rental", description: "A beginner mirrorless with 4K." },
    ],
  },
  {
    slug: "canon-5d-mark-iii-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Canon 5D Mark III Rental Bangalore | Book My DSLR",
    description:
      "Rent the Canon EOS 5D Mark III full-frame DSLR in Bangalore. A wedding and portrait workhorse that works with every Canon EF lens.",
    h1: "Canon 5D Mark III Rental in Bangalore",
    intro:
      "The Canon 5D Mark III is the full-frame DSLR many wedding and portrait photographers learned on. If you shoot Canon EF lenses and want full-frame quality with a familiar layout, rent it by the day.",
    primaryKeyword: "Canon 5D Mark III rent",
    keywordVariants: ["5d mark iii rental bangalore", "canon full frame dslr rent", "canon 5d on rent"],
    heroBullets: [
      "22 MP full-frame Canon DSLR, body only",
      "CF and SD card slots for backup recording",
      "Pairs with Canon EF L and third-party lenses",
    ],
    filter: { nameIncludes: ["5d mark iii"] },
    alsoShow: { nameIncludes: ["ef 85mm f/1.8", "tamron sp 24–70mm", "ef 16–35mm f/4l", "ef 24–105mm", "tamron 70–200mm telephoto lens (canon", "lp-e6", "v1 flash for canon"] },
    sections: [
      {
        title: "Why it's still worth renting",
        paragraphs: [
          "Its full-frame sensor gives clean, natural colour and shallow depth of field, and the optical viewfinder has no lag. Two card slots, CF and SD, let you record a backup copy of every frame, which matters at a wedding. Video is Full HD, so for 4K pick a mirrorless body instead.",
        ],
      },
      {
        title: "A classic Canon kit",
        bullets: [
          "Tamron 24-70mm f/2.8 or Canon 24-105mm for coverage",
          "Canon 85mm f/1.8 for portraits",
          "Tamron 70-200mm for ceremonies and stage",
          "Godox V1 flash for Canon and two spare LP-E6 batteries",
        ],
        paragraphs: [],
      },
      bookingSection("5D Mark III"),
    ],
    faqs: [
      priceFaq("Canon 5D Mark III"),
      {
        question: "Does it take SD cards?",
        answer: "It has one CF slot and one SD slot. You can shoot with SD alone, but a CF card lets you use the backup slot.",
      },
      {
        question: "5D Mark III or EOS R6 Mark II?",
        answer: "The R6 Mark II has better autofocus, stabilisation and 4K video. The 5D Mark III costs less per day and is a solid choice for photos.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/canon-eos-r6-mark-ii-rental-bangalore", label: "Canon EOS R6 Mark II", description: "Canon's newer full-frame mirrorless body." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Full wedding kits with lenses and flash." },
      { href: "/rentals/portrait-lens-rental-bangalore", label: "Portrait Lenses", description: "85mm and 50mm lenses for portraits." },
    ],
  },
  {
    slug: "nikon-d850-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Nikon D850 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Nikon D850 45.7 MP full-frame DSLR in Bangalore for weddings, landscapes, products and fashion. Add Nikon-mount lenses.",
    h1: "Nikon D850 Rental in Bangalore",
    intro:
      "The Nikon D850 is Nikon's high-resolution full-frame DSLR: 45.7 MP, fast handling and an excellent optical viewfinder. Nikon shooters rent it for weddings, landscapes, fashion and product work. We also rent the full-frame D610 at a lower rate.",
    primaryKeyword: "Nikon D850 rent",
    keywordVariants: ["nikon d850 rental bangalore", "nikon full frame camera rent", "nikon d610 rent"],
    heroBullets: [
      "45.7 MP full-frame Nikon DSLR, body only",
      "Nikon D610 full frame as a lower-cost option",
      "Nikon F-mount lenses from Nikon, Sigma and Tamron",
    ],
    filter: { nameIncludes: ["d850", "d610"] },
    alsoShow: { nameIncludes: ["24-120mm f/4g", "sigma 24mm f/1.4 dg hsm art", "tamron 70-200mm f2.8 lense (nikon", "nikon 50mm f/1.8", "sigma 150–500mm (nikon"] },
    sections: [
      {
        title: "What the D850 is good at",
        paragraphs: [
          "Its 45.7 MP sensor gives room to crop and print large, while still shooting fast enough for events. It records 4K video and has two card slots. For weddings it's a strong choice if you already own Nikon lenses or know Nikon controls.",
          "The D610 is an older 24 MP full-frame body with Full HD video. It costs less and still gives full-frame low-light quality.",
        ],
      },
      {
        title: "Lenses for the D850",
        bullets: [
          "Nikon AF-S 24-120mm f/4: one lens for most of an event",
          "Sigma 24mm f/1.4 Art: interiors, night and storytelling",
          "Tamron 70-200mm f/2.8: ceremonies and portraits",
          "Sigma 150-500mm: wildlife and sports",
        ],
        paragraphs: [],
      },
      bookingSection("Nikon D850"),
    ],
    faqs: [
      priceFaq("Nikon D850"),
      {
        question: "Which memory cards does the D850 need?",
        answer: "It has one XQD slot and one SD slot. You can shoot to SD alone; ask us when you book if you need an XQD card.",
      },
      {
        question: "Is the D850 body only?",
        answer: "Yes. Add a Nikon F-mount lens from the site.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/nikon-camera-rental-bangalore", label: "Nikon Camera Rental", description: "Every Nikon body we rent." },
      { href: "/rentals/nikon-d5600-rental-bangalore", label: "Nikon D5600 Rental", description: "A lighter Nikon for travel and functions." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Two-body wedding kits." },
    ],
  },
  {
    slug: "nikon-d5600-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Nikon D5600 Rental Bangalore | Dual Lens | Book My DSLR",
    description:
      "Rent the Nikon D5600 dual-lens kit in Bangalore, or the D5300, D7500 and D7200. Easy Nikon DSLRs for trips, functions and events.",
    h1: "Nikon D5600 Rental in Bangalore",
    intro:
      "The Nikon D5600 is a light DSLR with a vari-angle touchscreen, and ours comes as a dual-lens kit, so you can switch from wide shots to zoom. We also rent the D5300 with lens, and the faster D7200 and D7500.",
    primaryKeyword: "Nikon D5600 rent",
    keywordVariants: ["nikon d5600 on rent bangalore", "nikon d7500 rent", "nikon dslr rental"],
    heroBullets: [
      "D5600 dual-lens kit and D5300 with lens",
      "D7500 with 18-140mm and D7200 for events",
      "Vari-angle screen on the D5300 and D5600",
    ],
    filter: { nameIncludes: ["d5600", "d5300", "d7500", "d7200"] },
    alsoShow: { nameIncludes: ["nikon 50mm f/1.8", "24-120mm f/4g", "en-el14a"] },
    sections: [
      {
        title: "D5600, D5300 or D7500?",
        bullets: [
          "D5600 dual lens: the easiest all-in-one kit for trips and functions",
          "D5300 with lens: similar handling at a lower rate",
          "D7500 with 18-140mm: faster autofocus and handling for events, plus 4K video",
          "D7200: a sturdy body for events and sports",
        ],
        paragraphs: [],
      },
      {
        title: "Small additions that help",
        paragraphs: [
          "Add the Nikon 50mm f/1.8 for portraits with a blurred background, and a spare EN-EL14a battery for the D5300 or D5600 if you'll be shooting all day.",
        ],
      },
      bookingSection("Nikon D5600"),
    ],
    faqs: [
      priceFaq("Nikon D5600"),
      {
        question: "Which lenses come with the D5600?",
        answer: "The listing is a dual-lens kit with two lenses. Ask when you book if you need the exact focal lengths.",
      },
      {
        question: "Is the D5600 good for beginners?",
        answer: "Yes. Its guide mode and touchscreen make it easy, and it still has manual controls when you're ready.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/nikon-camera-rental-bangalore", label: "Nikon Camera Rental", description: "All Nikon DSLRs and mirrorless bodies." },
      { href: "/rentals/nikon-z50-rental-bangalore", label: "Nikon Z50 Rental", description: "Nikon's compact mirrorless option." },
      { href: "/rentals/travel-camera-rental-bangalore", label: "Travel Camera Rental", description: "Cameras for trips out of Bangalore." },
    ],
  },
  {
    slug: "nikon-z50-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Nikon Z50 and Z30 Rental Bangalore | Book My DSLR",
    description:
      "Rent the Nikon Z50 or Z30 mirrorless camera in Bangalore for travel, vlogs and events. Light APS-C bodies with 4K video.",
    h1: "Nikon Z50 and Z30 Rental in Bangalore",
    intro:
      "The Nikon Z50 and Z30 are small APS-C mirrorless cameras with 4K video. The Z50 has a viewfinder for photography; the Z30 drops it and adds a side-flipping screen for vlogging.",
    primaryKeyword: "Nikon Z50 rent",
    keywordVariants: ["nikon z30 rent", "nikon mirrorless camera rental bangalore", "nikon z50 on rent"],
    heroBullets: [
      "Nikon Z50 with a built-in viewfinder",
      "Nikon Z30 kit with 16-50mm for vlogging",
      "Add the Z DX 50-250mm for reach",
    ],
    filter: { nameIncludes: ["z50", "z 30"] },
    alsoShow: { nameIncludes: ["50–250mm", "dji mic mini", "gorillapod"] },
    sections: [
      {
        title: "Z50 or Z30?",
        paragraphs: [
          "Choose the Z50 if you'll take mostly photos, especially outdoors, where a viewfinder helps in bright sun. Choose the Z30 kit if you'll film yourself: its screen flips to the side so you can frame your shot, and it's lighter to hold at arm's length.",
          "Both record 4K video and use Nikon's Z mount, so they share lenses.",
        ],
      },
      {
        title: "Lenses",
        paragraphs: [
          "The Z30 comes with the Z DX 16-50mm kit lens. Add the Z DX 50-250mm for wildlife, sports days or stage shows. Nikon F-mount DSLR lenses need Nikon's FTZ adapter; message us before booking if you plan to use them.",
        ],
      },
      bookingSection("Nikon Z50 or Z30"),
    ],
    faqs: [
      priceFaq("Nikon Z50 and Z30"),
      {
        question: "Does the Z50 come with a lens?",
        answer: "Check the product name when you book. The Z30 listing is a kit with the 16-50mm lens.",
      },
      {
        question: "Is the Z30 good for YouTube?",
        answer: "Yes. Add a clip-on wireless mic for clean sound and it's a complete vlogging setup.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rental-equipment/nikon-mirrorless", label: "Nikon Mirrorless", description: "The Nikon Z category." },
      { href: "/rentals/youtube-vlogging-camera-rental-bangalore", label: "YouTube and Vlog Cameras", description: "Other cameras for creators." },
      { href: "/rentals/nikon-d5600-rental-bangalore", label: "Nikon D5600 Rental", description: "A Nikon DSLR dual-lens kit." },
    ],
  },
  {
    slug: "dji-mini-4-pro-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "DJI Mini 4 Pro Drone Rental Bangalore | Book My DSLR",
    description:
      "Rent the DJI Mini 4 Pro drone in Bangalore, or the DJI Mini SE and Phantom 4. Check airspace rules before you fly. Daily rates.",
    h1: "DJI Mini 4 Pro Drone Rental in Bangalore",
    intro:
      "The DJI Mini 4 Pro is a small, light drone with obstacle sensing all round and a camera that rotates for true vertical video. Rent it for travel, weddings, property and event aerials. We also rent the DJI Mini SE and the Phantom 4.",
    primaryKeyword: "drone rental Bangalore",
    keywordVariants: ["dji mini 4 pro rent", "drone for rent in bangalore", "drone camera rental"],
    heroBullets: [
      "DJI Mini 4 Pro: under 250 g with all-round obstacle sensing",
      "DJI Mini SE and Phantom 4 also available",
      "Shoots vertical video for reels without cropping",
    ],
    filter: { nameIncludes: ["mini 4 pro"] },
    alsoShow: { nameIncludes: ["dji mini se", "phantom 4", "mini 3 pro"] },
    sections: [
      {
        title: "Why the Mini 4 Pro is the drone most people rent",
        paragraphs: [
          "It weighs under 250 g, so it's easy to carry on a trip, and its sensors watch for obstacles in every direction, which helps first-time pilots. The camera can rotate to shoot vertical video for reels, and it records smooth 4K for weddings and property tours.",
          "The DJI Mini SE is a simpler, lower-cost option for practice. The Phantom 4 is a larger, heavier drone that holds steadier in wind.",
        ],
      },
      {
        title: "Before you fly",
        bullets: [
          "Check the DGCA Digital Sky airspace map for your location; parts of Bangalore, including the areas around the airports, are restricted",
          "Get permission from the venue or property owner",
          "Charge every battery, the controller and your phone the night before",
          "Practise take-off, hover and landing in an open space first",
        ],
        paragraphs: [
          "You are responsible for flying within the rules where you fly. If you're unsure, ask us before booking.",
        ],
      },
      bookingSection("drone"),
    ],
    faqs: [
      priceFaq("DJI Mini 4 Pro"),
      {
        question: "Can I fly a drone anywhere in Bangalore?",
        answer: "No. Some zones need permission or are closed to drones. Check the DGCA Digital Sky airspace map for your exact location before you fly.",
      },
      {
        question: "Is the Mini 4 Pro easy for a beginner?",
        answer: "It's one of the easiest drones to fly, thanks to its obstacle sensing and return-to-home. Still, practise in an open area before a real shoot.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/guides/drone-rules-bangalore-for-renters", label: "Drone Rules for Renters", description: "Where you can fly in Bangalore and what needs permission." },
      { href: "/rental-equipment/drones", label: "All Drones", description: "Every drone we rent, with live rates." },
      { href: "/rentals/real-estate-photography-equipment-rental-bangalore", label: "Real Estate Photography Kit", description: "Wide lenses, 360 cameras and aerials." },
      { href: "/rentals/pre-wedding-shoot-camera-rental-bangalore", label: "Pre-Wedding Shoot Kit", description: "Cameras, lenses and a drone for couples." },
    ],
  },
  {
    slug: "wide-angle-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Wide Angle Lens Rental Bangalore | Book My DSLR",
    description:
      "Rent wide-angle lenses in Bangalore for interiors, real estate, landscapes and vlogs: Sony 16-35mm GM, Canon 16-35mm, 10-18mm, Tokina 11-16mm.",
    h1: "Wide Angle Lens Rental in Bangalore",
    intro:
      "A wide-angle lens fits a whole room, a building or a big group into one frame. Rent one for real estate, interiors, landscapes, cars or vlogging in tight spaces.",
    primaryKeyword: "wide angle lens rental Bangalore",
    keywordVariants: ["wide angle lens on rent", "16-35mm lens rent", "lens for real estate photography rent"],
    heroBullets: [
      "Sony E: 16-35mm f/2.8 GM, Tamron 17-28mm, Samyang 14mm",
      "Canon EF: 16-35mm f/4L, EF-S 10-18mm and 10-22mm, Tokina 11-16mm",
      "Canon EF-M: Sigma 16mm f/1.4",
    ],
    filter: { nameIncludes: ["16-35mm", "16–35mm", "17-28mm", "14mm f 2.8", "10–18mm", "10–22mm", "11–16mm", "sigma 16mm f/1.4"] },
    sections: [
      {
        title: "Match the lens to your camera",
        bullets: [
          "Sony full frame: 16-35mm f/2.8 GM, Tamron 17-28mm f/2.8, Samyang 14mm f/2.8",
          "Canon full frame (EF, or RF with adapter): Canon 16-35mm f/4L",
          "Canon APS-C: EF-S 10-18mm, EF-S 10-22mm, Tokina 11-16mm",
          "Canon EOS M: Sigma 16mm f/1.4",
        ],
        paragraphs: ["Check the mount in each product name, or tell us your camera and we'll match it."],
      },
      {
        title: "Getting straight lines",
        paragraphs: [
          "Wide lenses exaggerate tilt, so keep the camera level, ideally on a tripod at chest height, to stop walls leaning. For interiors, shoot from a corner and turn on every light in the room. Keep people away from the edges of the frame, where they look stretched.",
        ],
      },
      bookingSection("lens"),
    ],
    faqs: [
      priceFaq("wide-angle lens"),
      {
        question: "Which wide lens is best for real estate?",
        answer: "On Sony, the 16-35mm f/2.8 GM. On Canon full frame, the 16-35mm f/4L; on Canon APS-C, the EF-S 10-18mm.",
      },
      {
        question: "Can I use a wide lens for vlogging?",
        answer: "Yes. A wide lens keeps you and the background in frame at arm's length. The Sigma 16mm f/1.4 on a Canon EOS M is a popular choice.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/real-estate-photography-equipment-rental-bangalore", label: "Real Estate Photography Kit", description: "A full kit for property shoots." },
      { href: "/lenses", label: "All Lens Rentals", description: "Every lens we rent." },
      { href: "/rentals/portrait-lens-rental-bangalore", label: "Portrait Lenses", description: "The opposite end: 50mm and 85mm." },
    ],
  },
  {
    slug: "portrait-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Portrait Lens Rental Bangalore | 85mm and 50mm Lenses",
    description:
      "Rent 85mm and 50mm portrait lenses in Bangalore for Sony, Canon and Nikon: Sony 85mm GM, Sigma and Samyang 85mm f/1.4, Canon 85mm f/1.8.",
    h1: "Portrait Lens Rental in Bangalore",
    intro:
      "A fast 85mm or 50mm lens is the simplest way to get flattering portraits with a soft, blurred background. Rent one for headshots, pre-wedding shoots, couple portraits or fashion.",
    primaryKeyword: "portrait lens rental Bangalore",
    keywordVariants: ["85mm lens rent", "50mm lens on rent", "best lens for portrait photography rent"],
    heroBullets: [
      "85mm: Sony GM, Sigma f/1.4, Samyang f/1.4, Canon f/1.8",
      "50mm: Sony, Samyang, Canon and Nikon options",
      "For Sony E, Canon EF and Nikon F",
    ],
    filter: { nameIncludes: ["85mm f/1.4", "85mm f/1.8", "50mm f/1.4", "50mm f/1.8"], nameExcludes: ["with sigma"] },
    sections: [
      {
        title: "85mm or 50mm?",
        paragraphs: [
          "An 85mm lets you stand a few steps back, which flatters faces and blurs the background more. It's the classic choice for headshots and couple portraits. A 50mm shows more of the scene, works in smaller rooms and usually costs less per day. On an APS-C camera, a 50mm behaves much like an 85mm on full frame.",
        ],
      },
      {
        title: "Options by mount",
        bullets: [
          "Sony E: FE 85mm f/1.4 GM, Sigma 85mm f/1.4, Samyang 85mm f/1.4, FE 50mm f/1.8, Samyang 50mm f/1.4, Sony 50mm f/1.8 (APS-C)",
          "Canon EF: 85mm f/1.8 USM, 50mm f/1.4 USM, 50mm f/1.8 STM",
          "Nikon F: Nikon 50mm f/1.8",
        ],
        paragraphs: [],
      },
      bookingSection("portrait lens"),
    ],
    faqs: [
      priceFaq("portrait lens"),
      {
        question: "What aperture should I use for portraits?",
        answer: "Wide open (f/1.4 to f/2) gives the softest background, but focus carefully on the nearer eye. For two people side by side, stop down to about f/2.8 so both are sharp.",
      },
      {
        question: "Will a Canon EF lens fit my Canon mirrorless camera?",
        answer: "Yes, with an adapter: RF-to-EF for R-series bodies, EF-EOS M for M-series. We rent both.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/35mm-lens-rental-bangalore", label: "35mm Lens Rental", description: "The everyday lens for travel, street and weddings." },
      { href: "/rentals/pre-wedding-shoot-camera-rental-bangalore", label: "Pre-Wedding Shoot Kit", description: "Bodies, portrait lenses and a reflector." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Including the 85mm f/1.4 GM." },
      { href: "/rentals/wide-angle-lens-rental-bangalore", label: "Wide Angle Lenses", description: "For interiors, landscapes and groups." },
    ],
  },
  {
    slug: "portable-flash-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Flash Rental Bangalore | Godox AD200, AD600, V1",
    description:
      "Rent camera flashes in Bangalore: Godox V1 and V860III speedlights, AD200, AD300, AD400 and AD600 portable strobes, triggers and softboxes.",
    h1: "Camera Flash Rental in Bangalore",
    intro:
      "From an on-camera speedlight for a reception to a battery-powered strobe for an outdoor portrait, rent the flash your shoot needs. We stock Godox speedlights for Canon and Sony, Godox AD-series portable flashes, triggers and softboxes.",
    primaryKeyword: "flash rental Bangalore",
    keywordVariants: ["godox ad200 rent", "speedlight on rent", "godox ad600 rent"],
    heroBullets: [
      "Speedlights: Godox V1 (Canon, Sony), V860III (Sony)",
      "Portable strobes: AD200, AD200 Pro, AD300 Pro, AD400 Pro, AD600 Pro",
      "Triggers, softboxes and diffusers",
    ],
    filter: { nameIncludes: ["v1 flash", "v1 pro flash", "v860iii", "ad200", "ad300", "ad400", "ad600"] },
    alsoShow: { nameIncludes: ["xt2s", "wireless flash trigger", "camera flash trigger", "octa softbox", "diffuser for lights"] },
    sections: [
      {
        title: "Which flash for which job",
        bullets: [
          "Speedlight on the camera: weddings, receptions and indoor events",
          "AD200 or AD300: off-camera portraits, small and easy to carry",
          "AD400 or AD600: outdoor portraits in sunlight and larger groups",
        ],
        paragraphs: [
          "Speedlights are made for one camera brand, so pick the version that matches yours: the V1 for Canon or Sony, the V860III for Sony.",
        ],
      },
      {
        title: "Triggers and modifiers",
        paragraphs: [
          "To fire a flash off the camera you need a trigger that matches your camera brand. Tell us your camera when you book and we'll pair the right trigger. A softbox or octabox softens the light for portraits; a diffuser on a speedlight helps indoors.",
        ],
      },
      bookingSection("flash"),
    ],
    faqs: [
      priceFaq("flash"),
      {
        question: "Will the flash work with my camera?",
        answer: "Speedlights and triggers are brand-specific. Tell us your camera model and we'll make sure what you book works with it.",
      },
      {
        question: "Do the AD flashes need a power socket?",
        answer: "No. The AD series runs on rechargeable batteries, so you can use them outdoors. Charge them the night before.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/studio-light-kit-rental-bangalore", label: "Studio Light Kits", description: "Mains-powered studio strobes and softboxes." },
      { href: "/rental-equipment/photography-lights-flash", label: "Photography Lights and Flash", description: "The full flash category." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Bodies, lenses and flash for a wedding." },
    ],
  },
  {
    slug: "studio-light-kit-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "Studio Light Kit Rental Bangalore | Godox, Elinchrom",
    description:
      "Rent studio flash kits in Bangalore: two-light Godox DS400II and Elinchrom FRX-400 kits, Simpex kits, 120 cm softboxes and octaboxes.",
    h1: "Studio Light Kit Rental in Bangalore",
    intro:
      "For headshots, product shoots, catalogues and portraits at home or in an office, rent a two-light studio flash kit with softboxes. It gives consistent, soft light that a speedlight can't match.",
    primaryKeyword: "studio light rental Bangalore",
    keywordVariants: ["studio flash kit on rent", "softbox rent bangalore", "photography light rental"],
    heroBullets: [
      "Two-light Godox DS400II and Elinchrom FRX-400 kits",
      "Simpex studio kit and Godox AD600 Pro",
      "120 cm softbox, octaboxes and reflectors",
    ],
    filter: { nameIncludes: ["ds400ii", "frx-400", "simpex-pro 23rt", "softbox 120", "octa softbox"], nameExcludes: ["with stand"] },
    alsoShow: { nameIncludes: ["xt2s", "wireless flash trigger", "5-in-1 reflector", "42-inch"] },
    sections: [
      {
        title: "A simple two-light setup",
        paragraphs: [
          "Put the main light in a large softbox at 45 degrees to your subject and slightly above eye level. Use the second light at lower power on the other side to fill shadows, or behind the subject to separate them from the background. A reflector can replace the second light for a softer look.",
          "Studio flashes fire through a wireless trigger on your camera. Tell us your camera brand so we pack a matching trigger.",
        ],
      },
      {
        title: "Studio flash or video lights?",
        paragraphs: [
          "Studio flashes are for photos: they freeze motion and give lots of power. For video or reels you need continuous LED lights instead, such as the Godox ML100Bi or LP600R.",
        ],
      },
      bookingSection("studio kit"),
    ],
    faqs: [
      priceFaq("studio light kit"),
      {
        question: "Do the kits include stands?",
        answer: "Kit contents vary. Ask when you book and we'll confirm what's in the bag, including stands and modifiers.",
      },
      {
        question: "Do studio lights need power?",
        answer: "The DS400II and FRX-400 kits run on mains power. For outdoor shoots, use battery flashes like the Godox AD600 Pro.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/product-photography-equipment-rental-bangalore", label: "Product Photography Kit", description: "Lights, macro lens and support." },
      { href: "/rentals/portable-flash-rental-bangalore", label: "Portable Flash", description: "Battery strobes for on-location shoots." },
      { href: "/rentals/rgb-video-light-rental-bangalore", label: "RGB Video Lights", description: "Continuous colour light for video." },
    ],
  },
  {
    slug: "rgb-video-light-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-23",
    title: "RGB Video Light Rental Bangalore | Godox TL60, Simpex",
    description:
      "Rent RGB video lights in Bangalore: Godox TL60 tube kit, Litemons LP600R, LP1200R and LA150R, Simpex CX-400R and LC500R, Digitek RGB.",
    h1: "RGB Video Light Rental in Bangalore",
    intro:
      "RGB lights let you dial in any colour, from neon backgrounds for music videos to warm accents for interviews and reels. Rent tube lights, panels or a powerful COB light for your next shoot.",
    primaryKeyword: "RGB light rental Bangalore",
    keywordVariants: ["light rental bangalore", "godox tl60 rent", "simpex cine pro cx 400r"],
    heroBullets: [
      "Godox TL60 four-tube RGB kit",
      "Godox Litemons LP600R, LP1200R and LA150R",
      "Simpex CX-400R and LC500R, Digitek RGB lights",
    ],
    filter: { nameIncludes: ["rgb"] },
    alsoShow: { nameIncludes: ["octa softbox with stand", "diffuser for lights"] },
    sections: [
      {
        title: "Which RGB light to rent",
        bullets: [
          "Godox TL60 tubes: hand-held or on stands, great for music videos and background accents",
          "Godox LP600R and LP1200R panels: soft key light with colour effects",
          "Godox LA150R and Simpex CX-400R: high-output COB lights with Bowens mount for softboxes",
          "Simpex LC500R and Digitek 30W RGB: small, low-cost colour accents",
        ],
        paragraphs: [],
      },
      {
        title: "Using colour well",
        paragraphs: [
          "Keep the light on faces close to natural white and use colour on the background or as a rim light behind the subject. Two contrasting colours, such as teal and orange, look cinematic. Many of these lights have app control and effects like police flash or TV flicker, useful for music videos.",
        ],
      },
      bookingSection("RGB light"),
    ],
    faqs: [
      priceFaq("RGB light"),
      {
        question: "Do these lights need a power socket?",
        answer: "Some run on built-in batteries and some need mains power or external batteries. Tell us where you're shooting and we'll suggest lights that suit the location.",
      },
      {
        question: "Can I use RGB lights for interviews?",
        answer: "Yes. Set one to white as the key light and use a coloured one in the background for a polished look.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/music-video-equipment-rental-bangalore", label: "Music Video Kit", description: "Cameras, lights and movement gear." },
      { href: "/rental-equipment/videography-lights", label: "Video Lights", description: "Every continuous light we rent." },
      { href: "/rentals/podcast-equipment-rental-bangalore", label: "Podcast Equipment", description: "Lights and mics for a studio look." },
    ],
  },
  {
    slug: "pre-wedding-shoot-camera-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-23",
    title: "Pre-Wedding Shoot Camera Rental Bangalore | Book My DSLR",
    description:
      "Rent cameras for a pre-wedding shoot in Bangalore: full-frame bodies, 85mm lenses, a gimbal, a drone and a reflector. Daily rates.",
    h1: "Pre-Wedding Shoot Camera Rental in Bangalore",
    intro:
      "Pre-wedding shoots are about light, location and flattering portraits. Rent a full-frame body, a fast portrait lens, a reflector and, if the location allows it, a drone for the wide establishing shots.",
    primaryKeyword: "camera for pre wedding shoot rent",
    keywordVariants: ["pre wedding shoot equipment rental", "best camera for pre wedding shoot", "couple shoot camera rent"],
    heroBullets: [
      "Full-frame bodies from Sony, Canon and Nikon",
      "85mm and 70-200mm lenses for soft backgrounds",
      "Gimbal, drone and reflector for the film",
    ],
    filter: { nameIncludes: ["a7m4", "a7 iii", "a7m3", "r6 mark ii"], nameExcludes: ["a7r", "a7s"] },
    alsoShow: { nameIncludes: ["fe 85mm f/1.4 gm", "sigma 85mm", "70-200mm f2.8 gm2", "rs 4 gimbal", "mini 4 pro", "5-in-1 reflector"] },
    sections: [
      {
        title: "A pre-wedding kit that covers photos and film",
        bullets: [
          "Photos: a full-frame body with an 85mm f/1.4 for close portraits and a 70-200mm for candid moments from a distance",
          "Film: a second body on a DJI RS gimbal for walking shots",
          "Light: a 5-in-1 reflector to bounce sunlight onto faces",
          "Aerials: the DJI Mini 4 Pro, where flying is allowed",
        ],
        paragraphs: [],
      },
      {
        title: "Planning around the light",
        paragraphs: [
          "Book the shoot for the first two hours after sunrise or the last two before sunset for warm, soft light. Many popular spots around Bangalore get crowded and some charge for photography or ban drones, so check the location's rules before the day. Pick up the gear the evening before so you can charge and test everything.",
        ],
      },
      bookingSection("pre-wedding kit"),
    ],
    faqs: [
      priceFaq("pre-wedding kit"),
      {
        question: "Can I rent gear for a pre-wedding shoot outside Bangalore?",
        answer: "Yes. Book the full trip dates; billing runs in 24-hour blocks from pickup, and longer rentals can qualify for a duration discount.",
      },
      {
        question: "Do I need a drone permit?",
        answer: "Rules depend on the location. Check the DGCA Digital Sky airspace map and the location's own rules before you fly.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kits", description: "Kits for the wedding day itself." },
      { href: "/rentals/portrait-lens-rental-bangalore", label: "Portrait Lenses", description: "85mm and 50mm lenses." },
      { href: "/rentals/dji-mini-4-pro-rental-bangalore", label: "DJI Mini 4 Pro Rental", description: "A light drone for aerials." },
    ],
  },
  {
    slug: "travel-camera-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-23",
    title: "Travel Camera Rental Bangalore | Trips and Treks",
    description:
      "Rent a camera for your trip from Bangalore: GoPro, DJI Osmo Pocket, Insta360, Sony A6700 and ZV-E10, with a GorillaPod. Multi-day rates.",
    h1: "Travel Camera Rental in Bangalore",
    intro:
      "Going to Coorg, Goa, the Himalayas or abroad? Rent a camera for the trip instead of buying one. Pick a pocket camera for vlogs, an action camera for water and treks, or a mirrorless body for proper photos.",
    primaryKeyword: "rent a camera for travel vlog",
    keywordVariants: ["camera on rent for trip", "camera rental for travel", "rent camera for vacation"],
    heroBullets: [
      "Action and 360: GoPro, DJI Osmo Action, Insta360",
      "Pocket vlogging: DJI Osmo Pocket",
      "Mirrorless: Sony A6700, ZV-E10, Canon R50",
    ],
    filter: { nameIncludes: ["gopro 13", "hero12", "osmo pocket 3", "insta360 x4", "a6700", "zv-e10", "eos r50"] },
    alsoShow: { nameIncludes: ["gorillapod", "dji mic mini", "osmo mobile 6"] },
    sections: [
      {
        title: "Which camera for which trip",
        bullets: [
          "Beach, rafting, snorkelling, bike rides: a GoPro or Osmo Action",
          "Treks and road trips you want to relive from every angle: an Insta360",
          "City walks and daily vlogs: a DJI Osmo Pocket",
          "Landscapes, portraits and nights out: a Sony A6700, ZV-E10 or Canon R50",
        ],
        paragraphs: [],
      },
      {
        title: "Packing list",
        paragraphs: [
          "Carry every charger, a power bank and at least two memory cards so you can keep a backup. A GorillaPod doubles as a selfie stick and a mini tripod. Keep gear in your cabin bag when flying, and in a dry bag near water. Book the full trip so the rental covers the day you get back.",
        ],
      },
      bookingSection("travel camera"),
    ],
    faqs: [
      priceFaq("travel camera"),
      {
        question: "Can I take rented gear outside Karnataka?",
        answer: "Tell us where you're going when you book and we'll confirm. Multi-day rentals are billed in 24-hour blocks and can qualify for a duration discount.",
      },
      {
        question: "Which is better for travel, GoPro or Osmo Pocket?",
        answer: "GoPro for water, adventure and mounting on a helmet or bike. Osmo Pocket for smooth handheld vlogs and better low-light video.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/gopro-rental-bangalore", label: "GoPro Rental", description: "Waterproof action cameras." },
      { href: "/rentals/dji-osmo-pocket-rental-bangalore", label: "DJI Osmo Pocket Rental", description: "Pocket gimbal cameras." },
      { href: "/rentals/insta360-rental-bangalore", label: "Insta360 Rental", description: "360-degree cameras for treks." },
    ],
  },
  {
    slug: "real-estate-photography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-23",
    title: "Real Estate Photography Equipment Rental Bangalore",
    description:
      "Rent real estate photography gear in Bangalore: wide-angle lenses, high-resolution cameras, tripods, Insta360 for walkthroughs and drones.",
    h1: "Real Estate Photography Equipment Rental in Bangalore",
    intro:
      "Property listings sell on bright, straight, wide photos and smooth walkthrough videos. Rent a full real estate kit for a flat, a villa or a commercial space: wide lens, steady tripod, 360 camera and an aerial drone.",
    primaryKeyword: "real estate photography equipment rental Bangalore",
    keywordVariants: ["camera for real estate photography rent", "property shoot camera rental", "interior photography equipment rental"],
    heroBullets: [
      "Wide-angle lenses for Sony and Canon",
      "Tripods and high-resolution bodies",
      "Insta360 for walkthroughs, DJI drones for aerials",
    ],
    filter: { nameIncludes: ["16-35mm f/2.8 gm", "17-28mm", "16–35mm f/4l", "10–18mm", "a7r iii", "insta360 x5"] },
    alsoShow: { nameIncludes: ["vct-888rm", "e-image tripod", "mini 4 pro", "rs3 gimbal"] },
    sections: [
      {
        title: "The core kit",
        bullets: [
          "Camera: a full-frame body; the A7R III adds detail for large prints",
          "Lens: a 16-35mm on full frame, or a 10-18mm on Canon APS-C",
          "Support: a sturdy tripod, set level at chest height",
          "Walkthrough: an Insta360 X5 for 360 tours, or a gimbal for smooth video",
          "Exterior: a DJI drone for the building and surroundings, where flying is allowed",
        ],
        paragraphs: [],
      },
      {
        title: "Shooting tips",
        paragraphs: [
          "Turn on every light, open curtains, and shoot each room from a corner. Keep vertical lines straight by levelling the tripod rather than tilting the camera. Take three exposures of each view (dark, normal, bright) so you can blend the window and the room later.",
        ],
      },
      bookingSection("real estate kit"),
    ],
    faqs: [
      priceFaq("real estate photography kit"),
      {
        question: "Can I make a virtual tour with the Insta360?",
        answer: "Yes. Shoot 360 photos or video from the centre of each room on a stand or monopod and stitch them in the Insta360 app or a tour platform.",
      },
      {
        question: "Can I fly a drone over an apartment complex?",
        answer: "You need the society's permission and must follow DGCA airspace rules. Check the Digital Sky map for the location first.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/wide-angle-lens-rental-bangalore", label: "Wide Angle Lenses", description: "All wide lenses by mount." },
      { href: "/rentals/insta360-rental-bangalore", label: "Insta360 Rental", description: "360 cameras for walkthroughs." },
      { href: "/rentals/dji-mini-4-pro-rental-bangalore", label: "DJI Mini 4 Pro Rental", description: "Aerials of the property." },
    ],
  },
  {
    slug: "product-photography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-23",
    title: "Product Photography Equipment Rental Bangalore",
    description:
      "Rent product photography gear in Bangalore: high-resolution Sony bodies, the Sony 90mm macro, studio flash kits, softboxes and tripods.",
    h1: "Product Photography Equipment Rental in Bangalore",
    intro:
      "Shooting your own catalogue, Amazon listing or brand launch? Rent a high-resolution camera, a sharp macro lens and soft, even studio lighting, and shoot products that look as good as an agency's.",
    primaryKeyword: "best camera for product photography rent",
    keywordVariants: ["product photography equipment rental", "e-commerce photography kit rent", "macro lens rent bangalore"],
    heroBullets: [
      "Sony A7R V or A7R III for detail",
      "Sony FE 90mm Macro for close-ups",
      "Studio flash kits, softboxes and tripods",
    ],
    filter: { nameIncludes: ["a7rv", "a7r iii", "fe 90mm macro"] },
    alsoShow: { nameIncludes: ["ds400ii", "softbox 120", "octa softbox", "vct-888rm", "42-inch"] },
    sections: [
      {
        title: "A simple product setup",
        bullets: [
          "Camera on a tripod, with a timer or remote so it doesn't shake",
          "Sony 90mm Macro for jewellery, cosmetics and small items; a 24-70mm for larger products",
          "One large softbox to the side as the main light, and a reflector opposite to fill shadows",
          "A plain white or coloured background with a gentle curve behind the product",
        ],
        paragraphs: [],
      },
      {
        title: "Getting clean results",
        paragraphs: [
          "Use a small aperture like f/8 to f/11 so the whole product is sharp, and keep the light soft to avoid hard reflections. Shoot every product from the same position and with the same settings so your catalogue looks consistent. For shiny items, move the softbox until its reflection forms a clean highlight.",
        ],
      },
      bookingSection("product kit"),
    ],
    faqs: [
      priceFaq("product photography kit"),
      {
        question: "Do I need a high-resolution camera for e-commerce?",
        answer: "Not always. Marketplaces need only modest sizes, but a high-resolution body lets you crop and zoom into details. For simple listings, any of our full-frame bodies with good light works.",
      },
      {
        question: "Flash or LED lights for products?",
        answer: "Flash gives more power and freezes motion for photos. LED lights let you see the result as you set up and also work for product videos.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/studio-light-kit-rental-bangalore", label: "Studio Light Kits", description: "Two-light flash kits and softboxes." },
      { href: "/rentals/sony-a7r-v-rental-bangalore", label: "Sony A7R V Rental", description: "A 61 MP body for detail." },
      { href: "/rental-equipment/tripods-sliders-supports", label: "Tripods", description: "Steady support for every shot." },
    ],
  },
  {
    slug: "music-video-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-23",
    title: "Music Video Equipment Rental Bangalore | Book My DSLR",
    description:
      "Rent music video gear in Bangalore: Sony FX3 and A7S III, RGB tube lights, DJI RS gimbals, sliders, monitors and wireless video.",
    h1: "Music Video Equipment Rental in Bangalore",
    intro:
      "Music videos live on low-light performance shots, colour and movement. Rent a cinema camera that handles dark sets, RGB lights to paint the scene, and a gimbal and slider to keep the camera moving.",
    primaryKeyword: "camera rental for music video",
    keywordVariants: ["music video shoot equipment rental", "music video camera rent bangalore", "cinema camera for music video"],
    heroBullets: [
      "Sony FX3, A7S III and FX30 for low light and slow motion",
      "Godox TL60 tubes and RGB panels",
      "Gimbals, sliders, monitor and wireless video",
    ],
    filter: { nameIncludes: ["alpha fx3", "a7s iii", "fx30", "tl60", "lp600r", "cx-400r"] },
    alsoShow: { nameIncludes: ["rs 4 gimbal", "slider with fluid head", "lilliput", "pyro s", "35mm f/1.4 gm"] },
    sections: [
      {
        title: "A music video package",
        bullets: [
          "Camera: Sony FX3 or A7S III for dark sets; FX30 for a lower budget",
          "Slow motion: shoot at 100 or 120 fps for dreamy performance shots",
          "Light: Godox TL60 tubes in frame, an RGB panel as key light",
          "Movement: a DJI RS gimbal for walking shots, a slider for slow reveals",
          "Monitoring: a Lilliput monitor and the Hollyland Pyro S so the director can watch live",
        ],
        paragraphs: [],
      },
      {
        title: "Shooting to playback",
        paragraphs: [
          "Play the track on a speaker for every take so the artist's lip movements match the song, and record a scratch audio track on the camera to sync in the edit. When shooting slow motion, play the song faster so the lips still match after slowing down. Plan extra batteries: cinema cameras and RGB lights drain quickly.",
        ],
      },
      bookingSection("music video kit"),
    ],
    faqs: [
      priceFaq("music video kit"),
      {
        question: "Which camera is best for a music video at night?",
        answer: "The Sony FX3 or A7S III, both with full-frame sensors that stay clean in low light. Pair them with a fast lens like the 35mm f/1.4 GM.",
      },
      {
        question: "Can you suggest a kit for our budget?",
        answer: `Yes. Send the number of shoot days, locations and your budget on WhatsApp or call ${PHONE}, and we'll suggest options free on your dates.`,
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/rgb-video-light-rental-bangalore", label: "RGB Video Lights", description: "Colour lights for the set." },
      { href: "/rentals/sony-fx3-rental-bangalore", label: "Sony FX3 Rental", description: "The full-frame cinema camera." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "A complete small-crew package." },
    ],
  },
  /* ------------------------------------------------------------ */
  /* Batch added 2026-12-25                                        */
  /* ------------------------------------------------------------ */
  {
    slug: "camera-slider-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-25",
    title: "Camera Slider Rental Bangalore | Book My DSLR",
    description:
      "Rent a 4 ft camera slider in Bangalore, with or without a fluid head, for product videos, interviews, food reels and cinematic reveals.",
    h1: "Camera Slider Rental in Bangalore",
    intro:
      "A slider moves the camera smoothly along a short rail, which adds slow, cinematic motion to product videos, interviews, food reels and establishing shots. We rent 4 ft sliders, one with a fluid head.",
    primaryKeyword: "camera slider rental Bangalore",
    keywordVariants: ["slider on rent", "camera slider rent", "video slider rental"],
    heroBullets: [
      "4 ft slider with fluid head",
      "4 ft manual camera slider",
      "Pairs with tripods for a stable base",
    ],
    filter: { nameIncludes: ["slider"] },
    alsoShow: { nameIncludes: ["vct-888rm", "e-image tripod", "sony fx30", "zv-e10 mark ii", "godox ml100bi"] },
    sections: [
      {
        title: "Shots a slider is good for",
        bullets: [
          "Slow push-in on a product or a plate of food",
          "Sideways move past a foreground object to reveal the subject",
          "Gentle movement during an interview so the frame feels alive",
          "Timelapse with a slow move, for sunsets and city traffic",
        ],
        paragraphs: [],
      },
      {
        title: "Setting up for smooth moves",
        paragraphs: [
          "Support both ends of the slider on tripods or a level surface so it doesn't sag in the middle. The fluid-head version lets you pan while you slide, which helps keep the subject centred. Move slowly and at a steady speed; a wide lens hides small bumps better than a telephoto. Check that your camera and lens are within what the slider can carry comfortably.",
        ],
      },
      bookingSection("slider"),
    ],
    faqs: [
      priceFaq("camera slider"),
      {
        question: "Do I need a tripod with the slider?",
        answer: "For most shots, yes. One or two tripods hold the slider level off the ground. Short moves can also be done on a sturdy table.",
      },
      {
        question: "Is it motorised?",
        answer: "Our sliders are moved by hand. Ask us when you book if you need something different.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rental-equipment/tripods-sliders-supports", label: "Tripods and Supports", description: "Tripods, monopods and sliders." },
      { href: "/rentals/product-photography-equipment-rental-bangalore", label: "Product Photography Kit", description: "Lights and lenses for products." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "A full small-crew package." },
    ],
  },
  {
    slug: "zoom-h6-recorder-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-25",
    title: "Zoom H6 Recorder Rental Bangalore | Book My DSLR",
    description:
      "Rent the Zoom H6 six-track portable audio recorder in Bangalore for films, interviews, podcasts and events. Add shotgun and wireless mics.",
    h1: "Zoom H6 Recorder Rental in Bangalore",
    intro:
      "The Zoom H6 is a portable recorder that captures clean sound separately from the camera. Plug in up to four XLR or jack inputs plus its built-in stereo mic, and record each on its own track for films, interviews, podcasts and events.",
    primaryKeyword: "audio recorder rental Bangalore",
    keywordVariants: ["zoom h6 rent", "sound recorder on rent", "field recorder rental"],
    heroBullets: [
      "Six-track portable recorder",
      "Four XLR or jack inputs plus a stereo mic capsule",
      "Records separately from the camera for cleaner sound",
    ],
    filter: { nameIncludes: ["zoom h6"] },
    alsoShow: { nameIncludes: ["rode videomic", "shotgun microphone", "rodelink", "rode wireless go ii", "podcasting"] },
    sections: [
      {
        title: "Why record audio separately",
        paragraphs: [
          "Camera mic inputs are fine for vlogs, but a dedicated recorder has better preamps and lets you set each mic's level on its own track. If one speaker is too loud or a mic is bumped, you fix it in the edit instead of losing the take.",
          "Common setups: a shotgun mic on a boom plus a lapel mic for a film scene, two interview mics, or a feed from a venue's sound desk at an event.",
        ],
      },
      {
        title: "Working with it on a shoot",
        bullets: [
          "Clap once on camera at the start of every take to sync sound and picture in the edit",
          "Set levels so loud moments stay below the top of the meter",
          "Wear headphones the whole time to catch noise and cable rattle",
          "Carry spare AA batteries and a fast SD card",
        ],
        paragraphs: [],
      },
      bookingSection("Zoom H6"),
    ],
    faqs: [
      priceFaq("Zoom H6"),
      {
        question: "Which mics can I connect?",
        answer: "XLR or jack mics such as a shotgun mic, the RodeLink receiver or podcast mics. Tell us what you'll plug in and we'll check the cables.",
      },
      {
        question: "Can I use it as a USB audio interface?",
        answer: "The H6 can work as a USB interface for a computer. Tell us your setup when you book and we'll confirm what you need.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Lapel mics to feed the recorder." },
      { href: "/rentals/podcast-equipment-rental-bangalore", label: "Podcast Equipment", description: "Mics, mixer and lights." },
      { href: "/rentals/documentary-equipment-rental-bangalore", label: "Documentary Kit", description: "Gear for long run-and-gun days." },
    ],
  },
  {
    slug: "macro-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2026-12-25",
    title: "Macro Lens Rental Bangalore | Sony FE 90mm | Book My DSLR",
    description:
      "Rent the Sony FE 90mm Macro lens in Bangalore for jewellery, cosmetics, food, insects and product close-ups. Fits Sony E-mount cameras.",
    h1: "Macro Lens Rental in Bangalore",
    intro:
      "A macro lens focuses close enough to fill the frame with a ring, a watch dial, a drop of water or an insect. Rent the Sony FE 90mm Macro for product, jewellery, food and nature close-ups.",
    primaryKeyword: "macro lens rental Bangalore",
    keywordVariants: ["macro lens on rent", "sony 90mm macro rent", "jewellery photography lens rent"],
    heroBullets: [
      "Sony FE 90mm Macro for Sony E mount",
      "Life-size close-ups of small products",
      "Also a sharp lens for portraits",
    ],
    filter: { nameIncludes: ["90mm macro"] },
    alsoShow: { nameIncludes: ["a7r iii", "a7rv", "a7 iii (full", "vct-888rm", "godox ml100bi", "octa softbox"] },
    sections: [
      {
        title: "What to shoot with it",
        paragraphs: [
          "At its closest it shows small objects at life size on the sensor, so a ring or an earring can fill the frame. That's why jewellers, cosmetics brands and e-commerce sellers rent it. It also works as a sharp short-telephoto portrait lens.",
        ],
      },
      {
        title: "Close-up tips",
        bullets: [
          "Use a tripod; at this distance every small shake shows",
          "Stop down to f/8 to f/16 for more of the item in focus",
          "Use soft, even light, such as an LED panel through a softbox",
          "For jewellery, place a white card near the item to control reflections",
        ],
        paragraphs: [],
      },
      bookingSection("macro lens"),
    ],
    faqs: [
      priceFaq("Sony 90mm Macro"),
      {
        question: "Will it fit my camera?",
        answer: "It fits Sony E-mount cameras, both full frame and APS-C. On APS-C it gives a narrower view, which suits small products.",
      },
      {
        question: "Do you have macro lenses for Canon or Nikon?",
        answer: "Not at the moment. Message us; we'll suggest the closest-focusing lens we have for your mount.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/product-photography-equipment-rental-bangalore", label: "Product Photography Kit", description: "Camera, lights and support for products." },
      { href: "/rentals/food-photography-equipment-rental-bangalore", label: "Food Photography Kit", description: "Lights and lenses for food." },
      { href: "/rentals/sony-a7r-v-rental-bangalore", label: "Sony A7R V Rental", description: "A high-resolution Sony body." },
    ],
  },
  {
    slug: "corporate-video-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-25",
    title: "Corporate Video Equipment Rental Bangalore",
    description:
      "Rent gear for corporate videos in Bangalore: two interview cameras, wireless lapel mics, soft LED lights and tripods for testimonials and talks.",
    h1: "Corporate Video Equipment Rental in Bangalore",
    intro:
      "Leadership messages, customer testimonials, hiring videos and training modules all need the same thing: a clean, well-lit interview with clear sound. Rent a two-camera interview kit for a day at your office.",
    primaryKeyword: "corporate video equipment rental Bangalore",
    keywordVariants: ["best camera for corporate video shoot", "office video shoot equipment rent", "interview setup rental"],
    heroBullets: [
      "Two cameras: a wide and a close-up angle",
      "Wireless lapel mics and a recorder",
      "Soft LED lights and tripods",
    ],
    filter: { nameIncludes: ["a7m4", "a7 iii (full", "sony fx30", "rode wireless go ii", "lark m2", "godox ml100bi", "lp600r"] },
    alsoShow: { nameIncludes: ["vct-888rm", "e-image tripod", "zoom h6", "octa softbox with stand"] },
    sections: [
      {
        title: "A two-camera interview setup",
        bullets: [
          "Camera A: medium shot from the front, slightly off to one side",
          "Camera B: a close-up from the other side, to cut between in the edit",
          "Audio: a lapel mic on each speaker, recorded to camera and a backup recorder",
          "Light: one soft key light at 45 degrees, a weaker fill on the other side, and a light behind for separation",
        ],
        paragraphs: [],
      },
      {
        title: "Office shoots that look professional",
        paragraphs: [
          "Pick a quiet room, switch off the AC and fans while recording, and turn the speaker slightly away from windows to avoid mixed light. Leave space between the person and the wall so the background falls out of focus. For an important shoot, collect the gear the evening before and do a short test. Billing runs in 24-hour blocks from pickup, so an evening pickup still covers a daytime shoot the next day.",
        ],
      },
      bookingSection("corporate video kit"),
    ],
    faqs: [
      priceFaq("corporate video kit"),
      {
        question: "Can you deliver to our office?",
        answer: `Yes. Delivery across Bangalore starts at ${formatINR(DELIVERY_FROM)} and depends on distance; we confirm the charge when you book.`,
      },
      {
        question: "Do you provide a crew?",
        answer: "Our photographers and cinematographers take on shoots too. See the services page or message us with your date.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/event-videography-equipment-rental-bangalore", label: "Event Video Kit", description: "For conferences and live events." },
      { href: "/rentals/wireless-mic-rental-bangalore", label: "Wireless Mics", description: "Lapel mics for interviews." },
      { href: "/services", label: "Shoot Services", description: "Our crew for corporate shoots." },
    ],
  },
  {
    slug: "documentary-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-25",
    title: "Documentary Equipment Rental Bangalore | Book My DSLR",
    description:
      "Rent documentary filmmaking gear in Bangalore: reliable cameras for long days, zoom lenses, wireless audio, a Zoom H6 and spare power.",
    h1: "Documentary Equipment Rental in Bangalore",
    intro:
      "Documentary shoots run long, move fast and rarely give a second take. Rent a dependable camera, a versatile zoom, good audio and plenty of power for multi-day filming in the city or on the road.",
    primaryKeyword: "documentary camera rental",
    keywordVariants: ["camera rental for documentary", "best camera for documentary filmmaking rent", "documentary shoot equipment rental"],
    heroBullets: [
      "Sony FX30, FX3 and A7S III, or Canon XA40 camcorder",
      "Zooms, wireless lapel mics and a shotgun mic",
      "Zoom H6 recorder and spare batteries",
    ],
    filter: { nameIncludes: ["sony fx30", "alpha fx3", "a7s iii", "xa40"] },
    alsoShow: { nameIncludes: ["tamron 17-70mm", "fe 24–105mm", "rode wireless go ii", "rode videomic", "zoom h6", "np-z100"] },
    sections: [
      {
        title: "Choosing a camera for documentary",
        bullets: [
          "Sony FX30 with its power zoom: one lens for interviews and observational shots",
          "Sony FX3 or A7S III: for low light, night scenes and indoor locations",
          "Canon XA40 camcorder: long zoom and simple handling for event-style coverage",
        ],
        paragraphs: [
          "Pick a zoom you can leave on the camera all day, such as the Tamron 17-70mm f/2.8 or Sony 24-105mm, so you never miss a moment changing lenses.",
        ],
      },
      {
        title: "Sound and power",
        paragraphs: [
          "Put a lapel mic on your main subject and a shotgun mic on the camera for everything else; record a backup on the Zoom H6 for important interviews. Pack enough batteries for a full day plus one, and offload cards every evening to two separate drives. For multi-day shoots, book the whole stretch; longer rentals can qualify for a duration discount.",
        ],
      },
      bookingSection("documentary kit"),
    ],
    faqs: [
      priceFaq("documentary kit"),
      {
        question: "Can I take the gear outside Bangalore for a shoot?",
        answer: "Tell us where and for how long when you book and we'll confirm. Billing runs in 24-hour blocks from pickup.",
      },
      {
        question: "Can you suggest a kit for our budget?",
        answer: `Yes. Send the shoot days, locations and budget on WhatsApp or call ${PHONE}, and we'll suggest options free on your dates.`,
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/zoom-h6-recorder-rental-bangalore", label: "Zoom H6 Recorder", description: "Separate, cleaner sound." },
      { href: "/rentals/sony-fx30-rental-bangalore", label: "Sony FX30 Rental", description: "A cinema camera with a power zoom." },
      { href: "/rentals/short-film-equipment-rental-bangalore", label: "Short Film Equipment", description: "A scripted small-crew package." },
    ],
  },
  {
    slug: "food-photography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-25",
    title: "Food Photography Equipment Rental Bangalore",
    description:
      "Rent food photography gear in Bangalore: cameras, the Sony 90mm macro and 50mm lenses, soft LED lights, softboxes, reflectors and tripods.",
    h1: "Food Photography Equipment Rental in Bangalore",
    intro:
      "Restaurant menus, cloud-kitchen listings, food blogs and reels all look better with soft light and the right lens. Rent a compact food photography kit for a shoot at your kitchen or restaurant.",
    primaryKeyword: "best camera for food photography rent",
    keywordVariants: ["food photography equipment rental", "food shoot camera rent bangalore", "restaurant photography equipment rental"],
    heroBullets: [
      "Sony full-frame bodies with macro and 50mm lenses",
      "Soft LED lights, softboxes and reflectors",
      "Tripods for overhead and 45-degree shots",
    ],
    filter: { nameIncludes: ["fe 90mm macro", "fe 50mm f/1.8", "a7 iii (full", "a7m4 full"] },
    alsoShow: { nameIncludes: ["godox ml100bi", "octa softbox with stand", "42-inch", "vct-888rm", "slider with fluid head"] },
    sections: [
      {
        title: "The three classic food angles",
        bullets: [
          "Overhead (flat lay): for pizzas, thalis and table spreads",
          "45 degrees: how a diner sees the plate, good for most dishes",
          "Straight on: for burgers, cakes and drinks with height",
        ],
        paragraphs: [
          "A 50mm lens suits most angles; the 90mm macro gets close for textures like a crisp dosa edge or a drizzle of syrup.",
        ],
      },
      {
        title: "Light it like a window",
        paragraphs: [
          "Food looks best lit from the side or slightly behind, like soft window light. Put an LED light through a softbox on one side and a white reflector on the other to lift shadows. Switch off the room's overhead lights so colours stay true. Shoot quickly once the dish is plated: steam, melt and gloss fade within minutes.",
        ],
      },
      bookingSection("food photography kit"),
    ],
    faqs: [
      priceFaq("food photography kit"),
      {
        question: "Can I shoot food reels with this kit?",
        answer: "Yes. The LED lights work for video, and a slider adds smooth motion over the plate.",
      },
      {
        question: "Can you deliver to our restaurant?",
        answer: `Yes. Delivery across Bangalore starts at ${formatINR(DELIVERY_FROM)} and depends on distance; we confirm the charge when you book.`,
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/macro-lens-rental-bangalore", label: "Macro Lens Rental", description: "For textures and details." },
      { href: "/rentals/product-photography-equipment-rental-bangalore", label: "Product Photography Kit", description: "Studio light and support." },
      { href: "/rentals/camera-slider-rental-bangalore", label: "Camera Slider", description: "Smooth motion for food reels." },
    ],
  },
  {
    slug: "sports-photography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-25",
    title: "Sports Photography Equipment Rental Bangalore",
    description:
      "Rent sports photography gear in Bangalore: fast cameras like the Canon EOS R7 and 7D Mark II, Sony A6700, and 70-200mm and longer lenses.",
    h1: "Sports Photography Equipment Rental in Bangalore",
    intro:
      "School sports days, cricket and football matches, marathons and college fests all need a fast camera and a long lens. Rent a sports kit for the day and freeze the action from the sidelines.",
    primaryKeyword: "sports photography equipment rental Bangalore",
    keywordVariants: ["camera for sports day rent", "sports camera lens rent", "70-200mm lens rent bangalore"],
    heroBullets: [
      "Fast bodies: Canon EOS R7, 7D Mark II, Sony A6700",
      "70-200mm f/2.8 lenses for Sony, Canon and Nikon",
      "Longer zooms for big grounds",
    ],
    filter: { nameIncludes: ["eos r7", "7d mark ii", "a6700", "70-200mm", "70–200mm"] },
    alsoShow: { nameIncludes: ["sigma 150-500mm f/5-6.3 dg", "ef 100–400mm", "200-600mm", "monopod"] },
    sections: [
      {
        title: "Camera and lens choices",
        paragraphs: [
          "A crop-sensor body like the Canon EOS R7, Canon 7D Mark II or Sony A6700 adds reach to every lens and shoots fast bursts. Pair it with a 70-200mm f/2.8 for indoor courts and close-range field sports, or a 100-400mm, 150-500mm or 200-600mm for cricket and football from the boundary.",
        ],
      },
      {
        title: "Settings that freeze action",
        bullets: [
          "Shutter speed 1/1000 s or faster",
          "Continuous autofocus with subject tracking turned on",
          "Burst mode, and shoot a little before the peak moment",
          "Use a monopod to carry long lenses through a full match",
        ],
        paragraphs: [],
      },
      bookingSection("sports kit"),
    ],
    faqs: [
      priceFaq("sports photography kit"),
      {
        question: "Which lens is best for a school sports day?",
        answer: "A 70-200mm f/2.8 covers most tracks and courts. For a large ground, a 100-400mm or 150-500mm gets closer.",
      },
      {
        question: "Will the lens fit my camera?",
        answer: "Check the mount in the product name, or tell us your camera and we'll match it. Canon EF lenses fit R-series bodies with the RF-to-EF adapter.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/telephoto-lens-rental-bangalore", label: "Telephoto Lenses", description: "Long lenses by mount." },
      { href: "/rentals/canon-eos-r7-r10-rental-bangalore", label: "Canon EOS R7 and R10", description: "Fast crop-sensor bodies." },
      { href: "/rentals/sony-a6700-rental-bangalore", label: "Sony A6700 Rental", description: "Compact with strong tracking." },
    ],
  },
  {
    slug: "family-function-camera-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-25",
    title: "Camera Rental for Family Functions in Bangalore",
    description:
      "Rent an easy camera for a birthday, naming ceremony, housewarming or anniversary in Bangalore: beginner DSLRs, mirrorless kits and flashes.",
    h1: "Camera Rental for Family Functions in Bangalore",
    intro:
      "Birthdays, naming ceremonies, housewarmings and anniversaries deserve better photos than a phone in a dim hall. Rent an easy camera with a lens and a flash for the day, and hand it to whoever in the family loves taking pictures.",
    primaryKeyword: "camera on rent for function",
    keywordVariants: ["camera rent for birthday party", "dslr on rent for function", "one day camera rent"],
    heroBullets: [
      "Easy Canon and Nikon DSLR kits with lenses",
      "Sony and Canon mirrorless kits",
      "On-camera flash for indoor halls",
    ],
    filter: { nameIncludes: ["d5600 (dual", "d5300 (with", "1500d", "200d mark ii", "eos r50", "ilce-6100"] },
    alsoShow: { nameIncludes: ["v1 flash for canon", "ef 50mm f/1.8", "nikon 50mm f/1.8", "dji osmo pocket 3"] },
    sections: [
      {
        title: "An easy kit for the day",
        bullets: [
          "A camera that comes with a lens, like the Nikon D5600 dual-lens kit or Canon EOS R50",
          "An on-camera flash for indoor halls and evening functions",
          "A 50mm lens for portraits of the guest of honour",
          "Optional: a DJI Osmo Pocket for smooth video clips",
        ],
        paragraphs: [],
      },
      {
        title: "Tips for better function photos",
        paragraphs: [
          "Use auto or portrait mode, and switch the flash on indoors. Bounce the flash off a white ceiling for softer light. Take group photos early, before guests leave, with the light behind you. Capture the small moments too: the cake cutting, the elders' blessings, the kids playing. Collect the camera the evening before so you can charge the battery and try it out.",
        ],
      },
      bookingSection("camera"),
    ],
    faqs: [
      priceFaq("camera"),
      {
        question: "Can I rent a camera for just one day?",
        answer: "Yes. The minimum rental is one day, 24 hours from pickup.",
      },
      {
        question: "I've never used a DSLR. Will I manage?",
        answer: "Yes. In auto mode these cameras are almost as simple as a phone. When you collect from Kalyan Nagar, ask us any quick questions.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/canon-1500d-rental-bangalore", label: "Canon 1500D Rental", description: "Low-cost beginner Canon DSLRs." },
      { href: "/rentals/nikon-d5600-rental-bangalore", label: "Nikon D5600 Rental", description: "An easy dual-lens kit." },
      { href: "/rentals/portable-flash-rental-bangalore", label: "Camera Flash Rental", description: "Speedlights for indoor halls." },
    ],
  },
  {
    slug: "35mm-lens-rental-bangalore",
    kind: "gear",
    addedOn: "2027-01-02",
    title: "35mm Lens Rental Bangalore for Sony | Book My DSLR",
    description:
      "Rent a 35mm lens for Sony E-mount in Bangalore: Sony FE 35mm f/1.4 GM, Sigma and Samyang 35mm f/1.4, or the light Tamron 35mm f/2.8.",
    h1: "35mm Lens Rental in Bangalore",
    intro:
      "A 35mm lens sees roughly what your eyes see, which makes it the everyday lens for street, travel, weddings and documentary work. Rent one for your Sony E-mount camera, from the Sony FE 35mm f/1.4 GM to the small Tamron 35mm f/2.8.",
    primaryKeyword: "35mm lens rental Bangalore",
    keywordVariants: ["sony 35mm f1.4 gm rent", "35mm lens on rent", "sigma 35mm rent"],
    heroBullets: [
      "Sony FE 35mm f/1.4 GM, Sigma and Samyang 35mm f/1.4",
      "Tamron 35mm f/2.8 when size and weight matter",
      "All fit Sony E-mount cameras",
    ],
    filter: { nameIncludes: ["35mm f/1.4", "35mm f/2.8"], nameExcludes: ["16-35", "16–35"] },
    alsoShow: { nameIncludes: ["a7m4 full-frame", "a7 iii (full", "a7s iii", "alpha a6700", "zv-e10", "rs3 gimbal"] },
    sections: [
      {
        title: "Why 35mm",
        paragraphs: [
          "At 35mm you can stand close to people and still show where they are, so a wedding couple, a street scene or a cafe interview keeps its background. It's wide enough for small rooms and tight enough that faces don't stretch at the edges of the frame.",
          "An f/1.4 lens also lets in a lot of light, so you can keep shooting in dim halls and evening streets, and blur the background when you want the subject to stand out.",
        ],
      },
      {
        title: "Which 35mm to rent",
        bullets: [
          "Sony FE 35mm f/1.4 GM: Sony's own G Master, fast autofocus and very sharp, the pick for paid work",
          "Sigma 35mm f/1.4: a heavier, well-proven lens for the same kind of shoots",
          "Samyang 35mm f/1.4 AF II: a lighter f/1.4 for long days",
          "Tamron 35mm f/2.8: small and light for travel and walkaround shooting",
        ],
        paragraphs: [],
      },
      {
        title: "On a crop-sensor Sony",
        paragraphs: [
          "On an APS-C body such as the a6700 or ZV-E10, a 35mm lens frames like about 50mm on full frame. That makes it a natural portrait and vlog-talking-head lens on those cameras.",
        ],
      },
      bookingSection("35mm lens"),
    ],
    faqs: [
      priceFaq("35mm lens"),
      {
        question: "Will these lenses fit my Canon or Nikon camera?",
        answer: "These 35mm lenses are for Sony E-mount. If you shoot Canon or Nikon, tell us your camera and we'll suggest a lens that fits.",
      },
      {
        question: "Is 35mm good for weddings?",
        answer: "Yes. Many wedding shooters keep a 35mm on one body for candid moments and groups, and an 85mm on another for close portraits.",
      },
      {
        question: "Can I rent a 35mm lens with a camera?",
        answer: "Yes. Add a Sony body from the list on this page and we'll check both are free for your dates.",
      },
      DEPOSIT_FAQ,
    ],
    internalLinks: [
      { href: "/rentals/portrait-lens-rental-bangalore", label: "Portrait Lens Rental", description: "50mm and 85mm lenses for close portraits." },
      { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Sony's top lenses, zooms and primes." },
      { href: "/rentals/wedding-camera-rental-bangalore", label: "Wedding Camera Kit", description: "Bodies, lenses and lights for wedding days." },
    ],
  },
]
