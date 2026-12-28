import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { JsonLd } from "@/components/json-ld";
import { localizedPath, researchTotals, type Locale } from "@/lib/research";
import { portraitPath } from "@/lib/seo";
import { siteProfile } from "@/lib/site";
import { person, personId, websiteId } from "@/lib/structured-data";
import { Intro, Invitation } from "./shared";

export function About({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const url = siteProfile.url + localizedPath("/about", locale);
  return (
    <div className="page-frame inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": url,
              url,
              inLanguage: locale,
              isPartOf: { "@id": websiteId },
              mainEntity: { "@id": personId },
            },
            person,
          ],
        }}
      />
      <Intro
        locale={locale}
        crumb={t("About", "Sobre")}
        title={t("About Felipe C. Figueiredo", "Sobre Felipe C. Figueiredo")}
      >
        <p>
          {t(
            "I graduated in medicine from the Universidade Federal de Minas Gerais (UFMG) in December 2026. I work on evidence synthesis in anesthesiology and critical care, and I develop clinical AI.",
            "Sou graduado em Medicina pela Universidade Federal de Minas Gerais (UFMG), em dezembro de 2026. Trabalho com síntese de evidências em anestesiologia e terapia intensiva e desenvolvo IA clínica.",
          )}
        </p>
      </Intro>
      <div className="about-layout">
        <aside className="identity-note">
          <Image
            src={portraitPath}
            alt={t(
              "Portrait of Felipe de Carvalho Figueiredo",
              "Retrato de Felipe de Carvalho Figueiredo",
            )}
            width={780}
            height={975}
            sizes="(max-width: 600px) 112px, 260px"
          />
          <dl>
            <div>
              <dt>{t("Clinical interests", "Interesses clínicos")}</dt>
              <dd>
                {t(
                  "Anesthesiology, perioperative medicine, critical care",
                  "Anestesiologia, medicina perioperatória, terapia intensiva",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Degree", "Graduação")}</dt>
              <dd>
                {t(
                  "Doctor of Medicine (M.D.), UFMG, December 2026",
                  "Medicina, UFMG, dezembro de 2026",
                )}
              </dd>
            </div>
            <div>
              <dt>USMLE</dt>
              <dd>
                {t(
                  "Step 1: Pass (September 2026)",
                  "Step 1: aprovado (setembro de 2026)",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Languages", "Idiomas")}</dt>
              <dd>
                {t(
                  "Portuguese, English (C2), French (B1), Spanish (B1)",
                  "Português, inglês (C2), francês (B1), espanhol (B1)",
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Profiles", "Perfis")}</dt>
              <dd className="identity-note__links">
                <a href={siteProfile.links.orcid} rel="me">
                  ORCID
                </a>
                <a href={siteProfile.links.scholar} rel="me">
                  Google Scholar
                </a>
                <a href={siteProfile.links.linkedin} rel="me">
                  LinkedIn
                </a>
              </dd>
            </div>
          </dl>
          <Link className="text-link" href={localizedPath("/cv", locale)}>
            {t("Full curriculum vitae", "Currículo completo")} <ArrowIcon />
          </Link>
        </aside>
        <div className="prose">
          <h2>{t("Clinical training", "Formação clínica")}</h2>
          <p>
            {t(
              "My principal clinical interest is anesthesiology. In 2026, I completed a 10-week clerkship in Burn Anesthesia and Cardiothoracic Anesthesia at CHU Lille, a tertiary academic referral center in France.",
              "Meu principal interesse clínico é a anestesiologia. Em 2026, concluí um estágio de dez semanas em anestesia para queimados e anestesia cardiotorácica no CHU Lille, hospital universitário terciário de referência na França.",
            )}
          </p>
          <h2>{t("Research", "Pesquisa")}</h2>
          <p>
            {t(
              `I conduct systematic reviews and meta-analyses on ICU sedation, septic shock, cardiac anesthesia, and airway management. I have ${researchTotals.accepted} abstracts accepted for 2027 congresses (${researchTotals.acceptedAts} at the ATS International Conference and ${researchTotals.acceptedSccm} at the SCCM Critical Care Congress) and ${researchTotals.underReview} manuscripts under review.`,
              `Conduzo revisões sistemáticas e metanálises sobre sedação em UTI, choque séptico, anestesia cardíaca e vias aéreas. Tenho ${researchTotals.accepted} resumos aceitos em congressos de 2027: ${researchTotals.acceptedAts} no ATS International Conference e ${researchTotals.acceptedSccm} no SCCM Critical Care Congress. Outros ${researchTotals.underReview} manuscritos estão em avaliação.`,
            )}
          </p>
          <p>
            {t(
              "My earlier research was in the laboratory and in a patient cohort. In 2022, I ran cardiovascular experiments in mouse models at the UFMG Hypertension Laboratory. In 2024, at Instituto Alfa de Gastroenterologia, I coordinated recruitment and informed consent for a prospective microbiome cohort of liver transplant recipients and processed its biospecimens.",
              "Antes disso, trabalhei em laboratório e em uma coorte de pacientes. Em 2022, realizei experimentos cardiovasculares em modelos murinos no Laboratório de Hipertensão da UFMG. Em 2024, no Instituto Alfa de Gastroenterologia, coordenei o recrutamento e o consentimento informado de uma coorte prospectiva de microbioma em receptores de transplante hepático e processei as amostras biológicas.",
            )}
          </p>
          <h2>{t("Clinical AI and software", "IA clínica e software")}</h2>
          <p>
            {t(
              "Since January 2026, I have worked at Afya as an Assistant Editor and Healthcare Consultant. I contribute to the technical development of a clinical-AI tool that physicians use as an evidence source at the bedside. The tool serves an estimated 400,000 registered and 150,000 monthly active physicians across Latin America. I also conduct quality control of a large language foundation model and write evidence-based educational content.",
              "Desde janeiro de 2026, trabalho na Afya como editor assistente e consultor em saúde. Participo do desenvolvimento técnico de uma ferramenta de IA clínica que médicos usam como fonte de evidências à beira do leito. A ferramenta atende cerca de 400 mil médicos cadastrados e 150 mil ativos por mês na América Latina. Também faço o controle de qualidade de um modelo fundacional de linguagem e produzo conteúdo educacional baseado em evidências.",
            )}
          </p>
          <p>
            {t(
              "I built Clinia, open-source software for notes and case logs during clinical rotations. About 200 medical students at several Brazilian medical schools have adopted it.",
              "Desenvolvi o Clinia, software de código aberto para anotações e registros de casos durante o internato. Cerca de 200 estudantes de várias faculdades brasileiras adotaram o Clinia.",
            )}
          </p>
          <h2>{t("Teaching and service", "Ensino e voluntariado")}</h2>
          <p>
            {t(
              "In 2022, I was a student tutor in Systemic Anatomy: I designed weekly review sessions and supervised cadaveric dissection for 16 medical students. In 2025 and 2026, I volunteered with Caminhos do Trabalho in occupational health and with the Brazilian Red Cross in community health education.",
              "Em 2022, fui monitor de Anatomia Sistêmica: organizei revisões semanais e supervisionei a dissecação cadavérica de uma turma de 16 estudantes. Em 2025 e 2026, fui voluntário no Caminhos do Trabalho, em saúde ocupacional, e na Cruz Vermelha Brasileira, em educação em saúde.",
            )}
          </p>
          <h2>{t("My name in publications", "Meu nome em publicações")}</h2>
          <p>
            {t(
              "I publish as Figueiredo FC. My full name is Felipe de Carvalho Figueiredo. Records and searches can also show it as Felipe C. Figueiredo, Felipe Carvalho Figueiredo, Felipe Figueiredo, Felipe Carvalho, or, with the surnames inverted, Felipe Figueiredo Carvalho. My author identifier is",
              "Publico como Figueiredo FC. Meu nome completo é Felipe de Carvalho Figueiredo. Registros e buscas também podem trazê-lo como Felipe C. Figueiredo, Felipe Carvalho Figueiredo, Felipe Figueiredo, Felipe Carvalho ou, com os sobrenomes invertidos, Felipe Figueiredo Carvalho. Meu identificador de autor é",
            )}{" "}
            <a href={siteProfile.links.orcid} rel="me">
              ORCID {siteProfile.links.orcid.replace("https://orcid.org/", "")}
            </a>
            .
          </p>
        </div>
      </div>
      <Invitation locale={locale} />
    </div>
  );
}
