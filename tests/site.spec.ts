import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { acceptedAbstracts, publicRoutes, siteProfile } from "../lib/site";
import { studyPages, studyPath } from "../lib/studies";

const articles = [
  "/blog/inhaled-vs-iv-sedation-icu",
  "/blog/clinical-prediction-begins-with-the-clock",
  "/blog/building-tools-for-the-work-of-learning",
  "/blog/evidence-synthesis-should-begin-with-the-question",
];
const studies = studyPages.map(({ slug }) => `/research/${slug}`);
const core = [...publicRoutes.map((route) => route || "/"), ...articles];
const routes = [...core, ...studies];
/** The study pages share one template. Two of them cover its variants. */
const audited = [
  ...core,
  studies[0],
  "/research/htk-custodiol-vs-blood-cardioplegia-valve-surgery",
];
const halves = [
  audited.slice(0, Math.ceil(audited.length / 2)),
  audited.slice(Math.ceil(audited.length / 2)),
];

for (const mode of ["light", "dark"] as const) {
  for (const width of [390, 1440])
    for (const [part, group] of halves.entries()) {
      test(`${mode} ${width}px: routes, accessibility, and horizontal fit (${part + 1}/2)`, async ({
        page,
      }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ colorScheme: mode, reducedMotion: "reduce" });
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        for (const route of group) {
          const response = await page.goto(route);
          expect(response?.status(), route).toBe(200);
          await expect(page.locator("h1"), route).toHaveCount(1);
          await page.evaluate(() => document.fonts.ready);
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            route,
          ).toBeTruthy();
          const a11y = await new AxeBuilder({ page }).analyze();
          expect(
            a11y.violations,
            `${route}: ${JSON.stringify(a11y.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))}`,
          ).toEqual([]);
        }
        expect(errors).toEqual([]);
      });
    }
}

test("research collection, combined filters, shared URLs, history, and recovery", async ({
  page,
}) => {
  await page.goto("/research");
  const search = page.getByRole("searchbox", { name: "Search research" });
  await search.fill("Circulation");
  await expect(page.locator(".research-records > li")).toHaveCount(1);
  await expect(page.locator(".research-records")).toContainText(
    "Histidine-Tryptophan-Ketoglutarate",
  );
  await expect(
    page.locator(".research-records a[href^='https://doi.org/']"),
  ).toHaveCount(1);
  await page.getByRole("button", { name: /^Manuscripts/ }).click();
  await expect(
    page.getByRole("heading", { name: "No matching work" }),
  ).toBeVisible();
  await page.goBack();
  await expect(page.locator(".research-records > li")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await page.getByRole("button", { name: /^Accepted for 2027/ }).click();
  await search.fill("SCCM");
  await expect(page.locator(".research-records > li")).toHaveCount(7);
  await expect(page.locator(".research-records .status-tag")).toHaveText(
    Array(7).fill("Accepted for presentation"),
  );
  await page.reload();
  await expect(search).toHaveValue("SCCM");
  await expect(page.locator(".research-records > li")).toHaveCount(7);
  await page
    .getByRole("link", { name: "PT: Ler em português", exact: true })
    .click();
  await expect(page).toHaveURL(/pt-br\/research\?type=accepted&q=SCCM/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("searchbox")).toHaveValue("SCCM");
  await expect(page.locator(".research-records .status-tag")).toHaveText(
    Array(7).fill("Aceito para apresentação"),
  );
  await page.goto(
    "/research?type=manuscripts&q=CRD420261492790#research-library",
  );
  await expect(page.locator(".research-records > li")).toHaveCount(1);
  await expect(page.locator(".research-records")).toContainText("Under review");
  await expect(page.locator(".research-records")).toContainText(
    "Journal of the Intensive Care Society",
  );
  await page.getByRole("searchbox").fill("unmatched-query");
  await page
    .getByRole("button", { name: "Show all research", exact: true })
    .click();
  await expect(page.locator(".research-records > li")).toHaveCount(23);
});

test("mobile keyboard menu: focus, Escape, route changes, resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await trigger.click();
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(
    nav.getByRole("link", { name: "About", exact: true }),
  ).toBeFocused();
  await expect(page.locator("main")).toHaveAttribute("inert", "");
  await page.keyboard.press("Shift+Tab");
  await expect(
    page.getByRole("button", { name: "Close", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    nav.getByRole("button", { name: "Use dark theme" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Close", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("main")).not.toHaveAttribute("inert");
  await trigger.click();
  await nav.getByRole("link", { name: "Research", exact: true }).click();
  await expect(page).toHaveURL(/\/research$/);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("main")).not.toHaveAttribute("inert");
  await trigger.click();
  await nav.getByRole("link", { name: "Research", exact: true }).click();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".menu-toggle")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.locator("main")).not.toHaveAttribute("inert");
});

test("theme persistence, reduced motion, and storage denial", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page
      .locator(".portrait-hero")
      .evaluate((el) => parseFloat(getComputedStyle(el).animationDuration)),
  ).toBeLessThan(0.01);
  const restricted = await context.newPage();
  await restricted.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    });
  });
  await restricted.goto("/");
  await restricted.getByRole("button", { name: "Use dark theme" }).click();
  await expect(restricted.locator("html")).toHaveAttribute(
    "data-theme",
    "dark",
  );
  await restricted.close();
});

