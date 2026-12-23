import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  // Netlify sets URL to the site address at build time, so a plain deploy
  // gets the right canonical links with nothing to configure.
  process.env.URL ||
  "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
