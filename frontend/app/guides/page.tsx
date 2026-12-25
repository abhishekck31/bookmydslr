import Link from "next/link"
import { JsonLd } from "@/components/seo/json-ld"
import { CallButton } from "@/components/seo/call-button"
import { guides } from "@/data/seo/guides"
import { absoluteUrl, buildMetadata, withContact } from "@/lib/seo/metadata"
import { buildBreadcrumbSchema, buildCollectionPageSchema } from "@/lib/seo/schema"

const PATH = "/guides"

export const metadata = buildMetadata({
  title: "Camera Rental Guides and Comparisons | Book My DSLR",
  description: withContact(
    "Plain guides for renting camera gear in Bangalore: how renting works, what to check at pickup, and which camera, gimbal or action camera to choose.",
  ),
  path: PATH,
})

export default function GuidesHubPage() {
  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            name: "Camera rental guides",
            description: "How-to guides and comparisons for renting camera gear in Bangalore.",
            path: PATH,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: guides.map((guide, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/guides/${guide.slug}`),
              name: guide.h1,
            })),
          },
        ]}
      />

      <section className="border-b border-border">
        <div className="film-container py-12 md:py-20">
          <p className="label-mono mb-4 text-muted-foreground">Guides · Bangalore</p>
          <h1 className="max-w-5xl font-serif text-display-l text-foreground">
            Rental <em className="text-primary">guides</em>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-body">
            Short, practical guides to help you pick the right gear and rent it without surprises. Still unsure? Call us and tell us what you're shooting.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="film-container">
          <ul className="grid gap-x-10 border-t border-border md:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide.slug} className="border-b border-border">
                <Link href={`/guides/${guide.slug}`} className="group block py-4">
                  <span className="block font-serif text-[22px] text-foreground group-hover:text-primary">
                    {guide.h1} <span aria-hidden className="text-primary">→</span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{guide.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            Ready to book? <Link href="/rentals" className="text-primary underline-offset-4 hover:underline">See every rental page</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
