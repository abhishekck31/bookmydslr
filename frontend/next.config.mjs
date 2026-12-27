/** @type {import('next').NextConfig} */
/**
 * Old-site /shop URLs still in Google's index (Search Console), mapped by
 * product name to today's /product/[id]. The old numeric suffixes are NOT
 * today's ids, so each one is listed explicitly.
 */
const LEGACY_SHOP_PRODUCTS = {
  "dji-mobile-gimbal-2-5": 32,
  "nikon-d5300-with-dual-lens-35": 87,
  "canon-550d-with-dual-lens-21": 75,
  "viltrox-ef-eos-m-electronic-af-auto-focus-lens-mount-adapter-for-canon-ef-ef-s-lens-to-canon-90": 96,
  "canon-80d-33": 82,
  "canon-10-18mm-ef-s-mount-wide-angle-lense-19": 17,
  "dji-rsc-3-axis-gimbal-for-mirrorless-camera-8": 35,
  "sony-np-z100-for-sony-a7m4-a7m3-a7m2-a7s3-71": 66,
  "nikon-d5600-48": 86,
  "canon-ef-85mm-f-1-8-usm-medium-telephoto-lense-for-canon-slr-cameras-60": 25,
  "digitek-led-video-lights-93": 154,
  "zoom-h6-6-track-portable-recorder-stereo-microphones-4-xlr-trs-87": 57,
}

// Set by scripts/build-static.mjs (the Cloudflare build): every page is written
// to out/ as a plain file, so no server runs. Vercel builds don't set it.
const staticExport = process.env.STATIC_EXPORT === "1"

const nextConfig = {
  ...(staticExport ? { output: "export" } : {}),
  compress: true,
  poweredByHeader: false,
  // Render <title>, description and canonical into <head> for every client.
  // By default Next 15 streams metadata into <body> for dynamic routes.
  htmlLimitedBots: /.*/,
  // Up to 4 API attempts x 25s per page while prerendering (default limit is 60s).
  staticPageGenerationTimeout: 180,
  async redirects() {
    const permanent = (source, destination) => ({ source, destination, permanent: true })
    return [
      // Legacy detail URLs — the canonical product page is /product/[id].
      ...["cameras", "lenses", "accessories"].map((section) => permanent(`/${section}/:id`, "/product/:id")),
      // Was a 307 from a page-level redirect(); 19k impressions in Search Console.
      permanent("/products", "/rental-equipment"),
      // /lenses ranks for lens searches (position 8 vs 38); one page instead of two.
      permanent("/rentals/lens-rental-bangalore", "/lenses"),
      // Old-site URLs that 404 today.
      permanent("/our-services", "/services"),
      permanent("/contactus", "/contact"),
      permanent("/equipment", "/rental-equipment"),
      permanent("/shop/category/flash-light-:n", "/rental-equipment/photography-lights-flash"),
      ...Object.entries(LEGACY_SHOP_PRODUCTS).map(([slug, id]) => permanent(`/shop/${slug}`, `/product/${id}`)),
      permanent("/shop/:path*", "/rental-equipment"),
      permanent("/shop", "/rental-equipment"),
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 7,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'abhishek31.pythonanywhere.com',
      },
      {
        protocol: 'https',
        hostname: 'logos-world.net',
      },
      {
        protocol: 'https',
        hostname: 'cdn.freebiesupply.com',
      },
      {
        protocol: 'https',
        hostname: 'images.seeklogo.com',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
      },
      {
        protocol: 'https',
        hostname: 'www.pngplay.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'www.designinfo.in',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.jiostore.online',
      },
      {
        protocol: 'https',
        hostname: 'www.sony-asia.com',
      },
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com',
      },
      {
        protocol: 'https',
        hostname: 'www.sigma-global.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.media.amplience.net',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
}

export default nextConfig
