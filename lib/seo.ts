import type { Metadata } from "next";
import { siteProfile } from "./site";
const essentials = [
  "",
  "/about",
  "/research",
  "/projects",
  "/cv",
  "/collaborate",
  "/contact",
];

export const portraitPath = "/images/felipe-de-carvalho-figueiredo-md.jpg";

export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  locale = "en",
  noIndex = false,
  article,
}: {
  title: string;
  /** Use the title as written, without the site-name suffix. */
  absoluteTitle?: boolean;
  description: string;
  path: string;
  locale?: "en" | "pt-BR";
  noIndex?: boolean;
  article?: { published: string; modified?: string };
}): Metadata {
  const canonical = siteProfile.url + path;
  const english = path.replace(/^\/pt-br/, "");
  const localized = essentials.includes(english);
  const image = {
    url: siteProfile.url + "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${siteProfile.name}, ${siteProfile.credential}`,
  };
  const shared = {
    url: canonical,
    title,
    description,
    siteName: siteProfile.name,
    locale: locale === "pt-BR" ? "pt_BR" : "en_US",
    images: [image],
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      languages: localized
        ? {
            en: siteProfile.url + english,
            "pt-BR": siteProfile.url + "/pt-br" + english,
            "x-default": siteProfile.url + english,
          }
        : undefined,
    },
    robots:
      noIndex ||
      process.env.VERCEL_ENV === "preview" ||
      process.env.SITE_NOINDEX === "1"
        ? { index: false, follow: false }
        : {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.modified ?? article.published,
          authors: [siteProfile.url + "/about"],
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
