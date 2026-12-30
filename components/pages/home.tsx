import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { CliniaWalkthrough } from "@/components/clinia-walkthrough";
import { JsonLd } from "@/components/json-ld";
import { formatBlogDate, getAllBlogPosts } from "@/lib/blog";
import { localizedPath, researchTotals, type Locale } from "@/lib/research";
import { portraitPath } from "@/lib/seo";
import { cvDownloads, siteProfile } from "@/lib/site";
import { person, personId, website, websiteId } from "@/lib/structured-data";
import { Invitation, SelectedCases } from "./shared";

export async function Home({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const path = (p: string) => localizedPath(p, locale);
  const posts = (await getAllBlogPosts()).slice(0, 3);
  const url = siteProfile.url + path("/").replace(/\/$/, "");
  const totals = researchTotals;
  const library = (type: string) =>
    `${path("/research")}?type=${type}#research-library`;
  const facts = [
    {
      value: totals.accepted,
      label: t(
        "abstracts accepted for 2027 congresses",
        "resumos aceitos em congressos de 2027",
      ),
      detail: `SCCM ${totals.acceptedSccm} · ATS ${totals.acceptedAts}`,
      href: library("accepted"),
    },
    {
      value: totals.underReview,
      label: t("manuscripts under review", "manuscritos em avaliação"),
      detail: t(
        `Reviews ${totals.underReview - totals.correspondence} · Correspondence ${totals.correspondence}`,
        `Revisões ${totals.underReview - totals.correspondence} · Correspondências ${totals.correspondence}`,
      ),
      href: library("manuscripts"),
    },
    {
      value: totals.registeredReviews,
      label: t(
        "reviews registered in PROSPERO",
        "revisões registradas no PROSPERO",
      ),
      detail: t("Protocols are public", "Protocolos públicos"),
      href: `${path("/research")}?q=PROSPERO#research-library`,
    },
    {
      value: totals.publishedAbstracts,
      label: t(
        "abstract published in Circulation",
        "resumo publicado na Circulation",
      ),
      detail: t("Supplement, AHA 2026", "Suplemento, AHA 2026"),
      href: library("presented"),
    },
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${url}/#profile`,
              url,
              name: `${siteProfile.name}, ${siteProfile.credential}`,
              inLanguage: locale,
              dateModified: siteProfile.updatedAt,
              isPartOf: { "@id": websiteId },
              mainEntity: { "@id": personId },
            },
            person,
            website,
          ],
        }}
      />
      <div className="page-frame">
        <section className="portrait-hero">
          <div className="hero-copy">
            <p className="eyebrow">
              {t("MD · UFMG, Brazil", "Medicina · UFMG")}
            </p>
            <h1>
              Felipe de Carvalho <span>Figueiredo</span>
            </h1>
            <p className="hero-direction">
              {t(
                "Anesthesiology, critical care evidence, and clinical AI.",
                "Anestesiologia, evidências em terapia intensiva e IA clínica.",
              )}
            </p>
            <p className="hero-description">
              {t(
                "I am Felipe Figueiredo, MD, an anesthesia and critical care researcher. I conduct systematic reviews and meta-analyses, develop clinical AI at Afya, and build software for medical learning.",
                "Conduzo revisões sistemáticas e metanálises em medicina perioperatória e terapia intensiva, desenvolvo IA clínica na Afya e crio software para o aprendizado médico.",
              )}
            </p>
            <div className="hero-actions">
              <Link className="button-link" href={path("/research")}>
                {t("View research", "Ver pesquisa")} <ArrowIcon />
              </Link>
              <Link className="text-link" href={path("/collaborate")}>
                {t("Collaborate", "Colaborar")} <ArrowIcon />
              </Link>
              <a
                className="text-link"
                href={cvDownloads.pdf}
                download
                data-action="cv-pdf"
              >
                {t("Download CV (PDF)", "Baixar CV (PDF, em inglês)")}{" "}
                <ArrowIcon direction="down" />
              </a>
            </div>
            <p className="hero-meta">
              {t(
                "Belo Horizonte, Brazil · Medical degree, December 2026 · USMLE Step 1: Pass",
                "Belo Horizonte · Graduação em Medicina, dezembro de 2026 · USMLE Step 1: aprovado",
              )}
            </p>
          </div>
          <figure className="hero-portrait">
            <Image
              src={portraitPath}
              alt={t(
                "Portrait of Felipe de Carvalho Figueiredo",
                "Retrato de Felipe de Carvalho Figueiredo",
              )}
              width={780}
              height={975}
              sizes="(max-width: 600px) 104px, (max-width: 960px) 32vw, 360px"
              priority
            />
          </figure>
        </section>
        <section
          className="research-facts"
          aria-label={t("Research in numbers", "Pesquisa em números")}
        >
          <ul>
            {facts.map((fact) => (
              <li key={fact.label}>
                <Link href={fact.href}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </Link>
                <small>{fact.detail}</small>
              </li>
            ))}
          </ul>
        </section>
        <section className="section-block selected-research">
          <div className="section-title-row">
            <h2>
              {t(
                "Selected research questions",
                "Perguntas de pesquisa selecionadas",
              )}
            </h2>
            <Link className="text-link" href={path("/research")}>
              {t("All research", "Todos os trabalhos")} <ArrowIcon />
            </Link>
          </div>
          <SelectedCases locale={locale} />
        </section>
        <section className="section-block">
          <div className="section-title-row">
            <h2>
              {t("Training and current work", "Formação e atuação atual")}
            </h2>
            <Link className="text-link" href={path("/about")}>
              {t("Background", "Trajetória")} <ArrowIcon />
            </Link>
          </div>
          <div className="trajectory">
            <article>
              <span>
                {t("January 2026 to present", "Janeiro de 2026 até hoje")}
              </span>
              <h3>Afya</h3>
              <p>
                {t(
                  "Assistant Editor and Healthcare Consultant. I contribute to the technical development of a clinical-AI tool that physicians use as an evidence source at the bedside.",
                  "Editor assistente e consultor em saúde. Participo do desenvolvimento técnico de uma ferramenta de IA clínica que médicos usam como fonte de evidências à beira do leito.",
                )}
              </p>
            </article>
            <article>
              <span>{t("December 2026", "Dezembro de 2026")}</span>
              <h3>UFMG</h3>
              <p>
                {t(
                  "Medical degree, Universidade Federal de Minas Gerais, Belo Horizonte.",
                  "Graduação em Medicina, Universidade Federal de Minas Gerais, Belo Horizonte.",
                )}
              </p>
            </article>
            <article>
              <span>2026</span>
              <h3>CHU Lille</h3>
              <p>
                {t(
                  "Ten-week clerkship in Burn Anesthesia and Cardiothoracic Anesthesia at Lille University Hospital, France.",
                  "Estágio de dez semanas em anestesia para queimados e anestesia cardiotorácica no hospital universitário de Lille, França.",
                )}
              </p>
            </article>
          </div>
        </section>
        <section className="software-feature section-block">
          <div>
            <h2>
              {t(
                "Clinia, a workspace for clinical rotations",
                "Clinia, um espaço para o internato",
              )}
            </h2>
            <p>
              {t(
                "I built Clinia so that medical students can keep notes and case logs together across rotations. About 200 medical students at several Brazilian medical schools have adopted it.",
                "Desenvolvi o Clinia para que estudantes de medicina reúnam anotações e registros de casos ao longo do internato. Cerca de 200 estudantes de várias faculdades brasileiras adotaram o Clinia.",
              )}
            </p>
            <Link className="text-link" href={path("/projects")}>
              {t("About the software", "Sobre o software")} <ArrowIcon />
            </Link>
          </div>
          <CliniaWalkthrough locale={locale} />
        </section>
        <section className="section-block">
          <div className="section-title-row">
            <h2>{t("Writing", "Textos em inglês")}</h2>
            <Link className="text-link" href="/blog" hrefLang="en">
              {t("All writing", "Todos os textos")} <ArrowIcon />
            </Link>
          </div>
          <div className="writing-list">
            {posts.map((p) => (
              <article key={p.slug}>
                <p className="writing-list__meta">
                  <time dateTime={p.date}>
                    {formatBlogDate(p.date, locale)}
                  </time>{" "}
                  · {p.readingMinutes} min
                </p>
                <h3 lang="en">
                  <Link href={"/blog/" + p.slug}>{p.title}</Link>
                </h3>
                <p lang="en">{p.summary}</p>
              </article>
            ))}
          </div>
        </section>
        <Invitation locale={locale} />
      </div>
    </>
  );
}
