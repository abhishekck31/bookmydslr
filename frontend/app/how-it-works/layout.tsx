import type React from "react"
import { buildMetadata, withContact } from "@/lib/seo/metadata"

// The page is a client component, so its metadata lives here.
export const metadata = buildMetadata({
  title: "How Camera Rental Works – Book, Pick Up, Return | Book My DSLR",
  description: withContact("Choose gear and dates, confirm on WhatsApp, collect in Kalyan Nagar or get delivery, and return. Billed per 24 hours from pickup."),
  path: "/how-it-works",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
