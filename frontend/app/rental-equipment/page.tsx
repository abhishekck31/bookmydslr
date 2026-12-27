import { fetchCategories, fetchProducts } from "@/lib/api"
import { formatINR } from "@/lib/film"
import { ProductBrowser } from "@/components/film/product-browser"
import { JsonLd } from "@/components/seo/json-ld"
import { HomeSeoAccordion } from "@/components/homepage/home-seo-accordion"
import { BRAND_SUFFIX, buildMetadata, fitDescription, fitTitle, withContact } from "@/lib/seo/metadata"
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
} from "@/lib/seo/schema"
import { buildCategoryLinks, buildCollectionFaqs, buildCollectionSections, fromPrice } from "@/lib/seo/page-content"

export const revalidate = 300

const faqs = buildCollectionFaqs("Rental Equipment")

export async function generateMetadata() {
  const products = await fetchProducts()
  const items = products
  const n = items.length
  const from = fromPrice(items)
  const rate = from ? formatINR(from) : null
  return buildMetadata({
    title: fitTitle(
      `Camera Equipment Rental Bangalore: ${n} Items${BRAND_SUFFIX}`,
      `Camera Equipment Rental Bangalore: ${n} Items`,
      rate && `Camera Equipment Rental Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      "Camera Equipment Rental Bangalore | Book My DSLR",
    ),
    description: fitDescription(
      withContact(`Cameras, lenses, drones, gimbals, lights and mics: all ${n} items we rent in Bangalore, with live day rates. Pickup or delivery.`),
      withContact(`All ${n} items we rent in Bangalore${rate ? `, from ${rate}/day` : ""}: cameras, lenses, drones, gimbals, lights, audio. Pickup or delivery.`),
      withContact(`${n} cameras, lenses, drones and more on rent in Bangalore${rate ? ` from ${rate}/day` : ""}. Pickup or delivery.`),
    ),
    path: "/rental-equipment",
  keywords: [
    "rental equipment Bangalore",
    "camera gear rental Bangalore",
    "filmmaking equipment rental Bangalore",
    "photography equipment rental Bangalore",
  ],
  })
}

export default async function RentalEquipmentPage() {
  const [categories, products] = await Promise.all([fetchCategories(), fetchProducts()])

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Rental Equipment Bangalore | Book My DSLR",
            description:
              "Browse camera, lens, drone, lighting, audio, and filmmaking equipment rentals in Bangalore.",
            path: "/rental-equipment",
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rental Equipment", path: "/rental-equipment" },
          ]),
        ]}
      />
      <ProductBrowser
        products={products}
        categories={categories}
        title="All gear, by the day"
        titleEmphasis="by the day"
        intro="Cameras, lenses, drones, gimbals, light and sound. Filter by category, brand and price, then book on WhatsApp."
        breadcrumb={[{ href: "/", label: "Home" }, { href: "/rental-equipment", label: "All gear" }]}
      />
      <HomeSeoAccordion
        triggerLabel="Rental equipment in Bangalore — the long read"
        title="Rental equipment in Bangalore for photography, video, and production"
        intro="How renting works, pickup and delivery, and how to build a complete kit."
        sections={buildCollectionSections({
          title: "Rental Equipment",
          categoryLabel: "Camera equipment",
          audience: "photographers, filmmakers, creators, event teams, and agencies",
        })}
        faqs={faqs}
        links={buildCategoryLinks()}
      />
    </>
  )
}
