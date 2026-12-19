import { legalDocuments, legalLabels, legalRoutes, type LegalDocument } from "@/config/bullBounceLegal";
import type { Language } from "@/config/languages";
import { assetPath } from "@/config/site";

export function BullBounceLegalLinks({ language, current }: { language: Language; current?: LegalDocument }) {
  return (
    <nav className="bull-bounce-legal-links" aria-label={language === "tr" ? "Bull Bounce yasal bilgiler ve destek" : "Bull Bounce legal information and support"}>
      {legalDocuments.map((document) => (
        <a key={document} href={assetPath(legalRoutes[document][language])} aria-current={current === document ? "page" : undefined}>
          {legalLabels[language][document]}
        </a>
      ))}
    </nav>
  );
}
