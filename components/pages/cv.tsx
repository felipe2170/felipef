import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { Authors } from "@/components/authors";
import { history, skills } from "@/lib/history";
import { formatDate } from "@/lib/locale";
import {
  getResearchRecords,
  prosperoUrl,
  stageText,
  venueText,
  type Locale,
} from "@/lib/research";
import {
  acceptedAbstracts as allAcceptedAbstracts,
  cvDownloads,
  presentations as allPresentations,
  researchOutputs as allResearchOutputs,
  siteProfile,
  type Presentation,
  type ResearchOutput,
} from "@/lib/site";
import { studyPath } from "@/lib/studies";
import { Intro } from "./shared";

const published = <T extends { status: string }>(items: T[]) =>
  items.filter((o) => o.status === "published");
const manuscripts = published(allResearchOutputs);
const accepted = published(allAcceptedAbstracts);
const presented = published(allPresentations);

function CitationTitle({
  title,
  studyId,
  locale,
}: {
  title: string;
  studyId: string;
  locale: Locale;
}) {
  const href = studyPath(studyId);
  return (
    <h4 lang="en">
      {href ? (
        <Link href={href} hrefLang={locale === "en" ? undefined : "en"}>
          {title}
        </Link>
      ) : (
        title
      )}
    </h4>
  );
}

