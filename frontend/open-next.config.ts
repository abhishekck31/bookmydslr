import { defineCloudflareConfig } from "@opennextjs/cloudflare"
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache"
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue"

// Pages use `revalidate` (time-based refresh) only, never revalidateTag/Path,
// so no tag cache is needed.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
  // Serve cached pages without starting the Next.js server (less CPU per visit).
  enableCacheInterception: true,
})
