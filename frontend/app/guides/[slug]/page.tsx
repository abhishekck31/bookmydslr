import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/seo/json-ld"
import { CallButton } from "@/components/seo/call-button"
import { SeoContent } from "@/components/seo/seo-content"
import { Arrow, FilmButton } from "@/components/film/primitives"
import { guides } from "@/data/seo/guides"
import { BRAND_SUFFIX, absoluteUrl, buildMetadata, fitTitle, withContact } from "@/lib/seo/metadata"
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema"
import { siteConfig } from "@/lib/seo/site"

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) {
    return buildMetadata({ title: "Guides | Book My DSLR", description: "Camera rental guides.", path: "/guides", noIndex: true })
  }
  return buildMetadata({
    title: fitTitle(`${guide.title}${BRAND_SUFFIX}`, guide.title),
    description: withContact(guide.description),
    path: `/guides/${guide.slug}`,
  })
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) notFound()

  const path = `/guides/${guide.slug}`
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.h1,
            description: guide.description,
            url: absoluteUrl(path),
            mainEntityOfPage: absoluteUrl(path),
            datePublished: guide.addedOn,
            dateModified: guide.addedOn,
            author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
            publisher: {
              "@type": "Organization",
              name: siteConfig.name,
              logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.defaultOgImage) },
            },
          },
          buildFaqSchema(guide.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.h1, path },
          ]),
        ]}
      />

      <section className="border-b border-border">
        <div className="film-container py-12 md:py-20">
          <p className="label-mono mb-4 text-muted-foreground">Guides · Bangalore</p>
          <h1 className="max-w-5xl font-serif text-display-l text-foreground">{guide.h1}</h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-body">{guide.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <FilmButton asChild size="lg">
              <Link href={guide.rentHref}>
                {guide.rentLabel} <Arrow />
              </Link>
            </FilmButton>
            <CallButton />
          </div>
        </div>
      </section>

      <SeoContent
        frame={1}
        eyebrow="The guide"
        title={guide.h1}
        intro={guide.description}
        sections={guide.sections}
        faqs={guide.faqs}
        links={guide.internalLinks}
      />
    </>
  )
}
