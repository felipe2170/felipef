import { words, type LocalText } from "./locale";
export type { Locale } from "./locale";

/**
 * Record types and group labels. The browser uses this file, so keep the
 * study content and the source records out of it.
 */
export const recordGroups = [
  "under-review",
  "accepted",
  "presented",
  "in-preparation",
  "studies",
] as const;
export type RecordGroup = (typeof recordGroups)[number];

/** Group of an output, from its English stage or format in lib/site.ts. */
export const outputGroup = (stage: string): RecordGroup =>
  stage === "Under review"
    ? "under-review"
    : stage === "In preparation" || stage === "Under author revision"
      ? "in-preparation"
      : stage.startsWith("Accepted")
        ? "accepted"
        : "presented";

export const groupTitles: Record<RecordGroup, LocalText> = {
  "under-review": words("Manuscripts under review", "Manuscritos em avaliação"),
  accepted: words(
    "Accepted for presentation in 2027",
    "Aceitos para apresentação em 2027",
  ),
  presented: words("Abstracts and posters", "Resumos e pôsteres"),
  "in-preparation": words(
    "Manuscripts in revision or preparation",
    "Manuscritos em revisão ou preparação",
  ),
  studies: words("Other registered reviews", "Outras revisões registradas"),
};

export type ResearchRecord = {
  id: string;
  studyId: string;
  kind: "studies" | "manuscripts" | "accepted" | "presented";
  group: RecordGroup;
  title: string;
  authors?: string;
  year?: number;
  stage: string;
  detail: string;
  url?: string;
  registration?: string;
  /** English study page, when one exists. */
  path?: string;
  tags: string;
};
