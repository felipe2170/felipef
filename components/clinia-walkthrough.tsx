import type { Locale } from "@/lib/research";
export function CliniaWalkthrough({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <figure className="walkthrough">
      <div className="walkthrough-top">
        <span className="clinia-wordmark">
          clinia<span> / </span>
        </span>
        <span>{t("Illustration", "Ilustração")}</span>
      </div>
      <ol className="workflow-steps">
        <li>
          <span>{t("Rotation", "Rodízio")}</span>
          <strong>{t("Anesthesiology", "Anestesiologia")}</strong>
          <p>
            {t(
              "Keep learning organized by placement.",
              "Organize o aprendizado por estágio.",
            )}
          </p>
        </li>
        <li>
          <span>{t("Learning note", "Anotação de aprendizado")}</span>
          <strong>
            {t("A question to revisit", "Uma pergunta para retomar")}
          </strong>
          <p>
            {t(
              "What should I read before the next case discussion?",
              "O que devo ler antes da próxima discussão de caso?",
            )}
          </p>
        </li>
        <li>
          <span>{t("Case log", "Registro de casos")}</span>
          <strong>
            {t("Connect the experience", "Relacione a experiência")}
          </strong>
          <p>
            {t(
              "Record a learning topic for later reflection.",
              "Registre um tema de aprendizado para reflexão posterior.",
            )}
          </p>
        </li>
      </ol>
      <figcaption>
        {t(
          "Illustration of the workflow with invented entries. It is not a screenshot.",
          "Ilustração do fluxo com exemplos fictícios. Não é uma captura de tela.",
        )}
      </figcaption>
    </figure>
  );
}
