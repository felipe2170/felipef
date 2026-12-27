import {
  experiences,
  researchExperience,
  teachingService,
  type Experience,
  skillGroups,
} from "./site";
import type { Locale } from "./research";
const translations = [
  {
    title: "Graduação em Medicina (M.D.)",
    institution: "Universidade Federal de Minas Gerais (UFMG)",
    place: "Belo Horizonte, Brasil",
    period: "Dez. 2026",
    description:
      "Graduação em Medicina, com interesse principal em anestesiologia, medicina perioperatória e terapia intensiva.",
    details: [
      "GPA: 3,73/4,0 (avaliação WES por disciplina até o 10º período).",
      "USMLE Step 1: aprovado (setembro de 2026).",
    ],
  },
  {
    title: "Estágio clínico internacional",
    institution: "CHU Lille — Hospital Universitário de Lille",
    place: "Lille, França",
    period: "2026",
    description:
      "Estágio clínico de 10 semanas concluído em anestesia para queimados e anestesia cardiotorácica em um centro acadêmico de referência.",
  },
  {
    title: "Editor assistente e consultor em saúde",
    institution: "Afya",
    place: "Brasil",
    period: "Jan. 2026 — atual",
    description:
      "Desenvolvimento de IA clínica e de conteúdo baseado em evidências para médicos e estudantes de medicina em uma das maiores plataformas digitais de educação médica da América Latina.",
    details: [
      "Participação no desenvolvimento técnico de uma ferramenta de IA clínica usada como fonte de evidências para decisões à beira do leito. A ferramenta atende cerca de 400 mil médicos cadastrados e 150 mil ativos por mês na América Latina.",
      "Controle de qualidade de um modelo fundacional de linguagem.",
      "Produção de conteúdo educacional baseado em evidências.",
    ],
  },
  {
    title: "Assistente de pesquisa",
    institution: "Instituto Alfa de Gastroenterologia, UFMG",
    place: "Belo Horizonte, Brasil",
    period: "2024",
    description:
      "Coorte prospectiva de microbioma em receptores de transplante hepático.",
    details: [
      "Coordenação de recrutamento e consentimento informado.",
      "Processamento, catalogação e armazenamento de amostras biológicas segundo protocolos padronizados de biobanco.",
    ],
  },
  {
    title: "Assistente de pesquisa",
    institution: "Laboratório de Hipertensão, UFMG",
    place: "Belo Horizonte, Brasil",
    period: "2022",
    description:
      "Pesquisa cardiovascular pré-clínica sobre regulação da pressão arterial em camundongos com deleção de MRGPRD.",
    details: [
      "Pletismografia de cauda e análise de dados de fisiologia cardiovascular.",
      "Ensaios espectrofotométricos, preparo de amostras e experimentos de reatividade vascular, incluindo respostas à alamandina e rigidez arterial.",
    ],
  },
  {
    title: "Monitor de Anatomia Sistêmica",
    institution: "UFMG",
    place: "Belo Horizonte, Brasil",
    period: "2022",
    description:
      "Planejamento de revisões semanais e supervisão de dissecação cadavérica para uma turma de 16 estudantes de medicina.",
  },
  {
    title: "Estudante de medicina voluntário",
    institution: "Caminhos do Trabalho",
    place: "Brasil",
    period: "2025 — 2026",
    description:
      "Participação em avaliações supervisionadas de saúde ocupacional e educação em saúde preventiva para trabalhadores em situação de vulnerabilidade.",
  },
  {
    title: "Estudante de medicina voluntário",
    institution: "Cruz Vermelha Brasileira",
    place: "Brasil",
    period: "2025 — 2026",
    description:
      "Educação comunitária em saúde, ações humanitárias e apoio a iniciativas de resposta a desastres.",
  },
];
export function history(locale: Locale): Experience[] {
  const all = [...experiences, ...researchExperience, ...teachingService];
  return locale === "en"
    ? all
    : all.map((e, i) => ({
        ...e,
        ...translations[i],
        details: translations[i].details,
      }));
}

const skillsPt: Record<string, string> = {
  Research: "Pesquisa",
  "Data and programming": "Dados e programação",
  Languages: "Idiomas",
  "Systematic reviews and protocol development":
    "Revisões sistemáticas e desenvolvimento de protocolos",
  "Pairwise and network meta-analysis": "Metanálise pareada e em rede",
  "Trial sequential analysis": "Análise sequencial de ensaios (TSA)",
  "Screening and data extraction": "Seleção e extração de dados",
  "Risk-of-bias assessment and GRADE": "Avaliação de risco de viés e GRADE",
  Biostatistics: "Bioestatística",
  "Patient recruitment and informed consent":
    "Recrutamento e consentimento informado",
  Biobanking: "Biobanco",
  "MIMIC-IV and eICU-CRD critical care databases":
    "Bases de terapia intensiva MIMIC-IV e eICU-CRD",
  "Portuguese — native": "Português — nativo",
  "English — C2 (TOEFL 110)": "Inglês — C2 (TOEFL 110)",
  "French — B1": "Francês — B1",
  "Spanish — B1": "Espanhol — B1",
};
export function skills(locale: Locale) {
  return skillGroups.map((g) => ({
    label: locale === "en" ? g.label : skillsPt[g.label],
    items: g.items.map((i) => (locale === "en" ? i : (skillsPt[i] ?? i))),
  }));
}
