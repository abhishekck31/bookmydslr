"use client"

import * as React from "react"
import { siteConfig } from "@/lib/seo/site"
import { trackCallClick, type CallPlacement } from "@/lib/track"

/**
 * A tel: link that records the tap in GA4/GTM. Usable from server components,
 * including as the child of `<FilmButton asChild>`.
 */
export const CallLink = React.forwardRef<
  HTMLAnchorElement,
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { placement: CallPlacement }
>(function CallLink({ placement, onClick, children, ...rest }, ref) {
  return (
    <a
      ref={ref}
      href={`tel:${siteConfig.phone}`}
      onClick={(e) => {
        trackCallClick(placement)
        onClick?.(e)
      }}
      {...rest}
    >
      {children ?? siteConfig.phoneDisplay}
    </a>
  )
})
