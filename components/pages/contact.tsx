import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { EmailReveal } from "@/components/email-reveal";
import { localizedPath, type Locale } from "@/lib/research";
import { cvDownloads, siteProfile } from "@/lib/site";
import { Intro } from "./shared";

export function Contact({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <div className="page-frame inner-page">
      <Intro
        locale={locale}
        crumb={t("Contact", "Contato")}
        title={t("Contact", "Contato")}
      >
        <p>
          {t(
            "Write to me about evidence synthesis, anesthesiology and critical care research, clinical AI, or medical education. Include what you are working on and why you are writing.",
            "Escreva para mim sobre síntese de evidências, pesquisa em anestesiologia e terapia intensiva, IA clínica ou educação médica. Diga em que você está trabalhando e o motivo do contato.",
          )}
        </p>
      </Intro>
      <section
        className="contact-ledger"
        aria-label={t("Contact options", "Formas de contato")}
      >
        <article>
          <div>
            <h2>Email</h2>
            <p>
              {t(
                "For research, collaboration, and professional questions.",
                "Para pesquisa, colaboração e assuntos profissionais.",
              )}
            </p>
          </div>
          <EmailReveal locale={locale} />
        </article>
        <article>
          <div>
            <h2>{t("Research collaboration", "Colaboração em pesquisa")}</h2>
            <p>
              {t(
                "Topics, methods, and what to send with a proposal.",
                "Temas, métodos e o que enviar com uma proposta.",
              )}
            </p>
          </div>
          <Link
            className="text-link"
            href={localizedPath("/collaborate", locale)}
          >
            {t("How to collaborate", "Como colaborar")} <ArrowIcon />
          </Link>
        </article>
        <article>
          <div>
            <h2>LinkedIn</h2>
            <p>
              {t(
                "Professional background and messages.",
                "Trajetória profissional e mensagens.",
              )}
            </p>
          </div>
          <a className="text-link" href={siteProfile.links.linkedin} rel="me">
            {t("LinkedIn profile", "Perfil no LinkedIn")}{" "}
            <ArrowIcon direction="diagonal" />
          </a>
        </article>
        <article>
          <div>
            <h2>{t("Research profiles", "Perfis de pesquisa")}</h2>
            <p>
              {t(
                "Publications and author identifier.",
                "Publicações e identificador de autor.",
              )}
            </p>
          </div>
          <div className="link-stack">
            <a className="text-link" href={siteProfile.links.orcid} rel="me">
              ORCID <ArrowIcon direction="diagonal" />
            </a>
            <a className="text-link" href={siteProfile.links.scholar} rel="me">
              Google Scholar <ArrowIcon direction="diagonal" />
            </a>
          </div>
        </article>
        <article>
          <div>
            <h2>{t("CV and code", "Currículo e código")}</h2>
            <p>
              {t(
                "Experience, research outputs, and software.",
                "Experiência, produção científica e software.",
              )}
            </p>
          </div>
          <div className="link-stack">
            <Link className="text-link" href={localizedPath("/cv", locale)}>
              {t("Read the CV", "Ler o currículo")} <ArrowIcon />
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
            <a className="text-link" href={siteProfile.links.github} rel="me">
              GitHub <ArrowIcon direction="diagonal" />
            </a>
          </div>
        </article>
      </section>
    </div>
  );
}
