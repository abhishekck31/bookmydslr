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

const faqs = buildCollectionFaqs("Lens Collection")

export async function generateMetadata() {
  const products = await fetchProducts()
  const items = products.filter((p) => groupOf(p).key === "lenses")
  const n = items.length
  const from = fromPrice(items)
  const rate = from ? formatINR(from) : null
  return buildMetadata({
    title: fitTitle(
      rate && `Lens Rental Bangalore from ${rate}/day${BRAND_SUFFIX}`,
      rate && `Camera Lens on Rent in Bangalore from ${rate}/day`,
      "Lens Rental Bangalore | Book My DSLR",
    ),
    description: fitDescription(
      withContact(`${n} lenses on rent in Bangalore${rate ? ` from ${rate}/day` : ""}: Sony G Master, Canon EF and RF, Nikon, Sigma, Tamron. Pickup or delivery.`),
      withContact(`Rent camera lenses in Bangalore${rate ? ` from ${rate}/day` : ""}: ${n} Canon, Sony and Nikon primes and zooms. Pickup in Kalyan Nagar or delivery.`),
      withContact(`Rent camera lenses in Bangalore${rate ? ` from ${rate}/day` : ""}: Canon, Sony and Nikon mounts. Pickup or delivery.`),
    ),
    path: "/lenses",
  keywords: ["lens rental Bangalore", "camera lens rental Bangalore", "Canon lens rental Bangalore"],
  })
}

export default async function LensesPage() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()])
  const lenses = products.filter((p) => groupOf(p).key === "lenses")

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Lens Rental Bangalore | Lens Collection",
            description:
              "Browse lens rentals in Bangalore for portraits, weddings, wildlife, and filmmaking projects.",
            path: "/lenses",
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Lenses", path: "/lenses" },
          ]),
        ]}
      />
      <ProductBrowser
        products={lenses}
        categories={categories}
        title="Lenses to rent"
        titleEmphasis="Lenses"
        intro="Primes, zooms and adapters for Canon, Nikon and Sony mounts — for portraits, weddings, wildlife and film."
        breadcrumb={[{ href: "/", label: "Home" }, { href: "/lenses", label: "Lenses" }]}
      />
      <SeoContent
        eyebrow="The long read"
        title="Lens rentals in Bangalore for photo and video teams"
        intro="How renting works, pickup and delivery, and how to match a lens to your camera."
        sections={buildCollectionSections({
          title: "Lens Collection",
          categoryLabel: "Lenses",
          audience: "wedding teams, portrait photographers, creators, and filmmakers",
        })}
        faqs={faqs}
        links={[
          { href: "/rentals/sony-g-master-lens-rental-bangalore", label: "Sony G Master Lenses", description: "Sony's top zooms and primes." },
          { href: "/rentals/portrait-lens-rental-bangalore", label: "Portrait Lenses", description: "85mm and 50mm lenses for every mount." },
          { href: "/rentals/wide-angle-lens-rental-bangalore", label: "Wide Angle Lenses", description: "For interiors, real estate and landscapes." },
          { href: "/rentals/telephoto-lens-rental-bangalore", label: "Telephoto Lenses", description: "For wildlife, birds and sports." },
          ...buildCategoryLinks({ id: "lens", name: "Lenses", slug: "lenses" }),
        ]}
      />
    </>
  )
}