test("updated credentials and superseded claims stay consistent", async ({
  page,
  request,
}) => {
  await page.goto("/cv");
  await expect(page.locator("main")).toContainText("3.73/4.0");
  await expect(page.locator("main")).toContainText(
    "USMLE Step 1: Pass (September 2026)",
  );
  await expect(page.locator("main")).toContainText("Jan 2026 — present");
  await expect(page.locator("main")).not.toContainText(
    "Duolingo English Test 145",
  );
  await expect(page.locator("main")).toContainText("English — C2");
  await expect(page.locator("main")).not.toContainText("71st Brazilian");
  const pdf = await request.get("/cv/Felipe_de_Carvalho_Figueiredo_CV.pdf");
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  const docx = await request.get("/cv/Felipe_de_Carvalho_Figueiredo_CV.docx");
  expect(docx.status()).toBe(200);
  expect((await docx.body()).subarray(0, 2).toString()).toBe("PK");
  await page.goto("/projects");
  await expect(page.locator("main")).not.toContainText(
    "Bayesian Triage Assistant",
  );
});

test("blog, legacy redirects, metadata, and internal links", async ({
  page,
  request,
}) => {
  const internal = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    expect(
      await page.locator('link[rel="canonical"]').getAttribute("href"),
    ).toBe(`https://www.felipef.com${route === "/" ? "" : route}`);
    for (const href of await page
      .locator('a[href^="/"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")!)))
      internal.add(href.split("#")[0]);
  }
  for (const route of internal)
    expect((await request.get(route)).status(), route).toBe(200);
  const legacy = await request.get(
    "/notes/clinical-prediction-begins-with-the-clock",
    { maxRedirects: 0 },
  );
  expect(legacy.status()).toBe(308);
  expect(legacy.headers().location).toBe(
    "/blog/clinical-prediction-begins-with-the-clock",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes)
    expect(sitemap, route).toContain(
      `<loc>https://www.felipef.com${route === "/" ? "" : route}</loc>`,
    );
  const portrait = await request.get("/images/felipe-portrait.jpg", {
    maxRedirects: 0,
  });
  expect(portrait.status()).toBe(308);
  await page.goto("/not-a-real-page");
  await expect(page.locator("h1")).toBeVisible();
});

test("contact reveal and copy feedback", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Reveal email address" }).click();
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]')).toBeFocused();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email address copied.");
});

test("narrow and tablet layouts keep content within the viewport", async ({
  page,
}) => {
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/research", "/cv", "/contact", "/blog"]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} at ${width}px`,
      ).toBeTruthy();
    }
  }
});

