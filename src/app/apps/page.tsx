import type { Metadata } from "next";
import Link from "next/link";
import AppsSection from "@/components/AppsSection";
import { ChevronIcon } from "@/components/icons";
import { getApps, getProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return {
    title: "Mobile Apps",
    description: `Free Android apps by ${profile.name} — download directly from this website.`,
    alternates: { canonical: "/apps" },
  };
}

export default async function AppsPage() {
  const [apps, profile] = await Promise.all([getApps(), getProfile()]);

  return (
    <main className="min-h-screen bg-backdrop pb-12">
      <div className="border-b border-line bg-surface px-4 pb-4 pt-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline"
        >
          <ChevronIcon width={14} height={14} className="rotate-180" />
          {profile.name}
        </Link>
        <h1 className="mt-3 text-[20px] font-semibold text-ink">Mobile Apps</h1>
      </div>

      <AppsSection apps={apps} />
    </main>
  );
}
