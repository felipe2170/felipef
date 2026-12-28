import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StatusTag } from "@/components/status-tag";
import { caseOutputs, cases, localizedPath, type Locale } from "@/lib/research";

export function Intro({
  locale,
  title,
  crumb,
  children,
}: {
  locale: Locale;
  title: string;
  /** Short page name for the breadcrumb. */
  crumb: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      <Breadcrumbs locale={locale} items={[{ label: crumb }]} />
      <h1>{title}</h1>
      {children && <div className="page-intro__dek">{children}</div>}
    </header>
  );
}

export function SelectedCases({
  locale,
  onResearchPage = false,
}: {
  locale: Locale;
  /**
   * The research page needs the stable anchors. It lists the status of every
   * output in the library below, so the cards leave it out.
   */
  onResearchPage?: boolean;
}) {
  return (
    <div className="case-previews">
      {cases.map((c) => (
        <article
          className="study-case"
          id={onResearchPage ? c.id : undefined}
          key={c.id}
        >
          <p className="study-case__topic">{c.topic[locale]}</p>
          <h3>
            <Link
              href={`/research/${c.slug}`}
              hrefLang={locale === "en" ? undefined : "en"}
            >
              {c.title[locale]}
            </Link>
          </h3>
          <p>{c.question[locale]}</p>
          {!onResearchPage && (
            <ul className="study-case__outputs">
              {caseOutputs(c.slug, locale).map((output) => (
                <li key={output.id}>
                  <StatusTag group={output.group}>{output.stage}</StatusTag>
                  {output.venue && <span>{output.venue}</span>}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export function Invitation({ locale }: { locale: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <section className="invitation">
      <div>
        <h2>{t("Research collaboration", "Colaboração em pesquisa")}</h2>
        <p>
          {t(
            "I am looking for clinicians and research groups to work with on anesthesiology and critical care evidence.",
            "Procuro profissionais e grupos de pesquisa para trabalhar com evidências em anestesiologia e terapia intensiva.",
          )}
        </p>
      </div>
      <Link
        className="button-link"
        href={localizedPath("/collaborate", locale)}
      >
        {t("Propose a project", "Propor um projeto")} <ArrowIcon />
      </Link>
    </section>
  );
}
