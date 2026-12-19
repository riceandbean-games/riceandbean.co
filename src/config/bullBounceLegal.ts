export const legalRoutes = {
  privacy: { en: "/privacy/bull-bounce/", tr: "/tr/gizlilik/bull-bounce/" },
  terms: { en: "/terms/bull-bounce/", tr: "/tr/kosullar/bull-bounce/" },
  support: { en: "/support/bull-bounce/", tr: "/tr/destek/bull-bounce/" },
  licenses: { en: "/licenses/bull-bounce/", tr: "/tr/lisanslar/bull-bounce/" },
} as const;

export type LegalDocument = keyof typeof legalRoutes;
export const legalDocuments = Object.keys(legalRoutes) as LegalDocument[];

export const legalLabels = {
  en: { privacy: "Privacy policy", terms: "Terms of service", support: "Support", licenses: "Licenses" },
  tr: { privacy: "Gizlilik politikası", terms: "Kullanım koşulları", support: "Destek", licenses: "Lisanslar" },
} as const;

export const supportEmail = "vunagames@gmail.com";
export const legalOperator = "Ulaş Gündüz";
export const legalDate = { en: "19 December 2026", tr: "19 Aralık 2026" };

export type LegalCopy = Record<LegalDocument, {
  summary: string;
  sections: { heading: string; paragraphs: string[]; links?: { label: string; href: string }[] }[];
}>;
