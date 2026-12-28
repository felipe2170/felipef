import {
  acceptedAbstracts,
  presentations,
  registeredReviews,
  researchOutputs,
  type Presentation,
} from "./site";
import { getStudyPage, studyPath } from "./studies";
import { words, stageText, type Locale, type LocalText } from "./locale";
import {
  outputGroup,
  recordGroups,
  type ResearchRecord,
} from "./research-records";
export { localizedPath, stageText, type Locale } from "./locale";

export type SelectedCase = {
  /** Stable anchor on the research page. Older links use some of these. */
  id: string;
  slug: string;
  topic: LocalText;
  title: LocalText;
  question: LocalText;
};

export const cases: SelectedCase[] = [
  {
    id: "inhaled-sedation",
    slug: "inhaled-vs-intravenous-sedation-icu",
    topic: words("Critical care", "Terapia intensiva"),
    title: words(
      "Inhaled vs intravenous sedation in the ICU",
      "Sedação inalatória ou intravenosa na UTI",
    ),
    question: words(
      "In ventilated adults, does inhaled sedation change mortality compared with intravenous sedation?",
      "Em adultos sob ventilação mecânica, a sedação inalatória altera a mortalidade em comparação com a sedação intravenosa?",
    ),
  },
  {
    id: "autoregulation",
    slug: "cerebral-autoregulation-monitoring-cardiac-surgery",
    topic: words("Cardiac anesthesia", "Anestesia cardíaca"),
    title: words(
      "Cerebral autoregulation and delirium",
      "Autorregulação cerebral e delirium",
    ),
    question: words(
      "How is cerebral autoregulation related to delirium after cardiac surgery, and does blood pressure guided by it help?",
      "Qual é a relação entre autorregulação cerebral e delirium após cirurgia cardíaca, e guiar a pressão arterial por ela ajuda?",
    ),
  },
  {
    id: "ugib-intubation",
    slug: "prophylactic-intubation-upper-gi-bleeding",
    topic: words("Airway management", "Vias aéreas"),
    title: words(
      "Intubation before endoscopy in acute bleeding",
      "Intubação antes da endoscopia na hemorragia aguda",
    ),
    question: words(
      "What is the evidence for prophylactic intubation before endoscopy in acute upper gastrointestinal bleeding?",
      "Quais são as evidências sobre intubação profilática antes da endoscopia na hemorragia digestiva alta aguda?",
    ),
  },
  {
    id: "htk-cardioplegia",
    slug: "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
    topic: words("Perioperative medicine", "Medicina perioperatória"),
    title: words(
      "Myocardial protection in valve surgery",
      "Proteção miocárdica em cirurgia valvar",
    ),
    question: words(
      "How does HTK (Custodiol) compare with blood cardioplegia in adults who have valve surgery?",
      "Como a cardioplegia HTK (Custodiol) se compara à cardioplegia sanguínea em adultos submetidos à cirurgia valvar?",
    ),
  },
];

export const prosperoUrl = (registration?: string) =>
  registration?.startsWith("PROSPERO ")
    ? `https://www.crd.york.ac.uk/PROSPERO/view/${registration.replace("PROSPERO ", "")}`
    : undefined;

const methodsPt = (methods?: string) =>
  !methods
    ? undefined
    : methods.includes("network")
      ? "Revisão sistemática e metanálise em rede"
      : methods.includes("randomized")
        ? "Revisão sistemática e metanálise de ensaios randomizados"
        : methods.includes("meta-analysis")
          ? "Revisão sistemática e metanálise"
          : methods === "Correspondence"
            ? "Correspondência"
            : methods === "Systematic review"
              ? "Revisão sistemática"
              : "Software de pesquisa";

const whenText = (when: string, locale: Locale) =>
  locale === "en"
    ? when
    : when.replace(/(\w+) (\d+–\d+), (\d{4})$/, (_, month, days, year) => {
        const months: Record<string, string> = { March: "março", May: "maio" };
        return `${days} de ${months[month] ?? month} de ${year}`;
      });

/** Venue line for a conference output, in the page language. */
export const venueText = (o: Presentation, locale: Locale) =>
  o.when ? `${o.venue}, ${whenText(o.when, locale)}` : `${o.venue}, ${o.year}`;

/** Search tags in both languages come from the selected cases and study pages. */
const tagsFor = (studyId: string) => {
  const slug = studyPath(studyId)?.replace("/research/", "");
  const page = slug ? getStudyPage(slug) : undefined;
  const selected = cases.find((c) => c.slug === slug);
  return [
    page?.topic,
    page?.title,
    ...(page?.about ?? []),
    selected?.title["pt-BR"],
    selected?.topic["pt-BR"],
  ]
    .filter(Boolean)
    .join(" ");
};

