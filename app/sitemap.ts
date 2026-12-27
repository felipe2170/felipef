import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "../lib/blog";
import { portraitPath } from "../lib/seo";
import { publicRoutes, siteProfile } from "../lib/site";
import { studyPages } from "../lib/studies";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const withPortrait = ["", "/pt-br"];
  const pages: MetadataRoute.Sitemap = publicRoutes.map((route) => {
    const english = route.replace(/^\/pt-br/, "");
    return {
      url: siteProfile.url + route,
      lastModified: siteProfile.updatedAt,
      ...(route === "/blog"
        ? undefined
        : {
            alternates: {
              languages: {
                en: siteProfile.url + english,
                "pt-BR": `${siteProfile.url}/pt-br${english}`,
              },
            },
          }),
      ...(withPortrait.some((path) => path === route)
        ? { images: [siteProfile.url + portraitPath] }
        : undefined),
    };
  });
  const studies: MetadataRoute.Sitemap = studyPages.map(({ slug }) => ({
    url: `${siteProfile.url}/research/${slug}`,
    lastModified: siteProfile.updatedAt,
  }));
  const posts: MetadataRoute.Sitemap = (await getAllBlogPosts()).map(
    (post) => ({
      url: `${siteProfile.url}/blog/${post.slug}`,
      lastModified: post.updated ?? post.date,
      ...(post.image ? { images: [siteProfile.url + post.image] } : undefined),
    }),
  );
  return [...pages, ...studies, ...posts];
}