test("citation relationships preserve distinct outputs and source omissions", async ({
  page,
}) => {
  await page.goto("/research");
  const records = page.locator(".research-records > li");
  const ids = await records.evaluateAll((els) => els.map((el) => el.id));
  expect(new Set(ids).size).toBe(ids.length);
  await page.getByRole("searchbox").fill("Remimazolam");
  await expect(records).toHaveCount(3);
  await expect(
    page.locator("#record-remimazolam-propofol-sccm .record-authors"),
  ).toHaveCount(0);
  await page.goto("/cv");
  await expect(page.locator("#manuscripts .cv-citations > li")).toHaveCount(6);
  await expect(page.locator("#conferences .cv-citations > li")).toHaveCount(12);
});

test("localization, reciprocal alternates, and localized actions", async ({
  page,
}) => {
  for (const suffix of [
    "",
    "/about",
    "/research",
    "/projects",
    "/cv",
    "/collaborate",
    "/contact",
  ]) {
    await page.goto("/pt-br" + suffix);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
      "href",
      "https://www.felipef.com" + suffix,
    );
    await page
      .getByRole("link", { name: "EN: Read in English", exact: true })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveURL(new RegExp(suffix || "/$"));
  }
  await page.goto("/pt-br/contact");
  await page.getByRole("button", { name: "Mostrar endereço de email" }).click();
  await expect(page.locator('a[href^="mailto:"]')).toBeFocused();
});

test("clipboard failure keeps a selectable address and mailto fallback", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
      configurable: true,
    }),
  );
  await page.goto("/contact");
  await page.getByRole("button", { name: "Reveal email address" }).click();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toContainText("Copy unavailable");
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
});

test("skip link, anchors, text enlargement, and reflow", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  for (const route of [
    "/",
    "/research",
    "/cv",
    "/pt-br/research",
    "/blog/clinical-prediction-begins-with-the-clock",
  ]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    await page.evaluate(() => {
      const sizes = Array.from(
        document.body.querySelectorAll<HTMLElement>("*"),
      ).map((el) => [el, parseFloat(getComputedStyle(el).fontSize)] as const);
      for (const [el, size] of sizes) el.style.fontSize = size * 2 + "px";
    });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      route + " 200% text",
    ).toBeTruthy();
    await page.setViewportSize({ width: 320, height: 900 });
    await page.reload();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      route + " 400% equivalent reflow",
    ).toBeTruthy();
  }
  await page.goto("/research#ugib-intubation");
  await expect(page.locator("#ugib-intubation")).toBeInViewport();
  expect(
    (await page.locator("#ugib-intubation").boundingBox())!.y,
  ).toBeGreaterThanOrEqual(68);
});

test("preferred host redirects and missing-page status", async ({
  request,
}) => {
  const response = await request.get("/research?q=sedation", {
    headers: { host: "felipef.com" },
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(
    "https://www.felipef.com/research?q=sedation",
  );
  const missing = await request.get("/not-a-real-page");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("Page not found");
  expect((await request.get("/blog/not-a-real-article")).status()).toBe(404);
});

test("narrow portrait and language navigation do not obscure content or retain unrelated queries", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  const title = await page.locator(".hero-copy h1").boundingBox();
  const portrait = await page.locator(".hero-portrait").boundingBox();
  expect(title!.x + title!.width).toBeLessThan(portrait!.x);
  expect(
    await page
      .locator(".hero-copy h1")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBeTruthy();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/research?q=sedation");
  await page.getByRole("link", { name: "About", exact: true }).first().click();
  // Until this navigation commits, the language link still belongs to /research.
  await expect(page).toHaveURL(/\/about$/);
  await page
    .getByRole("link", { name: "PT: Ler em português", exact: true })
    .click();
  await expect(page).toHaveURL(/\/pt-br\/about$/);
});

const jsonLd = (html: string) =>
  Array.from(
    html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ).flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data["@graph"] ?? [data];
  });

