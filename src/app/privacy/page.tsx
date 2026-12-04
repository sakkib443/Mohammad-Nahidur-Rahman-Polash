import type { Metadata } from "next";
import Link from "next/link";
import { getProfile } from "@/lib/store";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the website and the Android app handle your information.",
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE_DATE = "4 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h2 className="text-[17px] font-semibold text-ink">{title}</h2>
      <div className="mt-2 space-y-2 text-[14px] leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default async function PrivacyPage() {
  const profile = await getProfile();
  const email = profile.email;

  return (
    <main className="min-h-screen bg-backdrop px-4 py-10">
      <article className="mx-auto max-w-2xl rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <Link href="/" className="text-[13px] font-medium text-brand hover:underline">
          ← Back to {profile.name}
        </Link>
        <h1 className="mt-4 text-[26px] font-semibold text-ink">Privacy Policy</h1>
        <p className="mt-1 text-[13px] text-muted">Effective {EFFECTIVE_DATE}</p>

        <p className="mt-5 text-[14px] leading-relaxed text-muted">
          This policy explains what information is handled by the website of {profile.name} and by
          the Android app (package <code>com.mohammadnahidurrahmanpolash.app</code>), together
          called &ldquo;the service&rdquo;. The service has no user accounts, no advertising and no
          analytics or tracking tools.
        </p>

        <Section title="The Android app">
          <p>
            The app collects no personal information. It has no forms, no sign-up and no sign-in, and its photos,
            text and links are built in. It only stores your theme choice on your own device.
          </p>
        </Section>

        <Section title="Information you choose to send">
          <p>
            If you use the contact form on this website, we receive the <strong>name</strong>, <strong>email address</strong>{" "}
            and <strong>message</strong> you type, plus the time it was sent. We use this only to read and
            reply to your message. It is stored on our server, only the most recent 500 messages are kept,
            and it is never sold or shared with anyone. Sending a message is optional; everything else
            works without it.
          </p>
        </Section>

        <Section title="Information collected automatically">
          <p>
            <strong>Visit counter:</strong> each visit adds one to an anonymous total. No identifier,
            device information or IP address is saved with it.
          </p>
          <p>
            <strong>Spam protection:</strong> when the contact form is used, the sender&rsquo;s IP address is
            held briefly in server memory to limit repeated messages. It is not written to storage.
          </p>
        </Section>

        <Section title="Information stored on your device">
          <p>
            The app keeps your light or dark theme choice and a copy of the public content (photos, links,
            videos list) on your own device so it works offline. This never leaves your device, and
            uninstalling the app removes it.
          </p>
        </Section>

        <Section title="What we do not collect">
          <p>
            We do not collect your location, contacts, photos, files, camera, microphone, phone number,
            device identifiers or payment information, and the app does not ask for those permissions.
          </p>
        </Section>

        <Section title="Other services">
          <p>
            Links to YouTube, Facebook, WhatsApp, TikTok, Instagram and other platforms open those services,
            and videos may be played from YouTube. Once you leave our service, the other platform&rsquo;s own
            privacy policy applies.
          </p>
        </Section>

        <Section title="Children">
          <p>The service is not directed at children under 13, and we do not knowingly collect their information.</p>
        </Section>

        <Section title="Security">
          <p>Information sent through the website&rsquo;s contact form travels over an encrypted (HTTPS) connection.</p>
        </Section>

        <Section title="Your choices and deletion">
          <p>
            You can ask us to delete a message you sent, or ask what we hold about you, by emailing{" "}
            {email ? (
              <a href={`mailto:${email}`} className="text-brand hover:underline">
                {email}
              </a>
            ) : (
              "the address on our website"
            )}
            . We will respond within 30 days.
          </p>
        </Section>

        <Section title="Changes">
          <p>If this policy changes, the new version will be posted on this page with a new effective date.</p>
        </Section>

        <Section title="Contact">
          <p>
            {profile.name}
            {profile.location ? `, ${profile.location}` : ""}
            {email ? (
              <>
                {" "}
                &middot;{" "}
                <a href={`mailto:${email}`} className="text-brand hover:underline">
                  {email}
                </a>
              </>
            ) : null}
          </p>
        </Section>
      </article>
    </main>
  );
}
