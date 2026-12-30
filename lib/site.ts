export type ContentStatus = "draft" | "published";
export type ProjectStage = "concept" | "prototype" | "active";

export interface SiteProfile {
  name: string;
  shortName: string;
  credential: string;
  /** Other forms of the name used in publications, records, and searches. */
  nameVariants: string[];
  publicationName: string;
  url: string;
  locale: "en";
  alternateLocale: "pt-BR";
  location: string;
  description: string;
  degree: {
    name: string;
    conferred: string;
  };
  affiliation: {
    name: string;
    shortName: string;
    type: "CollegeOrUniversity";
  };
  currentRole: {
    title: string;
    organization: string;
  };
  /** Profiles that belong to Felipe. All of them go into the structured data. */
  links: {
    orcid: string;
    scholar: string;
    linkedin: string;
    github: string;
  };
  cvDate: string;
  updatedAt: string;
}

export interface Experience {
  title: string;
  institution: string;
  place: string;
  period: string;
  description: string;
  details?: string[];
  status: ContentStatus;
}

export interface ResearchInterest {
  name: string;
  description: string;
  status: ContentStatus;
}

export interface ResearchOutput {
  id: string;
  studyId: string;
  title: string;
  authors?: string;
  year: number;
  stage: "Under review" | "Under author revision" | "In preparation";
  journal?: string;
  methods?: string;
  registration?: string;
  /** The PROSPERO record belongs to a co-author and not to Felipe. */
  registeredByCoauthor?: true;
  status: ContentStatus;
}

/** Review registered by Felipe in PROSPERO, with no manuscript listed on the site. */
export interface RegisteredReview {
  id: string;
  title: string;
  registration: string;
}

export interface Presentation {
  id: string;
  studyId: string;
  title: string;
  authors?: string;
  year: number;
  venue: string;
  format:
    | "Accepted for presentation"
    | "Accepted poster presentation"
    | "Poster · Published abstract"
    | "Digital poster"
    | "Review presentation"
    | "Case presentation";
  /** Place and dates, from the CV or from the website of the congress. */
  when?: string;
  /** Published abstract, as cited in the source CV. */
  citation?: string;
  doi?: string;
  /** Poster or slides in public/posters, added only after the presentation. */
  poster?: string;
  status: ContentStatus;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  stage: ProjectStage;
  summary: string;
  problem: string;
  direction: string;
  role: string;
  limitation: string;
  highlight?: string;
  registration?: string;
  url?: string;
  status: ContentStatus;
}

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  updated?: string;
  language: "en" | "pt-BR";
  status: ContentStatus;
  image?: string;
  study?: string;
}

export const siteProfile: SiteProfile = {
  name: "Felipe de Carvalho Figueiredo",
  shortName: "Felipe C. Figueiredo",
  credential: "MD",
  nameVariants: [
    "Felipe C. Figueiredo",
    "Felipe Carvalho Figueiredo",
    "Felipe Figueiredo",
    "Felipe Figueiredo, MD",
    "Dr. Felipe Figueiredo",
    "Felipe Carvalho",
    "Carvalho Figueiredo, Felipe",
    "Figueiredo, Felipe de Carvalho",
    "Figueiredo FC",
  ],
  publicationName: "Figueiredo FC",
  url: "https://www.felipef.com",
  locale: "en",
  alternateLocale: "pt-BR",
  location: "Belo Horizonte, Brazil",
  description:
    "Felipe de Carvalho Figueiredo, MD (UFMG), conducts systematic reviews and meta-analyses in anesthesiology, perioperative medicine, and critical care, and develops clinical AI at Afya.",
  degree: {
    name: "Doctor of Medicine (M.D.)",
    conferred: "December 2026",
  },
  affiliation: {
    name: "Universidade Federal de Minas Gerais",
    shortName: "UFMG",
    type: "CollegeOrUniversity",
  },
  currentRole: {
    title: "Assistant Editor and Healthcare Consultant",
    organization: "Afya",
  },
  links: {
    orcid: "https://orcid.org/0009-0006-4211-0904",
    scholar: "https://scholar.google.com/citations?user=42LgdV0AAAAJ",
    linkedin: "https://www.linkedin.com/in/felipedcfigueiredo",
    github: "https://github.com/felipe2170",
  },
  cvDate: "2026-12-28",
  updatedAt: "2026-12-30",
};

