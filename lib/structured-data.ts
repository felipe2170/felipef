import { portraitPath } from "./seo";
import { siteProfile } from "./site";

export const personId = `${siteProfile.url}/#person`;
export const websiteId = `${siteProfile.url}/#website`;

/** Short reference. Use it wherever the full Person is not on the page. */
export const personRef = {
  "@type": "Person",
  "@id": personId,
  name: siteProfile.name,
  alternateName: siteProfile.nameVariants,
  url: siteProfile.url,
};

/**
 * Full Person entity, for the home and About pages.
 * Every statement here must also be visible on the site.
 */
export const person = {
  ...personRef,
  givenName: "Felipe",
  familyName: "de Carvalho Figueiredo",
  honorificSuffix: siteProfile.credential,
  description: siteProfile.description,
  image: siteProfile.url + portraitPath,
  jobTitle: siteProfile.currentRole.title,
  worksFor: {
    "@type": "Organization",
    name: siteProfile.currentRole.organization,
  },
  alumniOf: {
    "@type": siteProfile.affiliation.type,
    name: siteProfile.affiliation.name,
    alternateName: [
      siteProfile.affiliation.shortName,
      "Federal University of Minas Gerais",
    ],
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: siteProfile.degree.name,
  },
  knowsAbout: [
    "Anesthesiology",
    "Critical care medicine",
    "Perioperative medicine",
    "ICU sedation",
    "Systematic reviews",
    "Meta-analysis",
    "Trial sequential analysis",
    "Clinical artificial intelligence",
  ],
  knowsLanguage: ["pt-BR", "en", "fr", "es"],
  homeLocation: { "@type": "Place", name: siteProfile.location },
  identifier: siteProfile.links.orcid,
  sameAs: Object.values(siteProfile.links),
};

export const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: siteProfile.url + "/",
  name: siteProfile.name,
  alternateName: [siteProfile.shortName, "Felipe Figueiredo", "felipef.com"],
  inLanguage: ["en", "pt-BR"],
  author: { "@id": personId },
};

export const breadcrumbList = (items: { name: string; path?: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    ...(item.path !== undefined
      ? { item: siteProfile.url + item.path }
      : undefined),
  })),
});
