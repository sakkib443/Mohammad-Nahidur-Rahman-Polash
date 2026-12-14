import { getApps, saveApps } from "@/lib/store";
import { bool, createResource, isObject, str, strList } from "@/lib/resource";
import type { AppItem } from "@/lib/types";

export const dynamic = "force-dynamic";

/** URL-safe segment, so a hand-typed name can never break /apps/<slug>. */
const toSlug = (value: string, fallback: string) => {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || fallback;
};

const { GET, PUT } = createResource<AppItem[]>({
  read: getApps,
  write: saveApps,
  validate: (input) => {
    if (!Array.isArray(input)) return null;
    return input.filter(isObject).map((a, i) => {
      const id = str(a.id) || `app${i + 1}`;
      const name = str(a.name);
      return {
        id,
        slug: toSlug(str(a.slug) || name, id),
        name,
        tagline: str(a.tagline),
        description: str(a.description),
        icon: str(a.icon),
        platform: str(a.platform) || "Android",
        version: str(a.version),
        size: str(a.size),
        updated: str(a.updated),
        requires: str(a.requires),
        packageName: str(a.packageName),
        file: str(a.file),
        storeUrl: str(a.storeUrl),
        storeLabel: str(a.storeLabel),
        screenshots: strList(a.screenshots),
        hidden: bool(a.hidden),
      };
    });
  },
});

export { GET, PUT };
