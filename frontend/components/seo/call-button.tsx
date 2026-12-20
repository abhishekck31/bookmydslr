"use client"

import { Phone } from "lucide-react"
import { FilmButton } from "@/components/film/primitives"
import { siteConfig } from "@/lib/seo/site"
import { trackCallClick } from "@/lib/track"

/** Tap-to-call button for landing pages; counted in GA4 as `phone_call_click` (placement "other"). */
export function CallButton({ size = "lg" }: { size?: "lg" | "md" }) {
  return (
    <FilmButton asChild size={size} variant="secondary">
      <a href={`tel:${siteConfig.phone}`} onClick={() => trackCallClick("other")}>
        <Phone aria-hidden className="h-[18px] w-[18px]" /> Call {siteConfig.phoneDisplay}
      </a>
    </FilmButton>
  )
}
