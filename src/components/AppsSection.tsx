import Image from "next/image";
import type { AppItem } from "@/lib/types";
import { AndroidIcon, AppIcon, ChevronIcon, DownloadIcon } from "./icons";

/** Shown when an app has no icon set yet. */
function IconFallback({ name }: { name: string }) {
  return (
    <span className="grid h-full w-full place-items-center bg-gradient-to-br from-brand to-accent text-[22px] font-semibold text-white">
      {name.trim().charAt(0).toUpperCase() || "A"}
    </span>
  );
}

export function AppCard({ app }: { app: AppItem }) {
  const meta = [app.platform, app.version && `v${app.version}`, app.size].filter(
    Boolean,
  );

  return (
    // A plain anchor, not next/link: a static export ships no RSC payload for
    // a dynamic segment, so the router would fetch a 404 before falling back.
    <a
      href={`/apps/${app.slug}`}
      className="kp-card block p-3 transition active:scale-[0.99] hover:border-brand/60"
    >
      <span className="flex gap-3">
        <span className="relative block h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[14px] bg-surface-2 ring-1 ring-line">
          {app.icon ? (
            <Image
              src={app.icon}
              alt={app.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            <IconFallback name={app.name} />
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold text-ink">
            {app.name}
          </span>
          {app.tagline ? (
            <span className="clamp-2 mt-0.5 block text-[12px] leading-relaxed text-muted">
              {app.tagline}
            </span>
          ) : null}
          {meta.length ? (
            <span className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] text-muted">
              {app.platform ? (
                <AndroidIcon width={13} height={13} className="text-accent" />
              ) : null}
              {meta.map((m, i) => (
                <span key={m} className="whitespace-nowrap">
                  {i > 0 ? <span className="mr-1.5 text-line">·</span> : null}
                  {m}
                </span>
              ))}
            </span>
          ) : null}
        </span>
      </span>

      <span className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-brand">
          <DownloadIcon width={15} height={15} />
          Free download
        </span>
        <span className="inline-flex items-center gap-0.5 text-[11.5px] text-muted">
          Details <ChevronIcon width={13} height={13} />
        </span>
      </span>
    </a>
  );
}

/** The "Mobile Apps" tab: one card per app, newest first in the saved order. */
export default function AppsSection({ apps }: { apps: AppItem[] }) {
  const visible = apps.filter((a) => a.name.trim() && !a.hidden);

  if (visible.length === 0) {
    return (
      <section className="px-4 py-10 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-surface-2 text-muted">
          <AppIcon width={22} height={22} />
        </span>
        <p className="mt-3 text-[13px] font-medium text-ink">No apps yet</p>
        <p className="mt-1 text-[12px] text-muted">
          Mobile apps will appear here once they are published.
        </p>
      </section>
    );
  }

  return (
    <section className="px-4 pt-4 pb-2">
      <h2 className="pb-0.5 text-[13px] font-semibold text-ink">Mobile Apps</h2>
      <p className="pb-3 text-[11.5px] leading-relaxed text-muted">
        Official Android apps — free to download, no account needed.
      </p>

      <div className="space-y-3">
        {visible.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </div>
    </section>
  );
}
