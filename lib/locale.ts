export type Locale = "en" | "pt-BR";
export type LocalText = { en: string; "pt-BR": string };
export const words = (en: string, pt: string): LocalText => ({
  en,
  "pt-BR": pt,
});
export const localizedPath = (path: string, locale: Locale) =>
  locale === "pt-BR" ? `/pt-br${path === "/" ? "" : path}` : path;
export const stageText = (stage: string, locale: Locale) =>
  locale === "en"
    ? stage
    : ({
        "Under review": "Em avaliação",
        "In preparation": "Em preparação",
        "Under author revision": "Em revisão pelos autores",
        "Accepted for presentation": "Aceito para apresentação",
        "Accepted poster presentation": "Aceito como pôster",
        "Poster · Published abstract": "Pôster · Resumo publicado",
        "Digital poster": "Pôster digital",
        "Review presentation": "Apresentação de revisão",
        "Case presentation": "Apresentação de caso",
        Registered: "Registrada",
      }[stage] ?? stage);
/** Dates in the page language. Accepts an ISO date. */
export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "pt-BR" ? "pt-BR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
