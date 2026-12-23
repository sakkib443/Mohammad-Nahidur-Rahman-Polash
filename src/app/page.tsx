import ProfileApp from "@/components/ProfileApp";
import { birthYear, calcAge, formatBirthDate } from "@/lib/derive";
import { getContent } from "@/lib/store";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  // Netlify sets URL to the site address at build time, so a plain deploy
  // gets the right canonical links with nothing to configure.
  process.env.URL ||
  "http://localhost:3000";

export default async function Home() {
  const content = await getContent();
  const { profile, links, books } = content;

  // Derived once on the server so the client renders the same age it hydrates with.
  const age = calcAge(profile.birthDate);
  const bornLabel = formatBirthDate(profile.birthDate);

  // Person schema — this is what search engines read to build a knowledge panel.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.nameBn || undefined,
    jobTitle: profile.headline,
    description: profile.overview,
    image: profile.avatar ? `${siteUrl}${profile.avatar}` : undefined,
    url: profile.website || siteUrl,
    birthDate: profile.birthDate || undefined,
    birthPlace: profile.birthPlace
      ? { "@type": "Place", name: profile.birthPlace }
      : undefined,
    address: profile.location
      ? { "@type": "PostalAddress", addressLocality: profile.location }
      : undefined,
    knowsAbout: profile.seoKeywords.length ? profile.seoKeywords : undefined,
    // Web profiles only: a mailto: tile is not a "same as" page.
    sameAs: links
      .map((l) => l.url.trim())
      .filter((u) => /^https?:\/\//i.test(u)),
    ...(books.length
      ? {
          author: books.map((b) => ({
            "@type": "Book",
            name: b.title,
            url: b.url || undefined,
            datePublished: b.year || undefined,
          })),
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProfileApp
        content={content}
        age={age}
        bornLabel={bornLabel}
        bornYear={birthYear(profile.birthDate)}
      />
    </>
  );
}