export function getResearchRecords(locale: Locale): ResearchRecord[] {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const records: ResearchRecord[] = [
    ...researchOutputs
      .filter((o) => o.status === "published")
      .map((o) => ({
        id: o.id,
        studyId: o.studyId,
        kind: "manuscripts" as const,
        group: outputGroup(o.stage),
        title: o.title,
        authors: o.authors,
        year: o.year,
        stage: stageText(o.stage, locale),
        detail: [t(o.methods ?? "", methodsPt(o.methods) ?? ""), o.journal]
          .filter(Boolean)
          .join(" · "),
        registration: o.registration,
        url: prosperoUrl(o.registration),
        path: studyPath(o.studyId),
        tags: tagsFor(o.studyId),
      })),
    ...acceptedAbstracts
      .filter((o) => o.status === "published")
      .map((o) => ({
        id: o.id,
        studyId: o.studyId,
        kind: "accepted" as const,
        group: "accepted" as const,
        title: o.title,
        authors: o.authors,
        year: o.year,
        stage: stageText(o.format, locale),
        detail: venueText(o, locale),
        path: studyPath(o.studyId),
        tags: "conference congresso " + tagsFor(o.studyId),
      })),
    ...presentations
      .filter((o) => o.status === "published")
      .map((o) => ({
        id: o.id,
        studyId: o.studyId,
        kind: "presented" as const,
        group: "presented" as const,
        title: o.title,
        authors: o.authors,
        year: o.year,
        stage: stageText(o.format, locale),
        detail: [o.citation, venueText(o, locale)].filter(Boolean).join(" · "),
        registration: o.doi && `doi:${o.doi}`,
        url: o.doi && `https://doi.org/${o.doi}`,
        path: studyPath(o.studyId),
        tags: "conference congresso " + tagsFor(o.studyId),
      })),
    ...registeredReviews.map((r) => ({
      id: r.id,
      studyId: r.id,
      kind: "studies" as const,
      group: "studies" as const,
      title: r.title,
      stage: stageText("Registered", locale),
      detail: t("Systematic review", "Revisão sistemática"),
      registration: r.registration,
      url: prosperoUrl(r.registration),
      tags: "PROSPERO protocol protocolo",
    })),
  ];
  return records.sort(
    (a, b) => recordGroups.indexOf(a.group) - recordGroups.indexOf(b.group),
  );
}

/** Stage and venue of every visible output on a selected question. */
export function caseOutputs(slug: string, locale: Locale) {
  const ids = getStudyPage(slug)?.studyIds ?? [];
  return [
    ...[...acceptedAbstracts, ...presentations]
      .filter((o) => o.status === "published" && ids.includes(o.studyId))
      .map((o) => ({
        id: o.id,
        group: outputGroup(o.format),
        stage: stageText(o.format, locale),
        venue: o.citation
          ? `Circulation, ${o.venue.replace("American Heart Association", "AHA")} ${o.year}`
          : `${o.venue} ${o.year}`,
      })),
    ...researchOutputs
      .filter((o) => o.status === "published" && ids.includes(o.studyId))
      .map((o) => ({
        id: o.id,
        group: outputGroup(o.stage),
        stage:
          locale === "en"
            ? `${o.methods === "Correspondence" ? "Correspondence" : "Manuscript"} ${o.stage.toLowerCase()}`
            : `${o.methods === "Correspondence" ? "Correspondência" : "Manuscrito"} ${stageText(o.stage, locale).toLowerCase()}`,
        venue: o.journal,
      })),
  ];
}

/** Totals for the home page. They come from the records, never from copy. */
export const researchTotals = (() => {
  const outputs = researchOutputs.filter((o) => o.status === "published");
  const accepted = acceptedAbstracts.filter((o) => o.status === "published");
  const underReview = outputs.filter((o) => o.stage === "Under review");
  return {
    underReview: underReview.length,
    correspondence: underReview.filter((o) => o.methods === "Correspondence")
      .length,
    accepted: accepted.length,
    acceptedSccm: accepted.filter((o) => o.venue.startsWith("SCCM")).length,
    acceptedAts: accepted.filter((o) => o.venue.startsWith("ATS")).length,
    publishedAbstracts: presentations.filter(
      (o) => o.status === "published" && o.doi,
    ).length,
    // Records in Felipe's own PROSPERO account.
    registeredReviews: new Set(
      [...outputs.filter((o) => !o.registeredByCoauthor), ...registeredReviews]
        .map((o) => o.registration)
        .filter((r) => r?.startsWith("PROSPERO ")),
    ).size,
  };
})();
