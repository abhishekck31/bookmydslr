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
      { href: "/rentals/lens-rental-bangalore", label: "All Lens Rentals", description: "Canon, Nikon, Sony and third-party lenses." },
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
      { href: "/rentals/lens-rental-bangalore", label: "All Lens Rentals", description: "Every lens, from wide to telephoto." },
      { href: "/rentals/sony-a6700-rental-bangalore", label: "Sony A6700 Rental", description: "An APS-C body that adds reach to any lens." },
      { href: "/rental-equipment/tripods-sliders-supports", label: "Tripods and Monopods", description: "Support for heavy lenses." },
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
    ],
  },
  {
    slug: "event-videography-equipment-rental-bangalore",
    kind: "use-case",
    addedOn: "2026-12-20",
    title: "Event Videography Equipment Rental Bangalore",
    description:
      "Rent event video gear in Bangalore: Canon XA40, Sony NX200 and Panasonic camcorders, tripods, wireless mics, intercoms and video transmitters.",
    h1: "Event Videography Equipment Rental in Bangalore",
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
    ],
  },
]
