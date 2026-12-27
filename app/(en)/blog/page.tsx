import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { formatBlogDate, getAllBlogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Writing on Critical Care Evidence and Clinical AI",
  description:
    "Articles by Felipe C. Figueiredo, MD, on ICU sedation trials, evidence synthesis, clinical prediction models, and software for medical education.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="page-frame inner-page">
      <header className="page-intro">
        <Breadcrumbs items={[{ label: "Writing" }]} />
        <h1>Writing</h1>
        <p className="page-intro__dek">
          Articles on critical care evidence, research methods, clinical AI, and
          software for medical education.
        </p>
      </header>
      <section className="notes-index" aria-label="Published articles">
        {posts.map((post) => (
          <article key={post.slug}>
            <p className="blog-index__meta">
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </p>
            <div>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
