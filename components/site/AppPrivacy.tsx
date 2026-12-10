import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { SiteBar } from "@/components/site/SiteBar";
import { Container } from "@/components/ui/Container";
import { type Dictionary, type Locale, localePath } from "@/i18n";

const linkClass =
  "font-medium text-text underline decoration-border decoration-2 underline-offset-4 hover:decoration-accent";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-card">{title}</h2>
      <div className="mt-3 text-text-muted">{children}</div>
    </section>
  );
}

/** Privacy policy of one of the mobile apps (S-05, S-06): same layout, the copy comes from the dictionary. */
export function AppPrivacy({
  lang,
  dict,
  path,
  policy,
  email,
}: {
  lang: Locale;
  dict: Dictionary;
  path: string;
  policy: Dictionary["basabasiPrivacy"];
  email: string;
}) {
  const [websiteBefore, websiteAfter] = policy.websiteBody.split("{link}");
  const [contactBefore, contactAfter] = policy.contactBody.split("{email}");

  return (
    <>
      <SiteBar lang={lang} dict={dict} path={path} />
      <main id="content" tabIndex={-1} className="pt-16">
        <Container className="pt-10 pb-16 lg:pt-18 lg:pb-24">
          <article className="max-w-[65ch]">
            <h1 className="text-display text-balance">{policy.title}</h1>
            <p className="mt-3 text-small text-text-muted">{policy.updated}</p>
            <p className="mt-6 text-lead font-semibold text-pretty">{policy.intro}</p>

            <Section title={policy.collectTitle}>
              <p>{policy.collectBody}</p>
            </Section>

            <Section title={policy.deviceTitle}>
              <p>{policy.deviceIntro}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {policy.deviceItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-3">{policy.deviceOutro}</p>
            </Section>

            <Section title={policy.purchaseTitle}>
              <p>{policy.purchaseBody}</p>
            </Section>

            <Section title={policy.thirdTitle}>
              <p>{policy.thirdBody}</p>
            </Section>

            <Section title={policy.childrenTitle}>
              <p>{policy.childrenBody}</p>
            </Section>

            <Section title={policy.websiteTitle}>
              <p>
                {websiteBefore}
                <Link href={localePath("/privacy", lang)} className={linkClass}>
                  {policy.websiteLink}
                </Link>
                {websiteAfter}
              </p>
            </Section>

            <Section title={policy.changeTitle}>
              <p>{policy.changeBody}</p>
            </Section>

            <Section title={policy.contactTitle}>
              <p>
                {contactBefore}
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
                {contactAfter}
              </p>
            </Section>
          </article>
        </Container>
      </main>
      <Footer lang={lang} dict={dict} />
    </>
  );
}
