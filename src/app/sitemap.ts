import type { MetadataRoute } from "next";
import { getApps } from "@/lib/store";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  // Netlify sets URL to the site address at build time, so a plain deploy
  // gets the right canonical links with nothing to configure.
  process.env.URL ||
  "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const apps = await getApps();

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/apps`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...apps
      .filter((a) => !a.hidden && a.slug)
      .map((a) => ({
        url: `${siteUrl}/apps/${a.slug}`,
        lastModified: a.updated ? new Date(a.updated) : new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
