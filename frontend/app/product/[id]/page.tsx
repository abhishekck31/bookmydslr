import { fetchProduct, fetchProducts } from "@/lib/api"
import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/film/product-detail"
import { JsonLd } from "@/components/seo/json-ld"
import { SeoContent } from "@/components/seo/seo-content"
import { BRAND_SUFFIX, buildMetadata, fitDescription, fitTitle, shortProductName, TITLE_MAX, withContact } from "@/lib/seo/metadata"
import { formatINR, getPricing } from "@/lib/film"
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildProductSchema,
} from "@/lib/seo/schema"
import { buildCategoryLinks, buildProductFaqs, buildProductSections, matchesProductFilter } from "@/lib/seo/page-content"
import { marketingLandingPages } from "@/data/seo/landing-pages"

export const revalidate = 300

// Cloudflare build: one page per product. Elsewhere pages render on request.
export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== "1") return []
  return (await fetchProducts()).map((p) => ({ id: p.id }))
}

/** First words of `text` that fit in `max` characters, without a trailing comma or dash. */
function clipWords(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max + 1)
  const atWord = cut
    .slice(0, cut.lastIndexOf(" "))
    .replace(/(\s+(for|with|and|the|of|to|in|&))+$/i, "")
    .replace(/[\s,–(-]+$/, "")
  return atWord || text.slice(0, max)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await fetchProduct(id)

  if (!product) {
    return buildMetadata({
      title: "Product Rental | Book My DSLR",
      description: "Product page not found.",
      path: `/product/${id}`,
      noIndex: true,
    })
  }

  // Same number the page shows (getPricing), never a separate figure.
  const { price } = getPricing(product)
  const rate = price > 0 ? formatINR(price) : null
  const name = product.name.trim()
  const short = shortProductName(name) || name
  const per = rate ? ` for ${rate}/day` : ""
  return buildMetadata({
    title: fitTitle(
      rate && `${name} on Rent in Bangalore – ${rate}/day${BRAND_SUFFIX}`,
      rate && `${name} Rental Bangalore – ${rate}/day${BRAND_SUFFIX}`,
      rate && `${short} on Rent in Bangalore – ${rate}/day${BRAND_SUFFIX}`,
      rate && `${short} on Rent – ${rate}/day${BRAND_SUFFIX}`,
      rate && `${short} Rent ${rate}/day`,
      // Long admin names: cut at a word so the price still shows, no "…".
      rate && `${clipWords(short, TITLE_MAX - ` – ${rate}/day`.length)} – ${rate}/day`,
      `${short} Rental Bangalore${BRAND_SUFFIX}`,
      short,
    ),
    description: fitDescription(
      withContact(`Rent the ${name} in Bangalore${per}, billed per 24 hours. Pickup in Kalyan Nagar or delivery across the city.`),
      withContact(`Rent the ${name} in Bangalore${per}. Pickup in Kalyan Nagar or delivery.`),
      withContact(`Rent the ${short} in Bangalore${per}. Pickup in Kalyan Nagar or delivery.`),
      withContact(`${short} on rent in Bangalore${per}. Pickup or delivery.`),
    ),
    path: `/product/${product.id}`,
    keywords: [
      `${product.name} rental Bangalore`,
      `${product.brand} ${product.category?.name ?? "camera"} rental Bangalore`,
      "camera rental Bangalore",
    ],
  })
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  try {
    const product = await fetchProduct(id)

    if (!product) {
      notFound()
    }

    const allProducts = await fetchProducts()
    const relatedProducts = allProducts
      .filter(p => p.category?.id === product.category?.id && p.id !== id)
      .slice(0, 4);

    const faqs = buildProductFaqs(product)

    return (
      <>
        <JsonLd
          data={[
            buildProductSchema(product, `/product/${product.id}`),
            buildFaqSchema(faqs),
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Rental Equipment", path: "/rental-equipment" },
              { name: product.category?.name ?? "Product", path: `/rental-equipment/${product.category?.slug ?? ""}` },
              { name: product.name, path: `/product/${product.id}` },
            ]),
          ]}
        />
        <ProductDetail product={product} related={relatedProducts} />
        <SeoContent
          eyebrow="The long read"
          title={`${product.name} rental in Bangalore`}
          intro={`Rates, pickup and delivery, and what to pair with the ${product.name}.`}
          sections={buildProductSections(product)}
          faqs={faqs}
          links={[
            // The model page for this exact camera or lens, when there is one.
            ...marketingLandingPages
              .filter((page) => page.kind === "gear" && page.filter && matchesProductFilter(product, page.filter))
              .slice(0, 2)
              .map((page) => ({ href: `/rentals/${page.slug}`, label: page.h1, description: page.description })),
            ...buildCategoryLinks(product.category),
          ].filter((link, i, all) => all.findIndex((l) => l.href === link.href) === i)}
        />
      </>
    )
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}
