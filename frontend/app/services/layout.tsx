import type React from "react"
import { buildMetadata, withContact } from "@/lib/seo/metadata"

// The page is a client component, so its metadata lives here.
export const metadata = buildMetadata({
  title: "Camera Rental & Production Services in Bangalore | Book My DSLR",
  description: withContact("Camera, lens and filmmaking gear rental in Bangalore, plus production support. Pickup in Kalyan Nagar or delivery."),
  path: "/services",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
