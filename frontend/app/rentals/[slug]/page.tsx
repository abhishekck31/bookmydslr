import { notFound } from "next/navigation"
import { fetchProducts } from "@/lib/api"
import { LandingPageTemplate } from "@/components/seo/landing-page-template"
import { JsonLd } from "@/components/seo/json-ld"
import { marketingLandingPages } from "@/data/seo/landing-pages"
import { BRAND_SUFFIX, buildMetadata, fitTitle, withContact } from "@/lib/seo/metadata"
import { formatINR, groupOf } from "@/lib/film"
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildProductListSchema,
} from "@/lib/seo/schema"
import { fromPrice, matchesProductFilter, pickProducts } from "@/lib/seo/page-content"
import { buildPriceGuideSection } from "@/lib/seo/price-guide"
import type { Product } from "@/types"

const GRID_SIZE = 8

/** Main products first, then related gear (lenses, mics, support) up to the grid size. */
function featuredFor(products: Product[], page: (typeof marketingLandingPages)[number]): Product[] {
  const main = pickProducts(products, page.filter, GRID_SIZE)
  if (!page.alsoShow || main.length >= GRID_SIZE) return main
  const taken = new Set(main.map((p) => p.id))
  const extra = pickProducts(
    products.filter((p) => !taken.has(p.id)),
    page.alsoShow,
    GRID_SIZE - main.length,
  )
  return [...main, ...extra]
}

export const revalidate = 300

export async function generateStaticParams() {
  return marketingLandingPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = marketingLandingPages.find((item) => item.slug === slug)

  if (!page) {
    return buildMetadata({
      title: "Rental Pages | Book My DSLR",
      description: "Browse Book My DSLR rental categories.",
      path: "/rentals",
      noIndex: true,
    })
  }

  // The price guide covers every gear type, so a single "from" rate would mislead.
  if (page.priceGuide) {
    return buildMetadata({
      title: page.title,
      description: withContact(page.description),
      path: `/rentals/${page.slug}`,
      keywords: [page.primaryKeyword, ...page.keywordVariants],
    })
  }

  // "From" price = cheapest main item among the products this page lists.
  const products = await fetchProducts()
  const matched = products.filter((p) => matchesProductFilter(p, page.filter))
  // Quote the price of what the page is about: a DSLR page also lists a
  // stray lens, so only the largest group (cameras, lenses, ...) counts.
  const byGroup = new Map<string, typeof matched>()
  for (const p of matched) {
    const key = groupOf(p).key
    byGroup.set(key, [...(byGroup.get(key) ?? []), p])
  }
  const dominant = [...byGroup.values()].sort((a, b) => b.length - a.length)[0] ?? []
  const from = fromPrice(dominant)
  const rate = from ? formatINR(from) : null
  const heading = page.h1.replace(/ in Bangalore$/, "")
  return buildMetadata({
    title: fitTitle(
      rate && `${page.h1} from ${rate}/day${BRAND_SUFFIX}`,
      rate && `${heading} Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `${heading} Bangalore from ${rate}/day`,
      page.title,
    ),
    description: withContact(page.description),
    path: `/rentals/${page.slug}`,
    keywords: [page.primaryKeyword, ...page.keywordVariants],
  })
}

export default async function MarketingRentalPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = marketingLandingPages.find((item) => item.slug === slug)

  if (!page) {
    notFound()
  }

  const products = await fetchProducts()
  const featuredProducts = page.priceGuide ? [] : featuredFor(products, page)
  const sections = page.priceGuide ? [buildPriceGuideSection(products), ...page.sections] : page.sections

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: page.title,
            description: page.description,
            path: `/rentals/${page.slug}`,
          }),
          buildFaqSchema(page.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rentals", path: "/rentals" },
            { name: page.h1, path: `/rentals/${page.slug}` },
          ]),
          ...(featuredProducts.length ? [buildProductListSchema(featuredProducts)] : []),
        ]}
      />

      <LandingPageTemplate
        eyebrow="Rentals · Bangalore"
        title={page.h1}
        description={page.description}
        bullets={page.heroBullets}
        products={featuredProducts}
        contentTitle={page.h1}
        contentIntro={page.intro}
        sections={sections}
        faqs={page.faqs}
        internalLinks={page.internalLinks}
      />
    </>
  )
}
