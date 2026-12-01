import type React from "react"
import { buildMetadata, withContact } from "@/lib/seo/metadata"

// The page is a client component, so its metadata lives here.
export const metadata = buildMetadata({
  title: "About Book My DSLR – Camera Rental in Kalyan Nagar, Bangalore",
  description: withContact("Book My DSLR rents cameras, lenses, drones and filmmaking gear from Hennur Main Road, Kalyan Nagar, Bangalore. Open 8am–10pm."),
  path: "/about",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
