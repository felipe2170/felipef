import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { localizedPath, type Locale } from "@/lib/locale";
import { siteProfile } from "@/lib/site";

export function SiteFooter({ locale = "en" }: { locale?: Locale }) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__name">{siteProfile.name}</p>
          <p>
            {t(
              "MD, UFMG · Anesthesiology and critical care research",
              "Medicina, UFMG · Pesquisa em anestesiologia e terapia intensiva",
            )}
          </p>
        </div>
        <nav aria-label={t("Footer navigation", "Navegação do rodapé")}>
          <Link href={localizedPath("/research", locale)}>
            {t("Research", "Pesquisa")}
          </Link>
          <Link href={localizedPath("/cv", locale)}>CV</Link>
          <Link href={localizedPath("/contact", locale)}>
            {t("Contact", "Contato")}
          </Link>
          <a href={siteProfile.links.orcid} rel="me">
            ORCID <ArrowIcon direction="diagonal" />
          </a>
          <a href={siteProfile.links.scholar} rel="me">
            Google Scholar <ArrowIcon direction="diagonal" />
          </a>
          <a href={siteProfile.links.linkedin} rel="me">
            LinkedIn <ArrowIcon direction="diagonal" />
          </a>
          <a href={siteProfile.links.github} rel="me">
            GitHub <ArrowIcon direction="diagonal" />
          </a>
        </nav>
        <p className="site-footer__legal">
          © {siteProfile.updatedAt.slice(0, 4)} {siteProfile.shortName}.{" "}
          {t(
            "Visits are counted without cookies.",
            "As visitas são contadas sem cookies.",
          )}
        </p>
        <a className="site-footer__top" href="#top">
          {t("Back to top", "Voltar ao início")} <ArrowIcon direction="up" />
        </a>
      </div>
    </footer>
  );
}
