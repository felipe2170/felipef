# December 2026 update

Source: `Felipe_Figueiredo_CV_1.docx`, supplied by the user. The DOCX is copied byte-for-byte to the stable download URL. The PDF is exported from that copy with `scripts/render-cv.py`. An update of December 28, 2026, made at the user's request, replaced both files.

## Content

- Status changed from MD candidate to MD (UFMG, December 2026). Portuguese pages say "graduado em Medicina". They do not use "médico", because the CV gives no professional registration.
- The site now describes the Afya work as the CV does: technical development of a clinical-AI tool, quality control of a foundation model, and educational content. It must not describe the user as a reviewer of language-model outputs.
- Outputs: 3 manuscripts under review, 3 in preparation, 8 abstracts accepted for 2027 (ATS 1, SCCM 7), 4 earlier abstracts and posters, 1 ongoing study.
- Removed at the user's request (December 27, 2026): the two MIMIC-IV projects, on opioid stewardship and on hypotension warnings after traumatic brain injury. Their records, study pages and links are gone, and the article on prediction timing no longer refers to them. The skills list keeps "MIMIC-IV and eICU-CRD critical care databases", because the CV lists it as a skill.
- HTK cardioplegia and the remimazolam network meta-analysis moved from "under review" to "in preparation", as in the CV.
- `afya-medqol` is hidden (`status: "draft"`), because the CV no longer lists it.
- Changed decision: the site now shows the Clinia figure (about 200 users) and the audience of the Afya tool. The October update omitted them. The December CV states both, and the Afya text attributes the audience to the tool.

## Interface

- Logo: an upright "ff" ligature on a solid tile replaces the italic letters. The user does not want an italic logo. The favicon, touch icon, manifest icons and social image use the same drawing.
- Home: two-line name, tighter portrait crop, four linked research counts, and four research questions with their status.
- Research library: groups by status, a count on each filter, author name in bold, and a link from each title to its study page.
- CV page: section navigation that stays visible on desktop and wraps on phones.
- Articles: table of contents, author line, scrollable tables, related study, and more articles.
- Arrow direction has a meaning: right is a page, down is a download or a section, diagonal is an external site.
- "Page not found" has plain text and useful links.

## Manuscripts and registrations (December 28, 2026)

Source: the user's message and a screenshot of the user's PROSPERO account. The two BJA titles come from the submission confirmations of December 26, 2026, in the user's email.

- Under review, 5: remimazolam and cerebral autoregulation (correspondence, British Journal of Anaesthesia), intubation in upper GI bleeding (Journal of the Intensive Care Society), HTK cardioplegia (Perfusion), and septal myectomy (from the CV).
- Under author revision, 1: inhaled vs intravenous sedation.
- PROSPERO, 10 records in the user's account: 5 with a manuscript above, and 5 others (`registeredReviews` in `lib/site.ts`). A co-author registered the septal myectomy review, so it is not in the total.
- The remimazolam registration (CRD420261437255) compares it with standard of care. Its manuscript is now on that study page. The former network meta-analysis page redirects there.
- "Individualized Cerebral Autoregulation-derived Blood-pressure Targets" is replaced by the PROSPERO title of the same topic.
- The CV files were updated to match on December 28, 2026, in the user's original layout: manuscript status, five more PROSPERO registrations, the place of the SCCM congress, and Clinia adoption in medical students. The user confirmed first authorship of both BJA articles, septal myectomy as the fifth manuscript, and the end of the network meta-analysis as a separate project.
- The volunteer roles use the wording of the CV, "Volunteer Student Physician".

## Design optimization (December 28, 2026)

Lighthouse (local production build, simulated phone) was already at 99 for performance and 100 for accessibility, best practices and SEO, so this pass worked on layout.

- Article tables: on phones each row becomes a labeled block. Before, the main-result column was outside the screen.
- Section navigation (`components/section-nav.tsx`): the CV and the articles mark the section in view. It stays beside the text on desktop. On phones, the CV has a sideways row and articles have a list that opens on request.
- Status labels (`components/status-tag.tsx`): solid for presented or published, filled for accepted, outlined for under review, dashed for in preparation.
- Research library: status has its own column on desktop. The selected questions on that page no longer repeat the status that the library shows.
- Cards for research questions and articles are clickable as a whole.
- Articles use the same left column as the CV and About pages.
- The About page shows the portrait and the research profiles. ORCID and Google Scholar are also on the Contact page, in the footer, on each study page, and in the `Person` data.
- Phones: the home page leaves out the Clinia illustration, which the software page shows.
- Section spacing is smaller, numerals are uniform, and article images reserve their space.

