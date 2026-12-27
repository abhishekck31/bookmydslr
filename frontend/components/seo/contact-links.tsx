"use client"

import type { AnchorHTMLAttributes } from "react"
import { siteConfig } from "@/lib/seo/site"
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/film"
import { trackCallClick, trackWhatsAppClick } from "@/lib/track"

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">

/** tel: link that records `phone_call_click` (placement "other") before the call starts. */
export function TrackedCallLink(props: AnchorProps) {
  return <a {...props} href={`tel:${siteConfig.phone}`} onClick={() => trackCallClick("other")} />
}

/** WhatsApp link that records `whatsapp_click` (general enquiry) in GA4/GTM and the admin dashboard. */
export function TrackedWhatsAppLink({ message = DEFAULT_WHATSAPP_MESSAGE, ...props }: AnchorProps & { message?: string }) {
  return (
    <a
      {...props}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick({ event_type: "general_enquiry" })}
    />
  )
}
