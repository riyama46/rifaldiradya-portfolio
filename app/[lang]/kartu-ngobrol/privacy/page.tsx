import type { Metadata } from "next";
import { AppPrivacy } from "@/components/site/AppPrivacy";
import { getDictionary } from "@/i18n";
import { resolveLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

const PATH = "/kartu-ngobrol/privacy";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/kartu-ngobrol/privacy">): Promise<Metadata> {
  const lang = await resolveLocale(params);
  const dict = getDictionary(lang);
  return buildMetadata({ lang, path: PATH, page: dict.seo.kartuNgobrolPrivacy, dict });
}

// S-06 (App Flow, CHANGE v2.4.0): static privacy policy of the Kartu Ngobrol mobile app.
export default async function KartuNgobrolPrivacyPage({
  params,
}: PageProps<"/[lang]/kartu-ngobrol/privacy">) {
  const lang = await resolveLocale(params);
  const dict = getDictionary(lang);
  return (
    <AppPrivacy
      lang={lang}
      dict={dict}
      path={PATH}
      policy={dict.kartuNgobrolPrivacy}
      email={siteConfig.anyamStudioEmail}
    />
  );
}
