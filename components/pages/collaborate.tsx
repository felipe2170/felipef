import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { EmailReveal } from "@/components/email-reveal";
import { JsonLd } from "@/components/json-ld";
import { localizedPath, researchTotals, type Locale } from "@/lib/research";
import { siteProfile } from "@/lib/site";
import { personRef, websiteId } from "@/lib/structured-data";
import { getStudyPage } from "@/lib/studies";
import { words } from "@/lib/locale";
import { Intro } from "./shared";

/** Research pages by topic. The slugs come from lib/studies.ts. */
const topics = [
  {
    title: words("ICU sedation", "Sedação em UTI"),
    slugs: [
      "inhaled-vs-intravenous-sedation-icu",
      "remimazolam-vs-propofol-icu-sedation",
      "remimazolam-vs-standard-of-care-icu",
      "remimazolam-icu-network-meta-analysis",
    ],
  },
  {
    title: words(
      "Cardiac anesthesia and surgery",
      "Anestesia e cirurgia cardíaca",
    ),
    slugs: [
      "cerebral-autoregulation-monitoring-cardiac-surgery",
      "functional-flow-monitoring-delirium-cardiac-surgery",
      "htk-custodiol-vs-blood-cardioplegia-valve-surgery",
      "septal-myectomy-mitral-repair-vs-replacement",
    ],
  },
  {
    title: words(
      "Shock and respiratory failure",
      "Choque e insuficiência respiratória",
    ),
    slugs: [
      "early-vasopressors-fluid-restriction-septic-shock",
      "transpulmonary-thermodilution-septic-shock-ards",
      "automated-vs-manual-oxygen-titration",
    ],
  },
  {
    title: words(
      "Airway and perioperative care",
      "Vias aéreas e cuidado perioperatório",
    ),
    slugs: [
      "prophylactic-intubation-upper-gi-bleeding",
      "lmwh-vs-doac-thromboprophylaxis-bariatric-surgery",
    ],
  },
];

export function Collaborate({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const url = siteProfile.url + localizedPath("/collaborate", locale);
  const offers = [
    {
      title: t("Question and protocol", "Pergunta e protocolo"),
      text: t(
        `Eligibility criteria, outcomes, and analysis plan, with registration in PROSPERO. I have ${researchTotals.registeredReviews} registered reviews.`,
        `Critérios de elegibilidade, desfechos e plano de análise, com registro no PROSPERO. Tenho ${researchTotals.registeredReviews} revisões registradas.`,
      ),
    },
    {
      title: t("Search and appraisal", "Busca e avaliação"),
      text: t(
        "Literature search, screening, data extraction, risk-of-bias assessment, and GRADE.",
        "Busca na literatura, triagem, extração de dados, avaliação do risco de viés e GRADE.",
      ),
    },
    {
      title: t("Analysis", "Análise"),
      text: t(
        "Pairwise meta-analysis, network meta-analysis, and trial sequential analysis.",
        "Metanálise pareada, metanálise em rede e análise sequencial de ensaios.",
      ),
    },
    {
      title: t("Writing and submission", "Redação e submissão"),
      text: t(
        `Manuscripts and congress abstracts. I have ${researchTotals.accepted} abstracts accepted for ATS and SCCM 2027.`,
        `Manuscritos e resumos de congresso. Tenho ${researchTotals.accepted} resumos aceitos no ATS e no SCCM de 2027.`,
      ),
    },
  ];
  return (
    <div className="page-frame inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": url,
          url,
          name: t("Research collaboration", "Colaboração em pesquisa"),
          inLanguage: locale,
          isPartOf: { "@id": websiteId },
          author: personRef,
          about: personRef,
        }}
      />
      <Intro
        locale={locale}
        crumb={t("Collaborate", "Colaboração")}
        title={t("Research collaboration", "Colaboração em pesquisa")}
      >
        <p>
          {t(
            "I am looking for clinicians and research groups to work with on evidence in anesthesiology and critical care. I am based in Belo Horizonte, Brazil, and I work in English and Portuguese.",
            "Procuro profissionais e grupos de pesquisa para trabalhar com evidências em anestesiologia e terapia intensiva. Moro em Belo Horizonte e trabalho em português e inglês.",
          )}
        </p>
      </Intro>
      <section className="section-block">
        <h2>{t("Reasons to write to me", "Motivos para me escrever")}</h2>
        <ul className="plain-list">
          <li>
            {t(
              "You plan a systematic review on one of the topics below and need a partner for the methods.",
              "Você planeja uma revisão sistemática em um dos temas abaixo e precisa de alguém para a parte metodológica.",
            )}
          </li>
          <li>
            {t(
              "You have a clinical question and want to know if a meta-analysis can answer it.",
              "Você tem uma pergunta clínica e quer saber se uma metanálise pode respondê-la.",
            )}
          </li>
          <li>
            {t(
              "You run a trial or a cohort and need the existing evidence summarized.",
              "Você conduz um ensaio clínico ou uma coorte e precisa sintetizar as evidências existentes.",
            )}
          </li>
          <li>
            {t(
              "You want to extend, update, or challenge one of my reviews.",
              "Você quer ampliar, atualizar ou questionar uma das minhas revisões.",
            )}
          </li>
        </ul>
      </section>
      <section className="section-block">
        <h2>{t("What I can contribute", "Como posso contribuir")}</h2>
        <div className="offer-grid">
          {offers.map((offer) => (
            <article key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block">
        <h2>{t("Topics", "Temas")}</h2>
        <div className="offer-grid">
          {topics.map((topic) => (
            <article key={topic.title.en}>
              <h3>{topic.title[locale]}</h3>
              <ul lang="en">
                {topic.slugs.map((slug) => (
                  <li key={slug}>
                    <Link href={`/research/${slug}`}>
                      {getStudyPage(slug)!.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block write-to-me">
        <div>
          <h2>{t("What to send", "O que enviar")}</h2>
          <p>
            {t(
              "Four points are enough for a first message:",
              "Quatro pontos bastam para a primeira mensagem:",
            )}
          </p>
          <ol className="plain-list">
            <li>
              {t("The question, in one sentence.", "A pergunta, em uma frase.")}
            </li>
            <li>
              {t(
                "What exists now: an idea, a protocol, data, or a draft.",
                "O que já existe: ideia, protocolo, dados ou rascunho.",
              )}
            </li>
            <li>
              {t(
                "The part that you want me to do.",
                "A parte que você quer que eu faça.",
              )}
            </li>
            <li>
              {t("Your deadline, if there is one.", "O prazo, se houver.")}
            </li>
          </ol>
          <p>
            {t(
              "I prefer to agree on roles, authorship by the ICMJE criteria, and deadlines before the work starts.",
              "Prefiro definir papéis, autoria pelos critérios do ICMJE e prazos antes de começar o trabalho.",
            )}
          </p>
        </div>
        <div className="link-stack">
          <EmailReveal locale={locale} />
          <a
            className="text-link"
            href={siteProfile.links.linkedin}
            rel="me"
            data-action="linkedin"
          >
            LinkedIn <ArrowIcon direction="diagonal" />
          </a>
          <Link className="text-link" href={localizedPath("/cv", locale)}>
            {t("Read the CV", "Ler o currículo")} <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}
