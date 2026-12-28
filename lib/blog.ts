import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { z } from "zod";
import { formatDate, type Locale } from "./locale";
import type { BlogPost } from "./site";

const blogDirectory = path.join(process.cwd(), "content", "blog");

const postSchema = z.object({
  title: z.string().trim().min(8),
  summary: z.string().trim().min(30),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  language: z.enum(["en", "pt-BR"]).default("en"),
  status: z.enum(["draft", "published"]).default("published"),
  /** Raster image for structured data and the image sitemap. */
  image: z
    .string()
    .regex(/^\/images\/[a-z0-9-]+\.(png|jpg)$/)
    .optional(),
  /** Slug of the related page at /research/<slug>. */
  study: z.string().optional(),
});

type ParsedPost = {
  slug: string;
  data: z.infer<typeof postSchema>;
  markdown: string;
  readingMinutes: number;
};

export type BlogPostSummary = BlogPost & {
  readingMinutes: number;
};

export type BlogHeading = { id: string; text: string };

const headingId = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Intrinsic size of a local SVG. It reserves the space before the image loads. */
function svgSize(href: string) {
  if (!/^\/images\/[a-z0-9-]+\.svg$/.test(href)) return undefined;
  const svg = fs.readFileSync(path.join(process.cwd(), "public", href), "utf8");
  const [, , viewWidth, viewHeight] =
    svg
      .match(/viewBox="([^"]+)"/)?.[1]
      .split(/\s+/)
      .map(Number) ?? [];
  if (!viewWidth || !viewHeight) return undefined;
  const width = Number(svg.match(/<svg[^>]* width="(\d+)"/)?.[1] ?? viewWidth);
  return { width, height: Math.round((width * viewHeight) / viewWidth) };
}

function assertSafeSlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid blog slug: ${slug}`);
  }
}

function estimateReadingMinutes(markdown: string) {
  const words = markdown
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 220));
}

function readPostFile(fileName: string): ParsedPost {
  const slug = fileName.replace(/\.md$/, "");
  assertSafeSlug(slug);

  const raw = fs.readFileSync(path.join(blogDirectory, fileName), "utf8");
  const parsed = matter(raw);
  const data = postSchema.parse(parsed.data);

  return {
    slug,
    data,
    markdown: parsed.content,
    readingMinutes: estimateReadingMinutes(parsed.content),
  };
}

export async function getAllBlogPosts(): Promise<BlogPostSummary[]> {
  if (!fs.existsSync(blogDirectory)) return [];

  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".md"))
    .map(readPostFile)
    .filter(({ data }) => data.status === "published")
    .map(({ slug, data, readingMinutes }) => ({
      slug,
      ...data,
      readingMinutes,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getBlogPostBySlug(slug: string) {
  assertSafeSlug(slug);
  const filePath = path.join(blogDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Blog post not found: ${slug}`);
  }

  const { data, markdown, readingMinutes } = readPostFile(`${slug}.md`);
  if (data.status !== "published") {
    throw new Error(`Blog post not published: ${slug}`);
  }

  const headings: BlogHeading[] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = headingId(text);
        if (depth === 2) headings.push({ id, text });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      // On phones each row becomes a block, and `data-label` names each value.
      // The roles keep the table semantics when CSS changes the display.
      table({ header, rows }) {
        const labels = header.map(({ text }) => text);
        const head = header
          .map(
            ({ tokens }) =>
              `<th role="columnheader" scope="col">${this.parser.parseInline(tokens)}</th>`,
          )
          .join("");
        const body = rows
          .map((cells) => {
            const columns = cells.map(({ tokens }, index) => {
              const content = this.parser.parseInline(tokens);
              return index === 0
                ? `<th role="rowheader" scope="row">${content}</th>`
                : `<td role="cell" data-label="${labels[index]}">${content}</td>`;
            });
            return `<tr role="row">${columns.join("")}</tr>`;
          })
          .join("");
        return `<table role="table"><thead role="rowgroup"><tr role="row">${head}</tr></thead><tbody role="rowgroup">${body}</tbody></table>\n`;
      },
      image({ href, text }) {
        const size = svgSize(href);
        const dimensions = size
          ? ` width="${size.width}" height="${size.height}"`
          : "";
        return `<img src="${href}" alt="${text.replaceAll('"', "&quot;")}" loading="lazy"${dimensions}>`;
      },
    },
  });
  const rendered = await marked.parse(markdown);
  const html = sanitizeHtml(rendered, {
    allowedTags: [
      "p",
      "h2",
      "h3",
      "h4",
      "strong",
      "em",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "code",
      "pre",
      "hr",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "img",
    ],
    allowedAttributes: {
      a: ["href", "title"],
      img: ["src", "alt", "title", "loading", "width", "height"],
      h2: ["id"],
      h3: ["id"],
      h4: ["id"],
      table: ["role"],
      thead: ["role"],
      tbody: ["role"],
      tr: ["role"],
      th: ["role", "scope"],
      td: ["role", "data-label"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });

  return { slug, ...data, html, headings, readingMinutes };
}

export const formatBlogDate = (date: string, locale: Locale = "en") =>
  formatDate(date, locale);
