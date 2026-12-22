import { juiceJamCopy } from "@/data/juiceJamLegal";
import { juiceRoutes, type JuiceDocument } from "@/config/juiceJamLegal";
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

type PageProps = { document: LegalDocument; juice?: false } | { document: JuiceDocument; juice: true };

function details(props: PageProps, language: Language) {
  return props.juice
    ? { title: "Juice Jam 3D", route: juiceRoutes[props.document], data: juiceJamCopy[language][props.document] }
    : { title: "Bull Bounce", route: legalRoutes[props.document], data: copy[language][props.document] };
}

export function legalMetadata(document: LegalDocument, language: Language) {
  return gameMetadata({ document }, language);
}

export function gameMetadata(props: PageProps, language: Language): Metadata {
  const { title, route, data } = details(props, language);
  const en = `${site.url}${route.en}`;
  const tr = `${site.url}${route.tr}`;
  return {
    title: `${title} · ${legalLabels[language][props.document]} | ${site.name}`,
    description: data.summary,
    alternates: { canonical: language === "tr" ? tr : en, languages: { en, tr, "x-default": en } },
  };
}

export function BullBounceLegalPage(props: PageProps & { language: Language }) {
  const { document, language } = props;
  const { title, route, data } = details(props, language);
  return (
    <>
      <header className="legal-header">
        <a href={assetPath(`${languages[language].path}${props.juice ? "#game-juice-jam-3d" : "#game-bull-bounce"}`)}>{site.name}</a>
        <LanguageSwitcher language={language} paths={route} />
      </header>
      <main className="legal-main">
        <article className="legal-document">
          <p className="legal-game-name">{title}</p>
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
          <BullBounceLegalLinks language={language} current={document} juice={props.juice} />
        </article>
      </main>
      <Footer mode="flow" language={language} />
    </>
  );
}
