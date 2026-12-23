// Saves a copy of the public product API to data/catalogue.json. The Cloudflare
// build uses that copy, because its servers can't always reach the API.
// .github/workflows/update-catalogue.yml runs this every hour and commits the
// file only when something changed, which makes Cloudflare rebuild the site.
//
// By hand: node scripts/update-catalogue.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const API = (process.env.NEXT_PUBLIC_API_BASE_URL || "https://abhishek31.pythonanywhere.com/api").replace(/\/$/, "")
const FILE = fileURLToPath(new URL("../data/catalogue.json", import.meta.url))
const ATTEMPTS = 4

/** The real reason behind Node's bare "fetch failed": error code and address. */
function reason(error) {
  const causes = error.cause?.errors ?? [error.cause ?? error]
  return causes.map((c) => [c.code, c.address, c.message].filter(Boolean).join(" ")).join("; ")
}

async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(60_000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.json()
    } catch (error) {
      console.warn(`${url} failed (attempt ${attempt}/${ATTEMPTS}): ${reason(error)}`)
      if (attempt === ATTEMPTS) throw new Error(`Giving up on ${url}`)
      await new Promise((r) => setTimeout(r, 5_000 * attempt))
    }
  }
}

async function getAll(endpoint) {
  const rows = []
  let url = `${API}${endpoint}`
  while (url) {
    const page = await getJson(url)
    if (Array.isArray(page)) return page
    if (!Array.isArray(page.results)) throw new Error(`Unexpected answer from ${url}`)
    rows.push(...page.results)
    // `next` can carry another host name; keep ours.
    url = page.next ? `${API}${new URL(page.next).pathname.replace(/^\/api/, "")}${new URL(page.next).search}` : null
  }
  return rows
}

// Only the fields the website shows are saved.
const pick = (row, keys) => Object.fromEntries(keys.map((k) => [k, row[k] ?? null]))
const category = (c) => pick(c, ["id", "name", "description", "image"])
const product = (p) => ({
  ...pick(p, ["id", "name", "description", "price_per_day", "final_price", "image_url", "is_available", "category"]),
  category_detail: category(p.category_detail),
  brand: p.brand ?? null,
  brand_detail: p.brand_detail ? pick(p.brand_detail, ["id", "name"]) : null,
  created_at: p.created_at ?? null,
})

const products = (await getAll("/products/?page_size=250")).map(product)
const categories = (await getAll("/categories/?page_size=250")).map(category)
const durationDiscounts = (await getAll("/duration-discounts/")).map((d) =>
  pick(d, ["id", "min_days", "max_days", "discount_percentage", "label"]),
)

// Never replace a good copy with an empty or broken one.
if (!categories.length) throw new Error("The API returned no categories.")
if (products.some((p) => !p.id || !p.name)) throw new Error("The API returned a product without an id or name.")
const before = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")).products.length : 0
if (products.length < Math.max(1, before / 2)) {
  throw new Error(`The API returned ${products.length} products, but the saved copy has ${before}. Keeping the saved copy.`)
}

writeFileSync(FILE, JSON.stringify({ products, categories, durationDiscounts }, null, 1) + "\n")
console.log(`Saved ${products.length} products, ${categories.length} categories, ${durationDiscounts.length} discounts.`)
