import type { Metadata } from "next"
import { siteConfig } from "@/lib/seo/site"

interface BuildMetadataInput {
  title: string
  description: string
  path?: string
  keywords?: string[]
  noIndex?: boolean
  image?: string
}

export function absoluteUrl(path = "/") {
  if (!path) {
    return siteConfig.url
  }

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${siteConfig.url}${normalizedPath}`
}

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
  image = siteConfig.defaultOgImage,
}: BuildMetadataInput): Metadata {
  const canonical = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  }
}

/* ---------------------------------------------------------------- */
/* Titles & descriptions                                             */
/* ---------------------------------------------------------------- */

// Google shows about 60 characters of a title on mobile; longer ones are cut.
export const TITLE_MAX = 60
export const BRAND_SUFFIX = " | Book My DSLR"

/** First candidate that fits in TITLE_MAX characters; otherwise the last one, truncated. */
export function fitTitle(...candidates: Array<string | null | undefined | false>): string {
  const list = candidates.filter((c): c is string => Boolean(c))
  const fit = list.find((c) => c.length <= TITLE_MAX)
  if (fit) return fit
  const last = list[list.length - 1] ?? siteConfig.name
  return last.length <= TITLE_MAX ? last : `${last.slice(0, TITLE_MAX - 1).trimEnd()}…`
}

/** Phone + WhatsApp line appended to meta descriptions (the main conversion path). */
export const CONTACT_LINE = `Call/WhatsApp ${siteConfig.phoneDisplay}.`

export function withContact(description: string): string {
  return `${description.trim()} ${CONTACT_LINE}`
}

/**
 * Admin category names are written for staff ("Sony Full-Frame & E-Mount
 * (From long Sony list)", "ND  AND CPL FILTERS"). Clean them for titles.
 */
export function cleanCategoryName(name: string): string {
  let n = name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim()
  if (n === n.toUpperCase()) {
    n = n
      .toLowerCase()
      .split(" ")
      .map((w) => (["and", "or", "&"].includes(w) ? w : ["nd", "cpl"].includes(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(" ")
  }
  return n
}

export const DESC_MAX = 160

/** First candidate that fits in DESC_MAX characters; otherwise the last one, cut at a word. */
export function fitDescription(...candidates: Array<string | null | undefined | false>): string {
  const list = candidates.filter((c): c is string => Boolean(c))
  const fit = list.find((c) => c.length <= DESC_MAX)
  if (fit) return fit
  const last = list[list.length - 1] ?? siteConfig.description
  return `${last.slice(0, DESC_MAX - 1).replace(/\s+\S*$/, "")}…`
}

/** Product names from the admin carry specs in brackets; drop them for titles. */
export function shortProductName(name: string): string {
  return name
    .replace(/[([][^)\]]*[)\]]/g, " ")
    .split(/\s[-–|]\s|,/)[0]
    .replace(/\s+/g, " ")
    .trim()
}
