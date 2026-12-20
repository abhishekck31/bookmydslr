import type { Product } from "@/types"
import { CATEGORY_GROUPS, formatINR, getPricing, groupOf } from "@/lib/film"
import { DELIVERY_FROM } from "@/lib/seo/locality-content"
import type { SeoNarrativeSection } from "@/lib/seo/types"

/**
 * Live per-day price ranges by gear type, from the same product data the
 * site lists. Nothing here is typed by hand, so it can't drift from the
 * real rates.
 */
export function buildPriceGuideSection(products: Product[]): SeoNarrativeSection {
  const ranges = new Map<string, { min: number; max: number }>()
  for (const product of products) {
    const { price } = getPricing(product)
    if (!(price > 0)) continue
    const key = groupOf(product).key
    const range = ranges.get(key)
    ranges.set(key, range ? { min: Math.min(range.min, price), max: Math.max(range.max, price) } : { min: price, max: price })
  }

  const bullets = CATEGORY_GROUPS.flatMap((group) => {
    const range = ranges.get(group.key)
    if (!range) return []
    const span = range.min === range.max ? formatINR(range.min) : `${formatINR(range.min)} to ${formatINR(range.max)}`
    return [`${group.name}: ${span} per day`]
  })

  return {
    title: "Per-day prices right now",
    paragraphs: [
      "These ranges come from the current rates of everything listed on the site, from the cheapest item in each group to the most expensive. Open any product for its exact rate and availability.",
      `Delivery across Bangalore starts at ${formatINR(DELIVERY_FROM)} and depends on distance; collecting from Kalyan Nagar avoids it.`,
    ],
    bullets: bullets.length ? bullets : ["Prices are loading. Open the rental equipment page to see every item's per-day rate."],
  }
}
