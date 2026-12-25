import Link from "next/link"
import { JsonLd } from "@/components/seo/json-ld"
import { CallButton } from "@/components/seo/call-button"
import { marketingLandingPages } from "@/data/seo/landing-pages"
import { absoluteUrl, buildMetadata, withContact } from "@/lib/seo/metadata"
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/seo/schema"
import type { MarketingLandingPageConfig } from "@/lib/seo/types"

export const revalidate = 3600

const PATH = "/rentals"

export const metadata = buildMetadata({
  title: "Camera and Gear Rental Guides, Bangalore | Book My DSLR",
  description: withContact(
    "Find the right rental in Bangalore: pages for each popular camera, lens, gimbal, mic and drone, plus kits for weddings, YouTube, podcasts and short films.",
  ),
  path: PATH,
})

const GROUPS: { kind: NonNullable<MarketingLandingPageConfig["kind"]>; title: string }[] = [
  { kind: "gear", title: "Popular cameras and gear" },
  { kind: "use-case", title: "Kits by type of shoot" },
  { kind: "brand", title: "By brand" },
  { kind: "category", title: "By category" },
  { kind: "price", title: "Prices" },
]

export default function RentalsHubPage() {
  const pages = marketingLandingPages
  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Camera and gear rental guides in Bangalore",
            description: "Every Book My DSLR rental page, grouped by gear, shoot type and brand.",
            path: PATH,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rentals", path: PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: pages.map((page, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/rentals/${page.slug}`),
              name: page.h1,
            })),
          },
        ]}
      />

      <section className="border-b border-border">
        <div className="film-container py-12 md:py-20">
          <p className="label-mono mb-4 text-muted-foreground">Rentals · Bangalore</p>
          <h1 className="max-w-5xl font-serif text-display-l text-foreground">
            Find the right <em className="text-primary">rental</em>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-body">
            One page for each camera, lens and accessory people ask us about most, and ready-made kits for common shoots.
            Every page shows live per-day rates. Not sure what you need? Call us and tell us what you're shooting.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Want help choosing? <Link href="/guides" className="text-primary underline-offset-4 hover:underline">Read our rental guides</Link>.
          </p>
        </div>
      </section>

      {GROUPS.map((group) => {
        const items = pages.filter((page) => (page.kind ?? "category") === group.kind)
        if (!items.length) return null
        return (
          <section key={group.kind} className="border-b border-border py-12">
            <div className="film-container">
              <h2 className="mb-6 font-serif text-display-m text-foreground">{group.title}</h2>
              <ul className="grid gap-x-10 border-t border-border md:grid-cols-2">
                {items.map((page) => (
                  <li key={page.slug} className="border-b border-border">
                    <Link href={`/rentals/${page.slug}`} className="group block py-4">
                      <span className="block font-serif text-[22px] text-foreground group-hover:text-primary">
                        {page.h1} <span aria-hidden className="text-primary">→</span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{page.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}
    </>
  )
}
