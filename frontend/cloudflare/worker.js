// The site itself is plain files, which Cloudflare serves without this script.
// It runs only for addresses that match no file, and on the schedule in
// wrangler.jsonc, when it starts a new build so new products and prices appear.
export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request)
  },

  async scheduled(_event, env) {
    if (!env.DEPLOY_HOOK_URL) {
      console.warn("DEPLOY_HOOK_URL is not set, so the site was not rebuilt.")
      return
    }
    const res = await fetch(env.DEPLOY_HOOK_URL, { method: "POST" })
    if (!res.ok) throw new Error(`Could not start a rebuild: HTTP ${res.status}`)
    console.log("Rebuild started.")
  },
}
