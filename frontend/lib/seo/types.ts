export interface FAQItem {
  question: string
  answer: string
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface SeoNarrativeSection {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export interface InternalLink {
  href: string
  label: string
  description: string
}

export interface ProductFilterRule {
  brandIncludes?: string[]
  categoryIncludes?: string[]
  nameIncludes?: string[]
  /** Drop products whose name contains any of these (e.g. lenses on a body-only page). */
  nameExcludes?: string[]
}

export interface MarketingLandingPageConfig {
  slug: string
  title: string
  description: string
  h1: string
  intro: string
  primaryKeyword: string
  keywordVariants: string[]
  heroBullets: string[]
  filter?: ProductFilterRule
  sections: SeoNarrativeSection[]
  faqs: FAQItem[]
  internalLinks: InternalLink[]
  /** Groups the page on the /rentals hub. Pages without it are "category". */
  kind?: "category" | "gear" | "brand" | "use-case" | "price"
  /** YYYY-MM-DD the page went live; used as the sitemap lastModified. */
  addedOn?: string
  /** Related gear shown after the main products (e.g. lenses for a body). */
  alsoShow?: ProductFilterRule
  /** Adds a live per-day price table built from the inventory. */
  priceGuide?: boolean
}

export interface BlogTopic {
  slug: string
  title: string
  primaryKeyword: string
  intent: "transactional" | "informational" | "local" | "comparison"
  targetPage: string
  summary: string
}