export const experiences: Experience[] = [
  {
    title: "Doctor of Medicine (M.D.)",
    institution: "Universidade Federal de Minas Gerais (UFMG)",
    place: "Belo Horizonte, Brazil",
    period: "Dec 2026",
    description:
      "Medical degree, with a principal interest in anesthesiology, perioperative medicine, and critical care.",
    details: [
      "GPA: 3.73/4.0 (WES course-by-course evaluation through the 10th semester).",
      "USMLE Step 1: Pass (September 2026).",
    ],
    status: "published",
  },
  {
    title: "International clinical clerkship",
    institution: "CHU Lille — Lille University Hospital",
    place: "Lille, France",
    period: "2026",
    description:
      "Completed a 10-week clerkship in Burn Anesthesia and Cardiothoracic Anesthesia at a tertiary academic referral center.",
    status: "published",
  },
  {
    title: siteProfile.currentRole.title,
    institution: siteProfile.currentRole.organization,
    place: "Brazil",
    period: "Jan 2026 — present",
    description:
      "Develops clinical AI and evidence-based content for physicians and medical students at one of Latin America’s largest digital medical education platforms.",
    details: [
      "Contributes to the technical development of a clinical-AI tool used as an evidence source for bedside decision-making. The tool serves an estimated 400,000 registered and 150,000 monthly active physicians across Latin America.",
      "Conducts quality control of a large language foundation model.",
      "Writes evidence-based educational content.",
    ],
    status: "published",
  },
];

export const researchExperience: Experience[] = [
  {
    title: "Research Assistant",
    institution: "Instituto Alfa de Gastroenterologia, UFMG",
    place: "Belo Horizonte, Brazil",
    period: "2024",
    description:
      "Supported a prospective microbiome cohort involving liver transplant recipients.",
    details: [
      "Coordinated patient recruitment and informed consent.",
      "Processed, catalogued, and archived biospecimens under standardized biobanking protocols.",
    ],
    status: "published",
  },
  {
    title: "Research Assistant",
    institution: "Hypertension Laboratory, UFMG",
    place: "Belo Horizonte, Brazil",
    period: "2022",
    description:
      "Contributed to preclinical cardiovascular research on blood-pressure regulation using MRGPRD-knockout mouse models.",
    details: [
      "Measured blood pressure by tail-cuff plethysmography and analyzed cardiovascular physiology data.",
      "Carried out spectrophotometric assays, biospecimen preparation, and vascular-reactivity experiments on alamandine-mediated responses and arterial stiffness.",
    ],
    status: "published",
  },
];

export const researchInterests: ResearchInterest[] = [
  {
    name: "Pain & perioperative care",
    description:
      "Analgesia, recovery, myocardial protection, and clinically meaningful perioperative outcomes.",
    status: "published",
  },
  {
    name: "Airway management",
    description:
      "Evidence that can clarify choices in airway assessment and management.",
    status: "published",
  },
  {
    name: "Critical & neurocritical care",
    description:
      "Hemodynamic targets, sedation, and outcomes in the care of critically ill patients.",
    status: "published",
  },
  {
    name: "Burn care",
    description:
      "Anesthesia and critical-care questions concerning patients with complex burn injuries.",
    status: "published",
  },
];

// Source: Felipe_Figueiredo_CV_1.docx from Felipe, updated on December 28, 2026.
// The site and the downloadable CV list the same manuscripts and registrations.
// Visibility (status) and scholarly progress (stage/format) are separate concepts.
export const researchContribution =
  "Selected first-author reviews involved question and protocol development, literature searching and screening, project coordination, manuscript drafting, and submission. Statistical analyses were performed in R where applicable; all review stages involved at least two investigators.";

