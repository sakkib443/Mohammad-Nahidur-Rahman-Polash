import type { MetadataRoute } from "next";
import { getApps } from "@/lib/store";

// The app list is editable, and reading it must not happen at build time.
export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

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
