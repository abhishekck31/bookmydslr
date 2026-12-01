import type React from "react"
import { buildMetadata } from "@/lib/seo/metadata"

// The page is a client component, so its metadata lives here.
export const metadata = buildMetadata({
  title: "Rental Terms & Conditions | Book My DSLR",
  description: "Book My DSLR rental terms: rental agreement, payment, customer responsibilities and the optional damage protection plan.",
  path: "/terms",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
