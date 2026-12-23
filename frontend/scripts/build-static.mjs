// Cloudflare build: writes the whole site to frontend/out as plain files.
// `wrangler deploy` runs this by itself (see "build" in wrangler.jsonc).
import { execSync } from "node:child_process"
import { existsSync, rmSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const frontend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const run = (command) =>
  execSync(command, { cwd: frontend, stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } })

if (!existsSync(path.join(frontend, "node_modules/next"))) run("npm ci")

// Never reuse product data saved by an earlier build, nor its output.
rmSync(path.join(frontend, ".next/cache/fetch-cache"), { recursive: true, force: true })
rmSync(path.join(frontend, "out"), { recursive: true, force: true })

run("npx next build")

// A static site has no Next.js server to answer redirects, so hand the list in
// next.config.mjs to Cloudflare. ":path*" and a trailing ":n" become "*".
const { default: nextConfig } = await import(pathToFileURL(path.join(frontend, "next.config.mjs")))
const rules = (await nextConfig.redirects()).map(({ source, destination, permanent }) => {
  const from = source.replace(/\/:\w+\*$/, "/*").replace(/([^/]):\w+$/, "$1*")
  return `${from} ${destination} ${permanent ? 308 : 307}`
})
writeFileSync(path.join(frontend, "out/_redirects"), rules.join("\n") + "\n")
console.log(`Wrote ${rules.length} redirects.`)
