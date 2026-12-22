import type { MetadataRoute } from "next";
import { legalDocuments, legalRoutes } from "@/config/bullBounceLegal";
import { juiceRoutes } from "@/config/juiceJamLegal";
import { languageUrls } from "@/config/languages";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = [languageUrls.en, languageUrls.tr].map((url) => ({
    url,
    alternates: { languages: languageUrls },
  }));

  return [...home, ...[...legalDocuments.map((doc) => legalRoutes[doc]), ...Object.values(juiceRoutes)].flatMap((routes) => {
    const en = `${site.url}${routes.en}`;
    const tr = `${site.url}${routes.tr}`;
    return [en, tr].map((url) => ({ url, alternates: { languages: { en, tr, "x-default": en } } }));
  })];
}