function Manuscripts({
  items,
  locale,
}: {
  items: ResearchOutput[];
  locale: Locale;
}) {
  return (
    <ul className="cv-citations">
      {items.map((o) => (
        <li key={o.id}>
          <CitationTitle title={o.title} studyId={o.studyId} locale={locale} />
          {o.authors && <Authors names={o.authors} />}
          <p>
            {o.journal && <>{o.journal} · </>}
            {o.year}
            {o.registration && (
              <>
                {" · "}
                <a href={prosperoUrl(o.registration)}>
                  {o.registration}
                  <ArrowIcon direction="diagonal" inline />
                </a>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Conference({
  items,
  locale,
}: {
  items: Presentation[];
  locale: Locale;
}) {
  return (
    <ul className="cv-citations">
      {items.map((o) => (
        <li key={o.id}>
          <CitationTitle title={o.title} studyId={o.studyId} locale={locale} />
          {o.authors && <Authors names={o.authors} />}
          <p>
            {venueText(o, locale)} · {stageText(o.format, locale)}
          </p>
          {o.citation && (
            <p>
              {o.citation} ·{" "}
              <a href={`https://doi.org/${o.doi}`}>
                doi:{o.doi}
                <ArrowIcon direction="diagonal" inline />
              </a>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Cv({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const entries = history(locale);
  const studyRecords = getResearchRecords(locale).filter(
    (r) => r.kind === "studies",
  );
  const experienceSections = [
    {
      id: "education",
      title: t("Education and clinical training", "Formação e estágio clínico"),
      items: entries.slice(0, 2),
    },
    {
      id: "experience",
      title: t("Professional and research experience", "Experiência"),
      items: entries.slice(2, 5),
    },
    {
      id: "service",
      title: t("Teaching and service", "Ensino e voluntariado"),
      items: entries.slice(5),
    },
  ];
  const sections = [
    { id: "education", label: t("Education", "Formação") },
    { id: "experience", label: t("Experience", "Experiência") },
    { id: "manuscripts", label: t("Manuscripts", "Manuscritos") },
    { id: "conferences", label: t("Conferences", "Congressos") },
    { id: "primary", label: t("Ongoing studies", "Estudos em andamento") },
    { id: "software", label: "Software" },
    {
      id: "service",
      label: t("Teaching and service", "Ensino e voluntariado"),
    },
    { id: "skills", label: t("Skills", "Habilidades") },
  ];
  const experience = (id: string) => {
    const section = experienceSections.find((s) => s.id === id)!;
    return (
      <section className="cv-section" id={section.id}>
        <h2>{section.title}</h2>
        <div className="cv-entries">
          {section.items.map((e) => (
            <article key={e.institution + e.title}>
              <p className="cv-entry__period">{e.period}</p>
              <div>
                <h3>{e.title}</h3>
                <p className="cv-entry__institution">
                  {e.institution} · {e.place}
                </p>
                <p>{e.description}</p>
                {e.details && (
                  <ul>
                    {e.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  };
  return (
    <div className="page-frame inner-page cv-page">
      <Intro
        locale={locale}
        crumb={t("CV", "Currículo")}
        title={
          locale === "en"
            ? `${siteProfile.name}, ${siteProfile.credential}`
            : siteProfile.name
        }
      >
        <p>
          {t(
            "Doctor of Medicine, UFMG (December 2026). Research in anesthesiology and critical care, and clinical AI development.",
            "Graduado em Medicina pela UFMG (dezembro de 2026). Pesquisa em anestesiologia e terapia intensiva e desenvolvimento de IA clínica.",
          )}
        </p>
      </Intro>
      <div className="cv-actions">
        <a className="button-link" href={cvDownloads.pdf} download>
          {t("Download CV (PDF)", "Baixar CV (PDF, em inglês)")}{" "}
          <ArrowIcon direction="down" />
        </a>
        <a className="text-link" href={cvDownloads.docx} download>
          {t("Word version (DOCX)", "Versão Word (DOCX, em inglês)")}{" "}
          <ArrowIcon direction="down" />
        </a>
        <p>
          {t("Files updated ", "Arquivos atualizados em ")}
          {formatDate(siteProfile.cvDate, locale)}
        </p>
      </div>
      <div className="cv-layout">
        <nav className="cv-nav" aria-label={t("CV sections", "Seções do CV")}>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="cv-document">
          {experience("education")}
          {experience("experience")}
          <section className="cv-section" id="manuscripts">
            <h2>{t("Manuscripts", "Manuscritos")}</h2>
            <h3>{t("Under review", "Em avaliação")}</h3>
            <Manuscripts
              items={manuscripts.filter((o) => o.stage === "Under review")}
              locale={locale}
            />
            <h3>{t("In preparation", "Em preparação")}</h3>
            <Manuscripts
              items={manuscripts.filter((o) => o.stage === "In preparation")}
              locale={locale}
            />
          </section>
          <section className="cv-section" id="conferences">
            <h2>{t("Conference work", "Trabalhos em congressos")}</h2>
            <h3>
              {t(
                "Accepted for presentation in 2027",
                "Aceitos para apresentação em 2027",
              )}
            </h3>
            <Conference items={accepted} locale={locale} />
            <h3>{t("Abstracts and posters", "Resumos e pôsteres")}</h3>
            <Conference items={presented} locale={locale} />
          </section>
          <section className="cv-section" id="primary">
            <h2>{t("Ongoing studies", "Estudos em andamento")}</h2>
            <ul className="cv-citations">
              {studyRecords.map((s) => (
                <li key={s.id}>
                  <h3 lang={locale}>
                    {s.path ? (
                      <Link
                        href={s.path}
                        hrefLang={locale === "en" ? undefined : "en"}
                      >
                        {s.title}
                      </Link>
                    ) : (
                      s.title
                    )}
                  </h3>
                  <p>{s.detail}</p>
                  {s.url && (
                    <p>
                      <a href={s.url}>
                        {s.registration}
                        <ArrowIcon direction="diagonal" inline />
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
          <section className="cv-section" id="software">
            <h2>Software</h2>
            <ul className="cv-citations">
              <li>
                <h3>
                  <a href="https://github.com/felipe2170/Clinia">
                    Clinia
                    <ArrowIcon direction="diagonal" inline />
                  </a>
                </h3>
                <p>
                  {t(
                    "Open-source web application for clinical notes and case logs during medical internship rotations. About 200 users across multiple Brazilian medical schools.",
                    "Aplicação web de código aberto para anotações clínicas e registros de casos durante o internato médico. Cerca de 200 usuários em várias faculdades brasileiras.",
                  )}
                </p>
                <p>
                  {t(
                    "Brazilian software registration",
                    "Registro de software no Brasil",
                  )}
                  : BR512025003190-4
                </p>
              </li>
            </ul>
          </section>
          {experience("service")}
          <section className="cv-section" id="skills">
            <h2>{t("Skills and languages", "Habilidades e idiomas")}</h2>
            <div className="cv-skills">
              {skills(locale).map((group) => (
                <section key={group.label}>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
