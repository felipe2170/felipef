import { pageMetadata } from "./seo";
import { localizedPath, words, type Locale } from "./locale";

/** Every page needs its own title and description. Do not reuse them. */
const pages = {
  home: {
    path: "/",
    title: words(
      "Felipe de Carvalho Figueiredo, MD | Anesthesiology Research",
      "Felipe de Carvalho Figueiredo | Medicina e pesquisa em anestesiologia",
    ),
    description: words(
      "Felipe C. Figueiredo, MD (UFMG): systematic reviews and meta-analyses in anesthesiology and critical care, clinical AI at Afya. Work accepted for ATS and SCCM 2027.",
      "Felipe C. Figueiredo, graduado em Medicina pela UFMG: metanálises em anestesiologia e terapia intensiva e desenvolvimento de IA clínica na Afya.",
    ),
  },
  about: {
    path: "/about",
    title: words(
      "About Felipe C. Figueiredo, MD",
      "Sobre Felipe C. Figueiredo",
    ),
    description: words(
      "Felipe de Carvalho Figueiredo graduated in medicine from UFMG, trained in burn and cardiothoracic anesthesia at CHU Lille, and develops clinical AI at Afya.",
      "Felipe de Carvalho Figueiredo é graduado em Medicina pela UFMG, com estágio em anestesia no CHU Lille, e desenvolve IA clínica na Afya.",
    ),
  },
  research: {
    path: "/research",
    title: words(
      "Anesthesiology and Critical Care Research",
      "Pesquisa em anestesiologia e terapia intensiva",
    ),
    description: words(
      "Meta-analyses by Felipe C. Figueiredo, MD, on ICU sedation, septic shock, cardiac anesthesia, and airway management, with work accepted for ATS and SCCM 2027.",
      "Metanálises de Felipe C. Figueiredo sobre sedação em UTI, choque séptico, anestesia cardíaca e vias aéreas, com trabalhos aceitos no ATS e no SCCM 2027.",
    ),
  },
  projects: {
    path: "/projects",
    title: words(
      "Software: Clinia and Clinical AI",
      "Software: Clinia e IA clínica",
    ),
    description: words(
      "Software by Felipe C. Figueiredo, MD: Clinia, an open-source workspace for clinical notes and case logs in medical internship rotations.",
      "Software de Felipe C. Figueiredo: Clinia, um espaço de código aberto para anotações clínicas e registros de casos no internato médico.",
    ),
  },
  cv: {
    path: "/cv",
    title: words("Curriculum Vitae", "Currículo"),
    description: words(
      "CV of Felipe C. Figueiredo, MD: UFMG medical degree (2026), USMLE Step 1, clinical AI at Afya, manuscripts, and abstracts at ATS, SCCM, AHA, and CNS. PDF and DOCX.",
      "Currículo de Felipe C. Figueiredo: graduação em Medicina na UFMG (2026), USMLE Step 1, IA clínica na Afya, manuscritos e trabalhos de congresso.",
    ),
  },
  collaborate: {
    path: "/collaborate",
    title: words(
      "Research Collaboration in Anesthesiology and Critical Care",
      "Colaboração em pesquisa: anestesiologia e terapia intensiva",
    ),
    description: words(
      "Work with Felipe C. Figueiredo, MD, on systematic reviews and meta-analyses in anesthesiology and critical care: topics, methods, and how to propose a project.",
      "Trabalhe com Felipe C. Figueiredo em revisões sistemáticas e metanálises em anestesiologia e terapia intensiva: temas, métodos e como propor um projeto.",
    ),
  },
  contact: {
    path: "/contact",
    title: words("Contact", "Contato"),
    description: words(
      "Contact Felipe C. Figueiredo, MD, about anesthesiology and critical care research, evidence synthesis, clinical AI, or medical education.",
      "Entre em contato com Felipe C. Figueiredo sobre pesquisa em anestesiologia, síntese de evidências, IA clínica ou educação médica.",
    ),
  },
};
export type PageKey = keyof typeof pages;
export function essentialMetadata(page: PageKey, locale: Locale = "en") {
  const info = pages[page];
  return pageMetadata({
    title: info.title[locale],
    absoluteTitle: page === "home",
    description: info.description[locale],
    path: localizedPath(info.path, locale).replace(/\/$/, ""),
    locale,
  });
}
