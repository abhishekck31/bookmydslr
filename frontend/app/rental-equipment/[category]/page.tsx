import { notFound } from "next/navigation"
import { fetchCategories, fetchProducts } from "@/lib/api"
import { ProductBrowser } from "@/components/film/product-browser"
import { JsonLd } from "@/components/seo/json-ld"
import { SeoContent } from "@/components/seo/seo-content"
import { BRAND_SUFFIX, buildMetadata, cleanCategoryName, fitDescription, fitTitle, withContact } from "@/lib/seo/metadata"
import { formatINR } from "@/lib/film"
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/seo/schema"
import {
  buildCategoryLinks,
  buildCollectionFaqs,
  buildCollectionSections,
  fromPrice,
} from "@/lib/seo/page-content"

export const revalidate = 300

// Cloudflare build: one page per category. Elsewhere pages render on request.
export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== "1") return []
  return (await fetchCategories()).map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: categorySlug } = await params
  const categories = await fetchCategories()
  const category = categories.find((item) => item.slug === categorySlug)

  if (!category) {
    return buildMetadata({
      title: "Rental Equipment | Book My DSLR",
      description: "Browse rental equipment categories.",
      path: "/rental-equipment",
      noIndex: true,
    })
  }

  const products = (await fetchProducts()).filter((p) => p.category?.slug === category.slug)
  const name = cleanCategoryName(category.name)
  const from = fromPrice(products)
  const rate = from ? formatINR(from) : null
  return buildMetadata({
    title: fitTitle(
      rate && `${name} on Rent in Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `${name} Rental Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `${name} Rental Bangalore from ${rate}/day`,
      rate && `${name} on Rent from ${rate}/day${BRAND_SUFFIX}`,
      `${name} Rental Bangalore${BRAND_SUFFIX}`,
    ),
    description: fitDescription(
      withContact(`Rent ${name} in Bangalore${rate ? ` from ${rate}/day` : ""}: ${products.length} ${products.length === 1 ? "item" : "items"} with live rates. Pickup in Kalyan Nagar or delivery.`),
      withContact(`Rent ${name} in Bangalore${rate ? ` from ${rate}/day` : ""}. Pickup in Kalyan Nagar or delivery.`),
      withContact(`${name} on rent in Bangalore${rate ? ` from ${rate}/day` : ""}. Pickup or delivery.`),
    ),
    path: `/rental-equipment/${category.slug}`,
    keywords: [
      `${name} rental Bangalore`,
      `${name.toLowerCase()} on rent Bangalore`,
      "camera rental Bangalore",
    ],
  })
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const resolvedParams = await params
  const categorySlug = resolvedParams.category
  const [categories, products] = await Promise.all([fetchCategories(), fetchProducts()])
  const category = categories.find((item) => item.slug === categorySlug)

  if (!category) {
    return notFound()
  }

  const categoryProducts = products.filter((product) => product.category?.slug === categorySlug)
  const faqs = buildCollectionFaqs(category.name)

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: `${cleanCategoryName(category.name)} Rental Bangalore | Book My DSLR`,
            description: `Rent ${category.name.toLowerCase()} in Bangalore with live inventory and local support.`,
            path: `/rental-equipment/${category.slug}`,
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rental Equipment", path: "/rental-equipment" },
            { name: category.name, path: `/rental-equipment/${category.slug}` },
          ]),
        ]}
      />

      <ProductBrowser
        products={categoryProducts}
        categories={categories}
        currentCategorySlug={category.slug}
        title={category.name}
        intro={`${categoryProducts.length} ${categoryProducts.length === 1 ? "item" : "items"} in ${category.name}, rented by the day with pickup from Kalyan Nagar or delivery across Bangalore.`}
        breadcrumb={[
          { href: "/", label: "Home" },
          { href: "/rental-equipment", label: "All gear" },
          { href: `/rental-equipment/${category.slug}`, label: category.name },
        ]}
      />

      <SeoContent
        eyebrow="The long read"
        title={`${cleanCategoryName(category.name)} rentals in Bangalore`}
        intro="How renting works, pickup and delivery, and what to add to your kit."
        sections={buildCollectionSections({
          title: cleanCategoryName(category.name),
          categoryLabel: cleanCategoryName(category.name),
          audience: "photographers, filmmakers, creators, and production teams",
        })}
        faqs={faqs}
        links={buildCategoryLinks(category)}
      />
    </>
  )
}
