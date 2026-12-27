// Renders the mortality figure of content/blog/inhaled-vs-iv-sedation-icu.md.
// Output: public/images/inhaled-sedation-mortality.svg (page) and .png (structured data).
// Sources: 10.1001/jama.2025.3169, 10.1001/jama.2026.18471,
// 10.1186/s13054-025-05467-8, 10.1016/j.jclinane.2026.112410.
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";

const rows = [
  { heading: "Single trials" },
  {
    name: "SESAR 2025",
    note: "sevoflurane, ARDS, 90 days",
    measure: "HR",
    estimate: 1.31,
    low: 1.05,
    high: 1.62,
  },
  {
    name: "SAVE-ICU 2026",
    note: "isoflurane strategy, in hospital",
    measure: "RR",
    estimate: 0.98,
    low: 0.84,
    high: 1.14,
  },
  { heading: "Pooled randomized trials" },
  {
    name: "Meta-analysis 2025",
    note: "21 trials, before SAVE-ICU",
    measure: "RR",
    estimate: 1.17,
    low: 1.02,
    high: 1.35,
    pooled: true,
  },
  {
    name: "Umbrella review 2026",
    note: "all agents, with SAVE-ICU",
    measure: "RR",
    estimate: 1.084,
    low: 0.976,
    high: 1.204,
    pooled: true,
  },
  {
    name: "Sevoflurane only",
    note: "same review",
    measure: "RR",
    estimate: 1.173,
    low: 1.013,
    high: 1.359,
    pooled: true,
  },
  {
    name: "Isoflurane only",
    note: "same review",
    measure: "RR",
    estimate: 0.999,
    low: 0.861,
    high: 1.16,
    pooled: true,
  },
];

const ink = "#213c32";
const muted = "#4c5c53";
const accent = "#365d49";
const background = "#e1e7d9";
const [left, right, min, max] = [96, 380, 0.8, 1.7];
const x = (value) =>
  +(
    left +
    (Math.log(value / min) / Math.log(max / min)) * (right - left)
  ).toFixed(1);
const text = (atX, y, size, content, options = "") =>
  `<text x="${atX}" y="${y}" font-size="${size}" ${options}>${content}</text>`;
const halo = `stroke="${background}" stroke-width="7"`;

let y = 122;
const marks = [];
for (const row of rows) {
  if (row.heading) {
    y += 8;
    marks.push(
      text(16, y, 15, row.heading, `font-weight="700" fill="${ink}" ${halo}`),
    );
    y += 26;
    continue;
  }
  const line = y + 34;
  const center = x(row.estimate);
  const range = `${row.low.toFixed(2)}–${row.high.toFixed(2)}`;
  marks.push(
    text(16, y, 15.5, row.name, `font-weight="600" fill="${ink}" ${halo}`),
    text(16, y + 17, 13.5, row.note, `fill="${muted}" ${halo}`),
    text(
      384,
      y,
      15,
      `${row.measure} ${row.estimate.toFixed(2)} (${range})`,
      `text-anchor="end" fill="${ink}" ${halo}`,
    ),
    `<path d="M${x(row.low)} ${line}H${x(row.high)}M${x(row.low)} ${line - 4}v8M${x(row.high)} ${line - 4}v8" stroke="${accent}" stroke-width="2"/>`,
    row.pooled
      ? `<path d="M${center - 7} ${line}l7 -7 7 7 -7 7Z" fill="${accent}" stroke="${background}" stroke-width="2"/>`
      : `<circle cx="${center}" cy="${line}" r="6" fill="${accent}" stroke="${background}" stroke-width="2"/>`,
  );
  y += 64;
}
const axis = y - 14;
const height = axis + 66;
const ticks = [0.8, 1, 1.25, 1.6].map(
  (value) =>
    `<path d="M${x(value)} ${axis}v5" stroke="${muted}"/>` +
    text(
      x(value),
      axis + 20,
      13.5,
      value,
      `text-anchor="middle" fill="${muted}"`,
    ),
);
const summary = rows
  .filter((row) => row.name)
  .map(
    (row) =>
      `${row.name} (${row.note}): ${row.measure} ${row.estimate.toFixed(2)}, ${row.low.toFixed(2)} to ${row.high.toFixed(2)}.`,
  )
  .join(" ");
const width = 480;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${height}" width="${width}" height="${(height * width) / 400}" role="img" aria-labelledby="title desc"><title id="title">Mortality with inhaled compared with intravenous sedation</title><desc id="desc">${summary}</desc><rect width="400" height="${height}" fill="${background}"/><g font-family="'Source Sans 3','Segoe UI',Helvetica,Arial,sans-serif" paint-order="stroke" stroke-linejoin="round">${[
  text(
    16,
    32,
    17.5,
    "Mortality, inhaled vs intravenous sedation",
    `font-weight="700" fill="${ink}"`,
  ),
  text(
    16,
    54,
    13.5,
    "Ratio with 95% confidence interval, log scale.",
    `fill="${muted}"`,
  ),
  text(16, 72, 13.5, "HR = hazard ratio, RR = risk ratio.", `fill="${muted}"`),
  text(
    16,
    90,
    13.5,
    "The two measures are not interchangeable.",
    `fill="${muted}"`,
  ),
  `<path d="M${x(1)} 110V${axis}" stroke="${ink}" stroke-width="1.2" stroke-dasharray="4 4"/>`,
  `<path d="M${left} ${axis}H${right}" stroke="#a9b5a4"/>`,
  ...ticks,
  text(
    x(1) - 10,
    axis + 42,
    13.5,
    "← Favors inhaled",
    `text-anchor="end" fill="${ink}"`,
  ),
  text(x(1) + 10, axis + 42, 13.5, "Favors intravenous →", `fill="${ink}"`),
  ...marks,
].join("")}</g></svg>\n`;

const output = new URL(
  "../public/images/inhaled-sedation-mortality",
  import.meta.url,
).pathname;
await fs.writeFile(`${output}.svg`, svg);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
const page = await browser.newPage({
  viewport: { width, height: Math.floor((height * width) / 400) },
  deviceScaleFactor: 2.5,
});
await page.setContent(`<style>*{margin:0}svg{display:block}</style>${svg}`);
await page.screenshot({ path: `${output}.png` });
await browser.close();
