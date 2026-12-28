import { ArrowIcon } from "@/components/arrow-icon";
import { CliniaWalkthrough } from "@/components/clinia-walkthrough";
import type { Locale } from "@/lib/research";
import { Intro, Invitation } from "./shared";

export function Software({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <div className="page-frame inner-page">
      <Intro
        locale={locale}
        crumb="Software"
        title={t(
          "Software for clinical learning and evidence",
          "Software para o aprendizado clínico e as evidências",
        )}
      >
        <p>
          {t(
            "I built Clinia, an open-source workspace for medical students, and I contribute to a clinical-AI tool at Afya.",
            "Desenvolvi o Clinia, um espaço de código aberto para estudantes de medicina, e participo do desenvolvimento de uma ferramenta de IA clínica na Afya.",
          )}
        </p>
      </Intro>
      <section id="clinia" className="software-intro">
        <div>
          <h2>Clinia</h2>
          <p>
            {t(
              "Clinical rotations produce notes, cases, and questions that often end up in separate places. Clinia keeps the notes and case logs of each rotation in one web application.",
              "O internato gera anotações, casos e perguntas que costumam ficar em lugares separados. O Clinia reúne as anotações e os registros de casos de cada rodízio em uma aplicação web.",
            )}
          </p>
          <p>
            {t(
              "It is a tool for students to organize their learning. It is not a medical record and does not guide patient care.",
              "É uma ferramenta para o estudante organizar o aprendizado. Não é um prontuário e não orienta o cuidado de pacientes.",
            )}
          </p>
          <div className="hero-actions">
            <a
              className="button-link"
              href="https://github.com/felipe2170/Clinia"
            >
              {t("Source code on GitHub", "Código no GitHub")}{" "}
              <ArrowIcon direction="diagonal" />
            </a>
            <a className="text-link" href="#walkthrough">
              {t("See the workflow", "Ver o fluxo")}{" "}
              <ArrowIcon direction="down" />
            </a>
          </div>
        </div>
        <dl className="software-spec">
          <div>
            <dt>{t("Adoption", "Adoção")}</dt>
            <dd>
              {t(
                "About 200 medical students at several Brazilian medical schools",
                "Cerca de 200 estudantes de várias faculdades brasileiras",
              )}
            </dd>
          </div>
          <div>
            <dt>{t("My role", "Minha participação")}</dt>
            <dd>
              {t(
                "Clinical workflow, product structure, and implementation",
                "Fluxo de aprendizado clínico, estrutura do produto e implementação",
              )}
            </dd>
          </div>
          <div>
            <dt>{t("Built with", "Tecnologias")}</dt>
            <dd>React, TypeScript, Vite, Material UI</dd>
          </div>
          <div>
            <dt>
              {t("Brazilian software registration", "Registro de software")}
            </dt>
            <dd>BR512025003190-4</dd>
          </div>
        </dl>
      </section>
      <section id="walkthrough" className="section-block">
        <h2>{t("How it works", "Como funciona")}</h2>
        <CliniaWalkthrough locale={locale} />
      </section>
      <section id="clinical-ai" className="section-block prose-section">
        <h2>{t("Clinical AI at Afya", "IA clínica na Afya")}</h2>
        <p>
          {t(
            "Since January 2026, I have contributed to the technical development of a clinical-AI tool that physicians use as an evidence source for bedside decisions. The tool serves an estimated 400,000 registered and 150,000 monthly active physicians across Latin America.",
            "Desde janeiro de 2026, participo do desenvolvimento técnico de uma ferramenta de IA clínica que médicos usam como fonte de evidências para decisões à beira do leito. A ferramenta atende cerca de 400 mil médicos cadastrados e 150 mil ativos por mês na América Latina.",
          )}
        </p>
      </section>
      <Invitation locale={locale} />
    </div>
  );
}
