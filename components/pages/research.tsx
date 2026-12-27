import { ArrowIcon } from "@/components/arrow-icon";
import { ResearchExplorer } from "@/components/research-explorer";
import { getResearchRecords, type Locale } from "@/lib/research";
import { researchContribution } from "@/lib/site";
import { Intro, Invitation, SelectedCases } from "./shared";

export function Research({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <div className="page-frame inner-page">
      <Intro
        locale={locale}
        crumb={t("Research", "Pesquisa")}
        title={t(
          "Anesthesiology and critical care research",
          "Pesquisa em anestesiologia e terapia intensiva",
        )}
      >
        <p>
          {t(
            "I conduct systematic reviews and meta-analyses on ICU sedation, septic shock, cardiac anesthesia, and airway management, and studies with routine clinical data.",
            "Conduzo revisões sistemáticas e metanálises sobre sedação em UTI, choque séptico, anestesia cardíaca e vias aéreas, além de estudos com dados clínicos de rotina.",
          )}
        </p>
      </Intro>
      <nav
        className="on-this-page"
        aria-label={t("On this page", "Nesta página")}
      >
        <a href="#selected">
          {t("Selected questions", "Perguntas selecionadas")}{" "}
          <ArrowIcon direction="down" />
        </a>
        <a href="#research-library">
          {t("All work", "Todos os trabalhos")} <ArrowIcon direction="down" />
        </a>
        <a href="#primary-studies">
          {t("Ongoing studies", "Estudos em andamento")}{" "}
          <ArrowIcon direction="down" />
        </a>
        <a href="#methods">
          {t("My part in the reviews", "Minha participação")}{" "}
          <ArrowIcon direction="down" />
        </a>
      </nav>
      <section id="selected" className="section-block">
        <h2>{t("Selected questions", "Perguntas selecionadas")}</h2>
        <SelectedCases locale={locale} anchors />
      </section>
      <section id="research-library" className="section-block">
        <h2>{t("All work", "Todos os trabalhos")}</h2>
        <p className="section-dek">
          {t(
            "Manuscripts under review are not published articles, and an accepted abstract has not been presented yet. Each title opens a page with the question, the status, and the published evidence.",
            "Manuscritos em avaliação ainda não são artigos publicados, e um resumo aceito ainda não foi apresentado. Os títulos estão no idioma original e abrem uma página em inglês com a pergunta, a situação e as evidências publicadas.",
          )}
        </p>
        <ResearchExplorer
          records={getResearchRecords(locale)}
          locale={locale}
        />
      </section>
      <section id="methods" className="section-block prose-section">
        <h2>
          {t("My part in the reviews", "Minha participação nas revisões")}
        </h2>
        <p>
          {locale === "en"
            ? researchContribution
            : "Em revisões selecionadas como primeiro autor, participei da formulação da pergunta e do protocolo, busca e seleção da literatura, coordenação, redação e submissão. As análises estatísticas foram realizadas em R quando aplicável. Todas as etapas das revisões envolveram pelo menos dois pesquisadores."}
        </p>
      </section>
      <Invitation locale={locale} />
    </div>
  );
}
