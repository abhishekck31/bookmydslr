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

const faqs = buildCollectionFaqs("Camera Collection")

export async function generateMetadata() {
  const products = await fetchProducts()
  const items = products.filter((p) => groupOf(p).key === "cameras")
  const n = items.length
  const from = fromPrice(items)
  const rate = from ? formatINR(from) : null
  return buildMetadata({
    title: fitTitle(
      rate && `DSLR & Mirrorless Camera on Rent in Bangalore from ${rate}/day`,
      rate && `DSLR Camera on Rent in Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `Camera on Rent in Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      "DSLR & Mirrorless Camera Rental Bangalore | Book My DSLR",
    ),
    description: fitDescription(
      withContact(`Rent DSLR, mirrorless and cinema cameras in Bangalore${rate ? ` from ${rate}/day` : ""}: ${n} Canon, Sony and Nikon bodies. Pickup in Kalyan Nagar or delivery.`),
      withContact(`Rent DSLR & mirrorless cameras in Bangalore${rate ? ` from ${rate}/day` : ""}. Canon, Sony, Nikon. Pickup or delivery.`),
    ),
    path: "/cameras",
  keywords: ["camera rental Bangalore", "DSLR rental Bangalore", "mirrorless camera rental Bangalore"],
  })
}

export default async function CamerasPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()])
  const cameras = products.filter((p) => groupOf(p).key === "cameras")

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Camera Rental Bangalore | Camera Collection",
            description:
              "Browse DSLR and mirrorless camera rentals in Bangalore with verified gear and flexible plans.",
            path: "/cameras",
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Cameras", path: "/cameras" },
          ]),
        ]}
      />
      <ProductBrowser
        products={cameras}
        categories={categories}
        title="Cameras to rent"
        titleEmphasis="Cameras"
        intro="DSLR, mirrorless, cinema, vlogging and camcorder bodies — checked before every rental, priced by the day."
        breadcrumb={[{ href: "/", label: "Home" }, { href: "/cameras", label: "Cameras" }]}
      />
      <SeoContent
        eyebrow="The long read"
        title="Camera rentals in Bangalore for creators and professionals"
        intro="How renting works, pickup and delivery, and what to add to your camera."
        sections={buildCollectionSections({
          title: "Camera Collection",
          categoryLabel: "Cameras",
          audience: "creators, wedding teams, photographers, filmmakers, and students",
        })}
        faqs={faqs}
        links={buildCategoryLinks({ id: "camera", name: "Cameras", slug: "cameras" })}
      />
    </>
  )
}