## Collaboration, measurement and congresses (December 28, 2026)

- Goal set by the user: research collaborations. `/collaborate` (English and Portuguese) states what the user looks for, what the user contributes, the topics, and what to send. The navigation, home page, study pages, Contact page and closing banner link to it.
- No case study about the Afya tool. The user says that Afya does not allow it.
- Clinia: "users" now reads "medical students". The user counts different students.
- Measurement: Vercel Web Analytics (`components/site-analytics.tsx`), only in the production deployment. It sets no cookies. Addresses are sent without search terms. Actions are page views of `/actions/<name>`, because custom events need a paid plan: `cv-pdf`, `cv-docx`, `email`, `linkedin`, `poster-<id>`. Add `data-action` to an element to count it.
- Congresses: `/go/<abstract id>` leads to the study page, and the QR codes in `docs/congress-2027` use these addresses. Study pages show the congress dates and an embargo note, and accept a poster link after the presentation. Dates come from the SCCM and ATS websites.

## Search strategy

Audience: the United States, in US English. Portuguese pages keep `hreflang` alternates.

1. **Name.** One canonical name on every page, and one `Person` entity with a stable `@id`. The About page shows the variants in visible text, and the structured data repeats only those variants. Do not add "Felipe Figueiredo (de) Carvalho": the user does not use that order. The home title and text use "Felipe Figueiredo, MD". "Dr. Felipe Figueiredo" appears once, on the English About page. Write "researcher" and not "anesthesiologist" until the user has that qualification.
2. **Research topics.** One page for each question at `/research/<slug>` (15 pages). Titles use the terms that clinicians search for. Each page has the exact output title, its status, and published evidence with DOI links.
3. **Article.** `/blog/inhaled-vs-iv-sedation-icu` covers the topic of the ATS 2027 poster. It uses published work by other groups only.
4. **Technical.** Unique title and description for each page, breadcrumbs, `BlogPosting` and `ProfilePage` data, a sitemap with 34 URLs, a descriptive portrait file name, and a redirect from the old portrait address.

No page contains hidden text or repeated keyword lists. Position in search results depends on indexing and on external links, so no position is claimed.

### Steps outside this repository

1. Merge and deploy.
2. Verify `felipef.com` as a domain property in Google Search Console and submit `https://www.felipef.com/sitemap.xml`.
3. Link to `https://www.felipef.com` from LinkedIn, GitHub, ORCID and Google Scholar. Use the same full name on each. The site already links to all four from `siteProfile.links`.
4. Change the homepage of the GitHub repository to `https://www.felipef.com`.
5. After each congress, add the abstract DOI to the output record.

## Open points

- The propofol abstract (SCCM 2027) has no byline in the CV. The site shows none.
- The DOI of the abstract in Circulation comes from the CV. The network policy of this environment blocked its verification.
- Trial figures in the study pages and the article come from PubMed abstracts. The US regulatory status comes from releases by Sedana Medical, and the INSPiRE-ICU results come from a conference abstract. Review that section after April 16, 2027.
- The study pages and the article speak in the first person. The user must read them before publication.
- Clinia is called open source, as in the CV. Its repository had no license file in October 2026.
- `app/editorial.css`, `components/inquiry-graphic.tsx` and `components/section-heading.tsx` are not used.

## Verification

- TypeScript check and production build: pass.
- Playwright: 33 tests pass. They cover status codes, axe checks on 19 routes (390 and 1440 px, light and dark), all internal links, unique titles and descriptions, structured data, name variants, and the absence of superseded statements.
- A separate axe run covered all 35 pages that existed before the removal of the two studies, light at 1440 px and dark at 390 px. It found one heading-order error on the two CV pages. The error is corrected.
- One test failed intermittently because it clicked the language link before the previous navigation ended. The test now waits for that navigation, and 40 of 40 repeats pass.
- Screens were inspected at 320, 390, 768, 1024 and 1440 px, and in print for the CV page.
- Not tested: Safari, Firefox, screen readers, and field performance.
