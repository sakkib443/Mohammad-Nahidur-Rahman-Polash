import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getApps, getProfile } from "@/lib/store";
import type { AppItem } from "@/lib/types";
import {
  AndroidIcon,
  ChevronIcon,
  DownloadIcon,
  LinkIcon,
  ShareIcon,
} from "@/components/icons";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

async function findApp(slug: string): Promise<AppItem | null> {
  const apps = await getApps();
  return apps.find((a) => a.slug === slug && !a.hidden) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await findApp(slug);
  if (!app) return { title: "App not found" };

  const description =
    app.tagline || app.description.split("\n")[0].slice(0, 200);

  return {
    title: app.name,
    description,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: {
      type: "website",
      title: app.name,
      description,
      url: `/apps/${app.slug}`,
      images: app.icon ? [{ url: app.icon, width: 512, height: 512 }] : [],
    },
    twitter: {
      card: "summary",
      title: app.name,
      description,
      images: app.icon ? [app.icon] : [],
    },
  };
}

/** "2026-12-12" -> "12 December 2026"; anything else is shown as given. */
function prettyDate(value: string): string {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Spec({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null;
  return (
    <div className="flex items-start justify-between gap-3 border-b border-line py-2 last:border-0">
      <span className="text-[12px] text-muted">{label}</span>
      <span className="text-right text-[12px] font-medium text-ink break-all">
        {value}
      </span>
    </div>
  );
}

export default async function AppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [app, profile] = await Promise.all([findApp(slug), getProfile()]);
  if (!app) notFound();

  const paragraphs = app.description.split("\n").filter((p) => p.trim());

  // SoftwareApplication — what Google reads to show the app with its icon.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.tagline || paragraphs[0],
    applicationCategory: "LifestyleApplication",
    operatingSystem: app.requires || app.platform,
    softwareVersion: app.version || undefined,
    fileSize: app.size || undefined,
    datePublished: app.updated || undefined,
    image: app.icon ? `${siteUrl}${app.icon}` : undefined,
    downloadUrl: app.file ? `${siteUrl}${app.file}` : app.storeUrl || undefined,
    installUrl: `${siteUrl}/apps/${app.slug}`,
    author: { "@type": "Person", name: profile.name, url: siteUrl },
    offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
  };

  return (
    <main className="min-h-screen bg-backdrop pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b border-line bg-surface px-4 pb-5 pt-5">
        <Link
          href="/#mobile-apps"
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline"
        >
          <ChevronIcon width={14} height={14} className="rotate-180" />
          All mobile apps
        </Link>

        <div className="mt-4 flex gap-3.5">
          <span className="relative block h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[18px] bg-surface-2 ring-1 ring-line">
            {app.icon ? (
              <Image
                src={app.icon}
                alt={app.name}
                fill
                sizes="96px"
                priority
                className="object-cover"
              />
            ) : (
              <span className="grid h-full w-full place-items-center bg-gradient-to-br from-brand to-accent text-[28px] font-semibold text-white">
                {app.name.trim().charAt(0).toUpperCase()}
              </span>
            )}
          </span>

          <div className="min-w-0 flex-1">
            <h1 className="text-[18px] font-semibold leading-tight text-ink">
              {app.name}
            </h1>
            <p className="mt-0.5 text-[12px] text-muted">{profile.name}</p>
            {app.tagline ? (
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                {app.tagline}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-muted">
          {app.platform ? (
            <span className="inline-flex items-center gap-1.5">
              <AndroidIcon width={14} height={14} className="text-accent" />
              {app.platform}
            </span>
          ) : null}
          {app.size ? <span>{app.size}</span> : null}
          {app.version ? <span>Version {app.version}</span> : null}
          <span className="inline-flex items-center gap-1 font-medium text-accent">
            Free
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {app.file ? (
            <a
              href={app.file}
              download
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-[13.5px] font-semibold text-white transition active:scale-[0.99]"
            >
              <DownloadIcon width={18} height={18} />
              Download APK{app.size ? ` · ${app.size}` : ""}
            </a>
          ) : null}

          {app.storeUrl ? (
            <a
              href={app.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-[13px] font-medium text-ink transition active:scale-[0.99]"
            >
              <LinkIcon width={16} height={16} />
              {app.storeLabel || "Get it from the store"}
            </a>
          ) : null}
        </div>
      </div>

      {app.screenshots.length > 0 ? (
        <section className="pt-5">
          <h2 className="px-4 pb-2 text-[13px] font-semibold text-ink">
            Screenshots
          </h2>
          <div className="no-scrollbar snap-x-strip flex gap-3 overflow-x-auto px-4 pb-1">
            {app.screenshots.map((src, i) => (
              <span
                key={src}
                className="relative block h-[300px] w-[169px] shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2"
              >
                <Image
                  src={src}
                  alt={`${app.name} screenshot ${i + 1}`}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {paragraphs.length > 0 ? (
        <section className="px-4 pt-6">
          <h2 className="pb-2 text-[13px] font-semibold text-ink">
            About this app
          </h2>
          <div className="kp-card space-y-2.5 p-3.5">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-[12.5px] leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      <section className="px-4 pt-6">
        <h2 className="pb-2 text-[13px] font-semibold text-ink">Details</h2>
        <div className="kp-card px-3.5 py-1">
          <Spec label="Version" value={app.version} />
          <Spec label="Size" value={app.size} />
          <Spec label="Updated" value={prettyDate(app.updated)} />
          <Spec label="Requires" value={app.requires} />
          <Spec label="Platform" value={app.platform} />
          <Spec label="Package" value={app.packageName} />
          <Spec label="Price" value="Free" />
        </div>
      </section>

      {app.file ? (
        <section className="px-4 pt-6">
          <h2 className="pb-2 text-[13px] font-semibold text-ink">
            How to install
          </h2>
          <ol className="kp-card list-decimal space-y-1.5 p-3.5 pl-7 text-[12.5px] leading-relaxed text-muted">
            <li>Tap the download button above and wait for the file.</li>
            <li>Open it from your notifications or the Downloads folder.</li>
            <li>
              If Android asks, allow installing apps from this source — the file
              comes from this website, not from the Play Store.
            </li>
            <li>Tap Install, then Open.</li>
          </ol>
          <p className="mt-2 px-1 text-[11px] leading-relaxed text-muted">
            The app asks for no account and no permissions, and it collects no
            personal information. See the{" "}
            <Link href="/privacy" className="text-brand hover:underline">
              privacy policy
            </Link>
            .
          </p>
        </section>
      ) : null}

      <footer className="mt-8 border-t border-line px-4 py-5 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-brand hover:underline"
        >
          <ShareIcon width={13} height={13} />
          {profile.name}
        </Link>
      </footer>
    </main>
  );
}
