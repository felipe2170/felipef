import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/arrow-icon";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { formatBlogDate, getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { siteProfile } from "@/lib/site";
import { personRef, websiteId } from "@/lib/structured-data";
import { getStudyPage } from "@/lib/studies";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getAllBlogPosts()).find((p) => p.slug === slug);
  if (!post) return { robots: { index: false, follow: false } };
  return pageMetadata({
    title: `${post.title} | ${siteProfile.shortName}`,
    absoluteTitle: true,
    description: post.summary,
    path: `/blog/${slug}`,
    locale: post.language,
    article: { published: post.date, modified: post.updated },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getAllBlogPosts();
  if (!posts.some((p) => p.slug === slug)) notFound();
  const post = await getBlogPostBySlug(slug);
  const study = post.study ? getStudyPage(post.study) : undefined;
  const others = posts.filter((p) => p.slug !== slug).slice(0, 2);
  const url = `${siteProfile.url}/blog/${post.slug}`;

  return (
    <div className="page-frame inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.summary,
          image: siteProfile.url + (post.image ?? "/opengraph-image"),
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: post.language,
          mainEntityOfPage: url,
          isPartOf: { "@id": websiteId },
          author: { ...personRef, url: `${siteProfile.url}/about` },
          publisher: personRef,
          ...(study
            ? {
                about: study.about.map((name) => ({ "@type": "Thing", name })),
              }
            : undefined),
        }}
      />
      <article className="note-article" lang={post.language}>
        <header>
          <Breadcrumbs
            items={[{ label: "Writing", href: "/blog" }, { label: "Article" }]}
          />
          <h1>{post.title}</h1>
          <p className="note-article__summary">{post.summary}</p>
          <p className="note-article__meta">
            <span>
              By{" "}
              <Link href="/about" rel="author">
                {siteProfile.name}, {siteProfile.credential}
              </Link>
            </span>
            <time dateTime={post.date}>
              {formatBlogDate(post.date, post.language)}
            </time>
            {post.updated && (
              <span>
                Updated{" "}
                <time dateTime={post.updated}>
                  {formatBlogDate(post.updated)}
                </time>
              </span>
            )}
            <span>{post.readingMinutes} min read</span>
          </p>
        </header>
        {post.headings.length >= 5 && (
          <nav className="note-article__toc" aria-label="In this article">
            <p>In this article</p>
            <ul>
              {post.headings.map((heading) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>{heading.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <footer>
          <p>
            <strong>
              {siteProfile.name}, {siteProfile.credential}
            </strong>
            , is a medical graduate of {siteProfile.affiliation.shortName} who
            researches anesthesiology and critical care and develops clinical AI
            at {siteProfile.currentRole.organization}.{" "}
            <Link href="/about">About the author</Link>
          </p>
          {study && (
            <p>
              Related research:{" "}
              <Link href={`/research/${study.slug}`}>{study.title}</Link>
            </p>
          )}
          <nav className="note-article__next" aria-label="More articles">
            <h2>More articles</h2>
            <ul>
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={`/blog/${other.slug}`}>{other.title}</Link>
                </li>
              ))}
            </ul>
            <Link className="text-link" href="/blog">
              All writing <ArrowIcon />
            </Link>
          </nav>
        </footer>
      </article>
    </div>
  );
}
