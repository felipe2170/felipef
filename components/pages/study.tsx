import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { Authors } from "@/components/authors";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { StatusTag } from "@/components/status-tag";
import { getAllBlogPosts } from "@/lib/blog";
import { prosperoUrl, venueText } from "@/lib/research";
import { outputGroup } from "@/lib/research-records";
import { siteProfile } from "@/lib/site";
import {
  getStudyPage,
  studyRecords,
  type StudyPage,
  type StudyRecord,
} from "@/lib/studies";
import { personId, personRef, websiteId } from "@/lib/structured-data";

const cleanTitle = (title: string) => title.replace(/\.$/, "");

function status(record: StudyRecord) {
  if (record.type === "conference") return record.format;
  const kind =
    record.methods === "Correspondence" ? "Correspondence" : "Manuscript";
  return `${kind} ${record.stage.toLowerCase()}`;
}

/** Bylines give initials only. Do not expand them to full names. */
function authorEntities(names: string) {
  return names
    .replace(/\.$/, "")
    .split(/,\s*/)
    .filter((name) => name !== "et al")
    .map((name) =>
      name === siteProfile.publicationName
        ? personRef
        : { "@type": "Person", name },
    );
}

function schema(record: StudyRecord, url: string) {
  const base = {
    "@id": `${url}#${record.id}`,
    headline: cleanTitle(record.title),
    name: cleanTitle(record.title),
    inLanguage: "en",
    creativeWorkStatus: status(record),
    ...(record.authors
      ? { author: authorEntities(record.authors) }
      : undefined),
  };
  if (record.type === "manuscript")
    return {
      "@type": "CreativeWork",
      ...base,
      ...(record.registration
        ? { identifier: record.registration }
        : undefined),
    };
  return record.doi
    ? {
        "@type": "ScholarlyArticle",
        ...base,
        datePublished: String(record.year),
        sameAs: `https://doi.org/${record.doi}`,
        identifier: `doi:${record.doi}`,
        isPartOf: { "@type": "Periodical", name: "Circulation" },
      }
    : { "@type": "CreativeWork", ...base };
}

function Output({ record }: { record: StudyRecord }) {
  return (
    <li id={record.id}>
      <p className="record-meta">
        <StatusTag
          group={outputGroup(
            record.type === "conference" ? record.format : record.stage,
          )}
        >
          {status(record)}
        </StatusTag>
        {record.type === "conference" && <span>{venueText(record, "en")}</span>}
        {record.type === "manuscript" && record.journal && (
          <span>{record.journal}</span>
        )}
      </p>
      <h3>{cleanTitle(record.title)}</h3>
      {record.authors && <Authors names={record.authors} />}
      {record.type === "manuscript" && record.registration && (
        <p>
          <a href={prosperoUrl(record.registration)}>
            {record.registration}
            <ArrowIcon direction="diagonal" inline />
          </a>
        </p>
      )}
      {record.type === "conference" && record.poster && (
        <p>
          <a href={record.poster} data-action={`poster-${record.id}`}>
            Poster or slides (PDF)
          </a>
        </p>
      )}
      {record.type === "conference" &&
        !record.poster &&
        outputGroup(record.format) === "accepted" && (
          <p>
            The congress holds the results until the presentation, so this page
            does not report them.
          </p>
        )}
      {record.type === "conference" && record.citation && (
        <p>
          {record.citation}{" "}
          <a href={`https://doi.org/${record.doi}`}>
            doi:{record.doi}
            <ArrowIcon direction="diagonal" inline />
          </a>
        </p>
      )}
    </li>
  );
}

export async function StudyPageView({ page }: { page: StudyPage }) {
  const records = studyRecords(page);
  const url = `${siteProfile.url}/research/${page.slug}`;
  const post = page.post
    ? (await getAllBlogPosts()).find(({ slug }) => slug === page.post)
    : undefined;
  return (
    <div className="page-frame inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": url,
              url,
              name: page.title,
              description: page.description,
              inLanguage: "en",
              dateModified: siteProfile.updatedAt,
              isPartOf: { "@id": websiteId },
              author: { "@id": personId },
              about: page.about.map((name) => ({ "@type": "Thing", name })),
              mainEntity: records.map((r) => ({ "@id": `${url}#${r.id}` })),
            },
            ...records.map((r) => schema(r, url)),
            personRef,
          ],
        }}
      />
      <article className="study-page">
        <header className="page-intro">
          <Breadcrumbs
            items={[
              { label: "Research", href: "/research" },
              { label: page.topic },
            ]}
          />
          <h1>{page.title}</h1>
          <p className="page-intro__dek">{page.question}</p>
        </header>
        <div className="study-page__layout">
          <div className="study-page__main">
            <section>
              <h2>{records.length === 1 ? "The work" : "The outputs"}</h2>
              <ul className="study-outputs">
                {records.map((record) => (
                  <Output key={record.id} record={record} />
                ))}
              </ul>
            </section>
            <section className="prose">
              <h2>Why the question matters</h2>
              {page.context.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            <section>
              <h2>Published evidence</h2>
              <p className="section-dek">
                Work by other groups, for context. These are not my results.
              </p>
              <ul className="study-evidence">
                {page.evidence.map((item) => {
                  const href = item.doi
                    ? `https://doi.org/${item.doi}`
                    : item.url;
                  return (
                    <li key={item.citation}>
                      <p>{item.finding}</p>
                      <p className="study-evidence__source">
                        <a href={href}>
                          {item.citation}
                          <ArrowIcon direction="diagonal" inline />
                        </a>
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
          <aside className="study-page__aside">
            {post && (
              <section>
                <h2>Related article</h2>
                <p>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </p>
              </section>
            )}
            <section>
              <h2>Related questions</h2>
              <ul>
                {page.related.map((slug) => (
                  <li key={slug}>
                    <Link href={`/research/${slug}`}>
                      {getStudyPage(slug)!.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Work on this question</h2>
              <p>
                I am looking for clinicians and research groups to collaborate
                with. <Link href="/collaborate">Propose a project</Link>
              </p>
            </section>
            <section>
              <h2>Author of this page</h2>
              <p>
                <Link href="/about">
                  {siteProfile.name}, {siteProfile.credential}
                </Link>
              </p>
              <p>
                Researches anesthesiology and critical care and develops
                clinical AI. Publishes as {siteProfile.publicationName}.
              </p>
              <p>
                <a href={siteProfile.links.orcid} rel="me">
                  ORCID
                </a>{" "}
                ·{" "}
                <a href={siteProfile.links.scholar} rel="me">
                  Google Scholar
                </a>
              </p>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