export const researchOutputs: ResearchOutput[] = [
  {
    id: "autoregulation-cardiac-manuscript",
    studyId: "autoregulation-cardiac-surgery",
    title:
      "Cerebral autoregulation-guided blood pressure management and delirium: trial overlap and prognostic evidence from a systematic review. Comment on Br J Anaesth 2026; 137: 1577-9",
    authors: "Figueiredo FC, et al",
    year: 2026,
    stage: "Under review",
    journal: "British Journal of Anaesthesia",
    methods: "Correspondence",
    registration: "PROSPERO CRD420261474280",
    status: "published",
  },
  {
    id: "remimazolam-manuscript",
    studyId: "remimazolam-soc",
    title:
      "Chinese-language trials in the evidence for remimazolam sedation during mechanical ventilation: a correspondence of a systematic review",
    authors: "Figueiredo FC, et al",
    year: 2026,
    stage: "Under review",
    journal: "British Journal of Anaesthesia",
    methods: "Correspondence",
    registration: "PROSPERO CRD420261437255",
    status: "published",
  },
  {
    id: "ugib-intubation-manuscript",
    studyId: "ugib-intubation",
    title:
      "Prophylactic Pre-Endoscopic Intubation in Acute Upper GI Bleeding: Systematic Review & Meta-Analysis",
    authors: "Figueiredo FC, et al",
    year: 2026,
    stage: "Under review",
    journal: "Journal of the Intensive Care Society",
    methods: "Systematic review and meta-analysis",
    registration: "PROSPERO CRD420261492790",
    status: "published",
  },
  {
    id: "htk-cardioplegia-manuscript",
    studyId: "htk-cardioplegia",
    title:
      "Histidine-Tryptophan-Ketoglutarate (HTK/Custodiol) Cardioplegia Versus Blood Cardioplegia for Myocardial Protection in Adult Valve Surgery: A Systematic Review and Meta-Analysis",
    authors:
      "Figueiredo FC, Machado A, Marques MEG, Saffi M, Pinheiro LF, Menezes CRB, Sousa L, Sampaio GM",
    year: 2026,
    stage: "Under review",
    journal: "Perfusion",
    methods: "Systematic review and meta-analysis",
    registration: "PROSPERO CRD420261416550",
    status: "published",
  },
  {
    id: "myectomy-mitral-manuscript",
    studyId: "myectomy-mitral",
    title:
      "Septal Myectomy Combined with Mitral Valve Repair vs. Replacement in Hypertrophic Cardiomyopathy: A Systematic Review and Meta-analysis",
    authors:
      "Menezes CRB, Saffi M, Vendrusculo C, Figueiredo FC, Viana DC, Machado A, Sampaio GM",
    year: 2026,
    stage: "Under review",
    methods: "Systematic review and meta-analysis",
    registration: "PROSPERO CRD420261416319",
    registeredByCoauthor: true,
    status: "published",
  },
  {
    id: "inhaled-sedation-manuscript",
    studyId: "inhaled-sedation-trials",
    title:
      "Inhaled Versus Intravenous Sedation in Mechanically Ventilated Adults in Intensive Care: A Systematic Review and Meta-Analysis of Randomized Trials",
    authors: "Figueiredo FC, et al",
    year: 2026,
    stage: "Under author revision",
    methods: "Systematic review and meta-analysis of randomized trials",
    registration: "PROSPERO CRD420261548149",
    status: "published",
  },
  {
    // Hidden: the December 2026 CV no longer lists this manuscript and gives no
    // new status. Publish it again only when its current stage is confirmed.
    id: "afya-medqol-manuscript",
    studyId: "afya-medqol",
    title:
      "afya-medqol: A Python Package for Computing the Afya MedQoL Physician Quality-of-Life Index",
    authors: "Souza M, Figueiredo FC",
    year: 2026,
    stage: "Under review",
    methods: "Research software",
    status: "draft",
  },
];

export const presentations: Presentation[] = [
  {
    id: "htk-aha-2026",
    studyId: "htk-cardioplegia",
    title:
      "Clinical and Surgical Outcomes of Histidine-Tryptophan-Ketoglutarate versus Blood Cardioplegia in Valvular Surgery: A Systematic Review and Meta-Analysis",
    authors: "Figueiredo FC, et al",
    year: 2026,
    venue: "American Heart Association Scientific Sessions",
    format: "Poster · Published abstract",
    citation: "Circulation. 2026;154(Suppl 1):A15579",
    doi: "10.1161/circ.154.suppl_1.15579",
    status: "published",
  },
  {
    id: "glioma-cns-2026",
    studyId: "glioma-mapk",
    title:
      "Durability, discontinuation, rebound progression, and rechallenge after MAPK-pathway inhibition in pediatric BRAF V600E-mutant low-grade glioma: a systematic review and meta-analysis",
    authors: "Figueiredo FC, et al",
    year: 2026,
    venue: "Congress of Neurological Surgeons Annual Meeting",
    format: "Digital poster",
    status: "published",
  },
  {
    id: "snakebite-2024",
    studyId: "snakebite",
    title: "Snakebite Emergencies: A Review",
    authors: "Figueiredo FC, et al",
    year: 2024,
    venue: "III National Congress of Trauma and Emergency Medicine",
    format: "Review presentation",
    status: "published",
  },
  {
    id: "myocardial-bridge-2023",
    studyId: "myocardial-bridge",
    title: "Myocardial Bridge in Athletes: A Case Study",
    authors: "Figueiredo FC, et al",
    year: 2023,
    venue:
      "35th Brazilian Congress and 29th Pan-American Congress of Sports Medicine",
    format: "Case presentation",
    status: "published",
  },
];

