import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/brand/LanguageSwitcher";
import { legalDocuments, legalLabels, legalRoutes, type LegalDocument } from "@/config/bullBounceLegal";
import { languages, type Language } from "@/config/languages";
import { assetPath, site } from "@/config/site";
import { englishLegal } from "@/data/bullBounceLegalEnglish";
import { turkishLegal } from "@/data/bullBounceLegalTurkish";
import { BullBounceLegalLinks } from "./BullBounceLegalLinks";
import { Footer } from "./Footer";

const copy = { en: englishLegal, tr: turkishLegal };

function documentSlug(document: LegalDocument, language: Language) {
  return legalRoutes[document][language].split("/").at(-3);
}

export function legalStaticParams(language: Language) {
  return legalDocuments.map((document) => ({ document: documentSlug(document, language) }));
}

export function resolveLegalDocument(slug: string, language: Language) {
  const document = legalDocuments.find((item) => documentSlug(item, language) === slug);
  if (!document) notFound();
  return document;
}

export function legalMetadata(document: LegalDocument, language: Language): Metadata {
  const route = legalRoutes[document];
  const en = `${site.url}${route.en}`;
  const tr = `${site.url}${route.tr}`;
  return {
    title: `Bull Bounce · ${legalLabels[language][document]} | ${site.name}`,
    description: copy[language][document].summary,
    alternates: { canonical: language === "tr" ? tr : en, languages: { en, tr, "x-default": en } },
  };
}

export function BullBounceLegalPage({ document, language }: { document: LegalDocument; language: Language }) {
  const data = copy[language][document];
  return (
    <>
      <header className="legal-header">
        <a href={assetPath(`${languages[language].path}#game-bull-bounce`)}>{site.name}</a>
        <LanguageSwitcher language={language} paths={legalRoutes[document]} />
      </header>
      <main className="legal-main">
        <article className="legal-document">
          <p className="legal-game-name">Bull Bounce</p>
          <h1>{legalLabels[language][document]}</h1>
          <p className="legal-intro">{data.summary}</p>
          {data.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.links && (
                <ul>
                  {section.links.map(({ label, href }) => <li key={href}><a href={assetPath(href)}>{label}</a></li>)}
                </ul>
              )}
            </section>
          ))}
          <BullBounceLegalLinks language={language} current={document} />
        </article>
      </main>
      <Footer mode="flow" language={language} />
    </>
  );
}
