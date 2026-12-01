import type React from "react"
import { buildMetadata, withContact } from "@/lib/seo/metadata"

// The page is a client component, so its metadata lives here.
export const metadata = buildMetadata({
  title: "Contact Book My DSLR – Call or WhatsApp +91 99721 22462",
  description: withContact("Camera rental in Kalyan Nagar, Bangalore: 2nd Floor, 212/1, Hennur Main Road. Open 8am–10pm daily. Book on WhatsApp or call."),
  path: "/contact",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
