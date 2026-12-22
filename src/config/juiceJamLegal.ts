export const juiceRoutes = {
  privacy: { en: "/privacy/juice-jam-3d/", tr: "/tr/gizlilik/juice-jam-3d/" },
  terms: { en: "/terms/juice-jam-3d/", tr: "/tr/kosullar/juice-jam-3d/" },
} as const;

export const juiceDocuments = ["privacy", "terms"] as const;
export type JuiceDocument = typeof juiceDocuments[number];