const sccm2027: Pick<Presentation, "id" | "studyId" | "title" | "authors">[] = [
  {
    id: "remimazolam-soc-sccm",
    studyId: "remimazolam-soc",
    title:
      "Remimazolam vs Standard of Care in Adult Intensive Care Units: A Systematic Review and Meta-Analysis.",
    authors: "Figueiredo FC, et al.",
  },
  {
    // The source CV gives no byline for this abstract. Keep it absent.
    id: "remimazolam-propofol-sccm",
    studyId: "remimazolam-propofol",
    title:
      "Remimazolam vs Propofol for Sedation in Mechanically Ventilated ICU Patients: A Meta-Analysis.",
  },
  {
    id: "vasopressor-sccm",
    studyId: "vasopressor-fluids",
    title:
      "Early Vasopressor With Fluid Restriction Versus Standard Fluid Resuscitation in Septic Shock.",
    authors: "Figueiredo FC, et al.",
  },
  {
    id: "functional-flow-sccm",
    studyId: "functional-flow",
    title:
      "Functional-flow Monitoring For Delirium and Cognitive Outcomes After Adult Cardiac Surgery.",
    authors: "Figueiredo FC, et al.",
  },
  {
    id: "thermodilution-sccm",
    studyId: "thermodilution",
    title:
      "Transpulmonary Thermodilution in Septic Shock and ARDS: A Meta-Analysis of Randomized Trials.",
    authors: "Jorqueira ECB, et al.",
  },
  {
    id: "oxygen-sccm",
    studyId: "oxygen-titration",
    title:
      "Automated vs. Manual Oxygen Titration in Critically Ill Patients: A Meta-Analysis of RCTs and TSA.",
    authors:
      "Rangel da Silva Neto M, Jones PNR, Vergna RD, Souza de Moura Ribeiro M, Teles GA, Figueiredo FC",
  },
  {
    id: "bariatric-sccm",
    studyId: "bariatric-thromboprophylaxis",
    title:
      "LMWH versus DOACs for Thromboprophylaxis After Bariatric Surgery: A Meta-Analysis.",
    authors:
      "Pivetta HB, Costa JVG, Massoud RO, Mendes RG, Alles I, Fonseca LG, Forte DN, Pimenta GP, Figueiredo FC",
  },
];

export const acceptedAbstracts: Presentation[] = [
  {
    id: "inhaled-sedation-ats",
    studyId: "inhaled-sedation-mortality",
    title:
      "Inhaled Versus Intravenous Sedation Mortality in Mechanically Ventilated Adults Within Intensive Care Units: A Meta-Analysis With Trial Sequential Analysis.",
    authors: "Figueiredo FC, et al.",
    year: 2027,
    venue: "ATS International Conference",
    when: "New Orleans, LA, May 14–19, 2027",
    format: "Accepted poster presentation",
    status: "published",
  },
  ...sccm2027.map((item) => ({
    ...item,
    year: 2027,
    venue: "SCCM Critical Care Congress",
    when: "San Diego, CA, March 14–16, 2027",
    format: "Accepted for presentation" as const,
    status: "published" as const,
  })),
];

