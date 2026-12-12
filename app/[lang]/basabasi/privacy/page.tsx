import type { Metadata } from "next";
import { AppPrivacy } from "@/components/site/AppPrivacy";
import { getDictionary } from "@/i18n";
import { resolveLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

const PATH = "/basabasi/privacy";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/basabasi/privacy">): Promise<Metadata> {
  const lang = await resolveLocale(params);
  const dict = getDictionary(lang);
  return buildMetadata({ lang, path: PATH, page: dict.seo.basabasiPrivacy, dict });
}

// S-05 (App Flow, CHANGE v2.3.0): static privacy policy of the Basabasi: The Game mobile app.
export default async function BasabasiPrivacyPage({
  params,
}: PageProps<"/[lang]/basabasi/privacy">) {
  const lang = await resolveLocale(params);
  const dict = getDictionary(lang);
  return (
    <AppPrivacy
      lang={lang}
      dict={dict}
      path={PATH}
      policy={dict.basabasiPrivacy}
      email={siteConfig.anyamStudioEmail}
    />
  );
}
