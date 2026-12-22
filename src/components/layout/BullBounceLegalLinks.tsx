import { legalDocuments, legalLabels, legalRoutes, type LegalDocument } from "@/config/bullBounceLegal";
import { juiceDocuments, juiceRoutes } from "@/config/juiceJamLegal";
import type { Language } from "@/config/languages";
import { assetPath } from "@/config/site";

export function BullBounceLegalLinks({ language, current, juice }: { language: Language; current?: LegalDocument; juice?: boolean }) {
  const label = juice
    ? (language === "tr" ? "Juice Jam 3D yasal bilgiler" : "Juice Jam 3D legal information")
    : (language === "tr" ? "Bull Bounce yasal bilgiler ve destek" : "Bull Bounce legal information and support");
  const routes = juice ? { ...legalRoutes, ...juiceRoutes } : legalRoutes;
  return (
    <nav className="bull-bounce-legal-links" aria-label={label}>
      {(juice ? juiceDocuments : legalDocuments).map((document) => (
        <a key={document} href={assetPath(routes[document][language])} aria-current={current === document ? "page" : undefined}>
          {legalLabels[language][document]}
        </a>
      ))}
    </nav>
  );
}
