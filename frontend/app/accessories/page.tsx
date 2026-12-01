import { fetchCategories, fetchProducts } from "@/lib/api"
import { groupOf, formatINR } from "@/lib/film"
import { ProductBrowser } from "@/components/film/product-browser"
import { JsonLd } from "@/components/seo/json-ld"
import { SeoContent } from "@/components/seo/seo-content"
import { BRAND_SUFFIX, buildMetadata, fitDescription, fitTitle, withContact } from "@/lib/seo/metadata"
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/seo/schema"
import { buildCategoryLinks, buildCollectionFaqs, buildCollectionSections, fromPrice } from "@/lib/seo/page-content"

export const revalidate = 300

const faqs = buildCollectionFaqs("Accessories Collection")

export async function generateMetadata() {
  const products = await fetchProducts()
  const items = products.filter((p) => !["cameras", "lenses"].includes(groupOf(p).key))
  const n = items.length
  const from = fromPrice(items)
  const rate = from ? formatINR(from) : null
  return buildMetadata({
    title: fitTitle(
      rate && `Camera Accessories on Rent in Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `Camera Accessories Rental Bangalore from ${rate}/day`,
      "Camera Accessories Rental Bangalore | Book My DSLR",
    ),
    description: fitDescription(
      withContact(`Rent gimbals, GoPro, drones, lights, mics and tripods in Bangalore${rate ? ` from ${rate}/day` : ""}. Pickup in Kalyan Nagar or delivery.`),
      withContact(`Rent gimbals, GoPro, drones, lights and mics in Bangalore${rate ? ` from ${rate}/day` : ""}. Pickup or delivery.`),
    ),
    path: "/accessories",
  keywords: [
    "camera accessories rental Bangalore",
    "filmmaking accessories rental Bangalore",
    "photography equipment rental Bangalore",
  ],
  })
}

export default async function AccessoriesPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()])
  const accessories = products.filter((p) => !["cameras", "lenses"].includes(groupOf(p).key))


  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Camera Accessories Rental Bangalore | Book My DSLR",
            description:
              "Rent gimbals, drones, lights, mics, tripods, flashes, batteries, and camera accessories in Bangalore.",
            path: "/accessories",
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Accessories", path: "/accessories" },
          ]),
        ]}
      />
      <ProductBrowser
        products={accessories}
        categories={categories}
        title="Accessories to rent"
        titleEmphasis="Accessories"
        intro="Gimbals, drones, lights, mics, tripods, monitors and power — everything that turns a body into a working kit."
        breadcrumb={[{ href: "/", label: "Home" }, { href: "/accessories", label: "Accessories" }]}
      />
      <SeoContent
        eyebrow="The long read"
        title="Accessory rentals in Bangalore for complete shoot-ready kits"
        intro="How renting works, pickup and delivery, and how to round out your kit."
        sections={buildCollectionSections({
          title: "Accessories Collection",
          categoryLabel: "Camera accessories",
          audience: "creators, photographers, production teams, and event crews",
        })}
        faqs={faqs}
        links={buildCategoryLinks({ id: "accessories", name: "Accessories", slug: "accessories" })}
      />
    </>
  )
}
