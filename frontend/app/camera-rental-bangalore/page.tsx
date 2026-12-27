import { fetchProducts } from "@/lib/api"
import { LandingPageTemplate } from "@/components/seo/landing-page-template"
import { LocalityDirectory } from "@/components/seo/locality-directory"
import { JsonLd } from "@/components/seo/json-ld"
import { buildMetadata, withContact } from "@/lib/seo/metadata"
import { PUBLISHED_LOCALITIES } from "@/data/seo/localities"
import {
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
} from "@/lib/seo/schema"
import { buildMainCityFaqs, buildMainCitySections, pickProducts } from "@/lib/seo/page-content"

export const revalidate = 300

// The home page answers "camera rental Bangalore"; this page answers "near me":
// which areas we deliver to and how far each is from the pickup point.
const pageTitle = `Camera Rental Near You: ${PUBLISHED_LOCALITIES.length} Bangalore Areas`
const pageDescription = withContact(
  `Find camera rental near you: pick your area for delivery, or collect in Kalyan Nagar (8am–10pm). ${PUBLISHED_LOCALITIES.length} areas, HSR Layout to Yelahanka.`,
)

const faqs = buildMainCityFaqs()

export const metadata = buildMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/camera-rental-bangalore",
  keywords: [
    "camera on rent Bangalore",
    "camera rental near me",
    "camera rent near me Bangalore",
    "camera delivery Bangalore",
  ],
})

export default async function CameraRentalBangalorePage() {
  const products = await fetchProducts()
  const featuredProducts = pickProducts(products, undefined, 8)

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: pageTitle,
            description: pageDescription,
            path: "/camera-rental-bangalore",
          }),
          buildFaqSchema(faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Camera Rental Bangalore", path: "/camera-rental-bangalore" },
          ]),
          buildLocalBusinessSchema("/camera-rental-bangalore"),
        ]}
      />

      <LandingPageTemplate
        eyebrow="Rentals · Bangalore"
        titleEmphasis="Near You"
        heroMarker="Kalyan Nagar · 560043"
        title="Camera Rental Near You, Anywhere in Bangalore"
        description={pageDescription}
        bullets={[
          "DSLR, mirrorless, cinema cameras, drones, and accessories",
          "Pickup in Kalyan Nagar · delivery across Bangalore from ₹200, by distance",
          "Built for photographers, filmmakers, creators, production teams, and students",
        ]}
        products={featuredProducts}
        contentTitle="Renting a camera in Bangalore"
        contentIntro="What you can rent, how booking works, and how pickup and delivery work in your area."
        sections={buildMainCitySections()}
        faqs={faqs}
        internalLinks={[
          { href: "/rentals/dslr-camera-rental-bangalore", label: "DSLR Rental Bangalore", description: "Budget and professional DSLR rental options." },
          { href: "/rentals/mirrorless-camera-rental-bangalore", label: "Mirrorless Camera Rentals", description: "Creator and hybrid camera options for modern shoots." },
          { href: "/lenses", label: "Lens Rental Bangalore", description: "Match bodies with portrait, zoom, and wide-angle glass." },
          { href: "/camera-rental-bangalore/kalyan-nagar", label: "Kalyan Nagar Rentals", description: "Our pickup point is here, on Hennur Main Road." },
          { href: "/rentals/camera-rental-price-bangalore", label: "Camera Rental Prices", description: "Live per-day price ranges by type of gear." },
          { href: "/rentals", label: "All Rental Guides", description: "Pages for popular cameras and kits for every kind of shoot." },
        ]}
      />
      <LocalityDirectory />
    </>
  )
}