test("every page has a unique title and description that carry the name", async ({
  request,
}) => {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    const title = html.match(/<title>(.*?)<\/title>/)![1];
    const description = html.match(
      /<meta name="description" content="(.*?)"/,
    )![1];
    expect(title, route).toContain("Figueiredo");
    expect(titles.get(title), `${route} repeats a title`).toBeUndefined();
    expect(
      descriptions.get(description),
      `${route} repeats a description`,
    ).toBeUndefined();
    titles.set(title, route);
    descriptions.set(description, route);
    for (const data of jsonLd(html)) expect(data["@type"], route).toBeTruthy();
  }
});

test("name variants are visible and match the structured data", async ({
  page,
  request,
}) => {
  const graph = jsonLd(await (await request.get("/")).text());
  const person = graph.find((item) => item["@type"] === "Person");
  const profile = graph.find((item) => item["@type"] === "ProfilePage");
  expect(person.name).toBe("Felipe de Carvalho Figueiredo");
  expect(profile.mainEntity["@id"]).toBe(person["@id"]);
  for (const link of Object.values(siteProfile.links)) {
    expect(person.sameAs).toContain(link);
    await page.goto("/contact");
    await expect(
      page.locator("main").locator(`a[rel="me"][href="${link}"]`),
    ).toBeVisible();
  }
  await page.goto("/about");
  for (const variant of [
    "Felipe C. Figueiredo",
    "Felipe Carvalho Figueiredo",
    "Felipe Figueiredo",
    "Felipe Figueiredo, MD",
    "Dr. Felipe Figueiredo",
    "Felipe Carvalho",
    "Figueiredo FC",
  ]) {
    expect(person.alternateName, variant).toContain(variant);
    await expect(page.locator("main")).toContainText(variant);
  }
});

test("articles carry an author, a date, and a study link", async ({
  page,
  request,
}) => {
  const [article] = jsonLd(await (await request.get(articles[0])).text());
  expect(article["@type"]).toBe("BlogPosting");
  expect(article.author.name).toBe("Felipe de Carvalho Figueiredo");
  expect(article.datePublished).toBe("2026-12-27");
  expect((await request.get(new URL(article.image).pathname)).status()).toBe(
    200,
  );
  await page.goto(articles[0]);
  await page
    .getByRole("navigation", { name: "In this article" })
    .getByRole("link")
    .first()
    .click();
  await expect(page.locator(".prose h2").first()).toBeInViewport();
  await page
    .locator("article > footer")
    .getByRole("link", { name: /^Inhaled vs intravenous sedation/ })
    .click();
  await expect(page).toHaveURL(new RegExp(studies[0] + "$"));
});

test("superseded profile statements do not return", async ({ request }) => {
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    for (const phrase of [
      /MD candidate/i,
      /medical student at/i,
      /final[- ]year/i,
      /is an? [^.]*medical student/i,
      // Felipe does not use this order of the surnames.
      /Figueiredo (de )?Carvalho/i,
      /expected graduation/i,
      /graduation expected/i,
      /language-model outputs/i,
      /revis\w+ (de )?respostas/i,
      /formatura prevista/i,
    ])
      expect(html, `${route}: ${phrase}`).not.toMatch(phrase);
  }
});

test("withdrawn studies stay off every page", async ({ request }) => {
  for (const route of [...routes, "/sitemap.xml"]) {
    const html = await (await request.get(route)).text();
    for (const phrase of [
      /opioid stewardship/i,
      /hypotension warnings/i,
      /traumatic brain injury/i,
      /traumatismo cranioencefálico/i,
      /MIMIC-IV-Note/i,
      /4KWRF/i,
    ])
      expect(html, `${route}: ${phrase}`).not.toMatch(phrase);
  }
  for (const slug of [
    "opioid-stewardship-orthopedic-surgery",
    "hypotension-warnings-traumatic-brain-injury",
  ])
    expect((await request.get(`/research/${slug}`)).status()).toBe(404);
});