/** Exact titles from Felipe's PROSPERO account, December 28, 2026. */
export const registeredReviews: RegisteredReview[] = [
  {
    id: "tranexamic-acid",
    title:
      "Intravenous tranexamic acid in major noncardiac surgery: an updated systematic review and meta-analysis of randomized trials",
    registration: "PROSPERO CRD420261538194",
  },
  {
    id: "neuraxial-valve-surgery",
    title:
      "Neuraxial anesthesia/analgesia as an adjunct to general anesthesia in elective adult aortic and/or mitral valve surgery: a systematic review and meta-analysis of randomized trials",
    registration: "PROSPERO CRD420261291623",
  },
  {
    id: "bougie-stylet",
    title:
      "Protocol for systematic review and meta-analysis on bougie versus stylet as the primary adjunct during hyperangulated videolaryngoscopy in adult intubation",
    registration: "PROSPERO CRD420261325850",
  },
  {
    id: "cerebral-autoregulation",
    title: "Cerebral Autoregulation-Guided BP Targets in Neurocritical Care",
    registration: "PROSPERO CRD420261369530",
  },
  {
    id: "scramble-therapy",
    title:
      "Scramble Therapy For Refractory Cancer-Related Pain In Adults: A Meta Analysis And Systematic Review",
    registration: "PROSPERO CRD420251053040",
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    slug: "clinia",
    title: "Clinia",
    stage: "active",
    summary:
      "A workspace for organizing clinical notes and case logs during medical internship rotations.",
    problem:
      "Medical students often track cases, notes, and rotation-specific learning across fragmented tools, creating avoidable friction during already demanding clinical placements.",
    direction:
      "Clinia centralizes those workflows in a web application designed around the practical routines of Brazilian medical internship rotations.",
    highlight:
      "Adopted by about 200 medical students at several Brazilian medical schools. The count is of different students.",
    role: "My work spans the clinical workflow, product structure, and software implementation.",
    limitation:
      "Educational workflow software. It is not a clinical record system and is not intended to guide patient-care decisions.",
    registration: "Brazilian software registration BR512025003190-4",
    url: "https://github.com/felipe2170/Clinia",
    status: "published",
  },
  {
    slug: "bayesian-triage-assistant",
    title: "Bayesian Triage Assistant",
    stage: "concept",
    summary:
      "An educational exploration of probability, uncertainty, and triage reasoning.",
    problem:
      "Clinical urgency is often discussed as a category rather than as an evolving estimate shaped by new information, base rates, and uncertainty.",
    direction:
      "The project explores ways to make probabilistic reasoning visible and inspectable, with emphasis on teaching how evidence changes an assessment.",
    role: "Felipe leads the clinical framing and product concept.",
    limitation:
      "Unvalidated educational concept only. It does not provide medical advice, diagnose patients, or replace professional clinical judgment.",
    status: "draft",
  },
];

export const teachingService: Experience[] = [
  {
    title: "Student Tutor, Systemic Anatomy",
    institution: "UFMG",
    place: "Belo Horizonte, Brazil",
    period: "2022",
    description:
      "Designed weekly review sessions and supervised cadaveric dissection for a cohort of 16 medical students.",
    status: "published",
  },
  {
    title: "Volunteer Student Physician",
    institution: "Caminhos do Trabalho",
    place: "Brazil",
    period: "2025 — 2026",
    description:
      "Supported supervised occupational-health assessments and preventive-health education for underserved workers.",
    status: "published",
  },
  {
    title: "Volunteer Student Physician",
    institution: "Brazilian Red Cross",
    place: "Brazil",
    period: "2025 — 2026",
    description:
      "Supported community health education, humanitarian outreach, and disaster-relief initiatives.",
    status: "published",
  },
];

export const skillGroups = [
  {
    label: "Research",
    items: [
      "Systematic reviews and protocol development",
      "Pairwise and network meta-analysis",
      "Trial sequential analysis",
      "Screening and data extraction",
      "Risk-of-bias assessment and GRADE",
      "Biostatistics",
      "REDCap",
      "Patient recruitment and informed consent",
      "Biobanking",
    ],
  },
  {
    label: "Data and programming",
    items: [
      "R",
      "Python (pandas, scikit-learn)",
      "SQL",
      "Git",
      "MIMIC-IV and eICU-CRD critical care databases",
    ],
  },
  {
    label: "Languages",
    items: [
      "Portuguese — native",
      "English — C2 (TOEFL 110)",
      "French — B1",
      "Spanish — B1",
    ],
  },
] as const;

export const cvDownloads = {
  pdf: "/cv/Felipe_de_Carvalho_Figueiredo_CV.pdf",
  docx: "/cv/Felipe_de_Carvalho_Figueiredo_CV.docx",
} as const;

export const publicRoutes = [
  "",
  "/about",
  "/research",
  "/projects",
  "/cv",
  "/blog",
  "/collaborate",
  "/contact",
  "/pt-br",
  "/pt-br/about",
  "/pt-br/research",
  "/pt-br/projects",
  "/pt-br/cv",
  "/pt-br/collaborate",
  "/pt-br/contact",
] as const;