test("section navigation follows the reader on desktop and phone", async ({
  page,
}) => {
  const current = page.locator('.section-nav a[aria-current="true"]');
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/cv");
    const nav = page.getByRole("navigation", { name: "CV sections" });
    await nav.getByRole("link", { name: "Conferences" }).click();
    await expect(current).toHaveText("Conferences");
    await expect(current).toBeInViewport();
    const heading = page.locator("#conferences h2");
    await expect(heading).toBeInViewport();
    // The sticky header and row must not cover the heading.
    await expect
      .poll(async () => (await heading.boundingBox())!.y)
      .toBeGreaterThan(width === 390 ? 122 : 80);
  }
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(articles[0]);
  const toggle = page.getByRole("button", { name: "In this article" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("link", { name: "Status in the United States" }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#status-in-the-united-states")).toBeInViewport();
});

test("trial table shows every value on a phone and keeps its semantics", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(articles[0]);
  const table = page.getByRole("table");
  await expect(table.getByRole("rowheader")).toHaveCount(3);
  await expect(table.getByRole("cell")).toHaveCount(9);
  for (const cell of await table.getByRole("cell").all()) {
    const box = (await cell.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(390);
  }
});

test("a research card opens its page from any point", async ({ page }) => {
  await page.goto("/");
  const text = page
    .locator(".study-case")
    .first()
    .getByText(/does inhaled sedation change mortality/);
  await text.scrollIntoViewIfNeeded();
  // The link covers the card, so click the position and not the text element.
  const box = (await text.boundingBox())!;
  await page.mouse.click(box.x + 20, box.y + box.height / 2);
  await expect(page).toHaveURL(new RegExp(studies[0] + "$"));
});

test("collaboration page is one step from every main page", async ({
  page,
}) => {
  for (const route of ["/", "/research", studies[0], "/about"]) {
    await page.goto(route);
    await expect(
      page.locator('main a[href="/collaborate"]').first(),
      route,
    ).toBeVisible();
  }
  await page
    .getByRole("navigation", { name: "Primary navigation" })
    .getByRole("link", { name: "Collaborate" })
    .click();
  await expect(page.locator("h1")).toHaveText("Research collaboration");
  await page.getByRole("button", { name: "Reveal email address" }).click();
  await expect(page.locator('a[href^="mailto:"]')).toBeFocused();
});

test("printed congress addresses open the right study page", async ({
  page,
  request,
}) => {
  expect(acceptedAbstracts).toHaveLength(8);
  for (const { id, studyId } of acceptedAbstracts) {
    const response = await request.get(`/go/${id}`, { maxRedirects: 0 });
    expect(response.status(), id).toBe(307);
    expect(response.headers().location, id).toBe(
      `${studyPath(studyId)}?from=${id}`,
    );
    expect((await request.get(`/go/${id}`)).status(), id).toBe(200);
  }
  await page.goto("/go/oxygen-sccm");
  await expect(page.locator("main")).toContainText(
    "San Diego, CA, March 14–16, 2027",
  );
  await expect(page.locator("main")).toContainText(
    "The congress holds the results until the presentation",
  );
});

test("research totals match the records", async ({ page }) => {
  await page.goto("/");
  const facts = page.locator(".research-facts li");
  await expect(facts.nth(1)).toContainText("5manuscripts under review");
  await expect(facts.nth(2)).toContainText("10reviews registered in PROSPERO");
  await page.goto("/research?type=manuscripts");
  await expect(
    page.locator(".status-tag--under-review", { hasText: "Under review" }),
  ).toHaveCount(5);
  await page.goto("/research?q=PROSPERO");
  const registrations = await page
    .locator('.research-records a[href*="crd.york.ac.uk"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  // Ten from Felipe's account, and one that a co-author registered.
  expect(new Set(registrations).size).toBe(11);
  expect(registrations).toHaveLength(11);
});

test("the merged remimazolam page keeps its old address", async ({
  request,
}) => {
  const response = await request.get(
    "/research/remimazolam-icu-network-meta-analysis",
    { maxRedirects: 0 },
  );
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(
    "/research/remimazolam-vs-standard-of-care-icu",
  );
});
