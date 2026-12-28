# Congress material, 2027

One QR code for each accepted abstract. Each code opens a short address, `https://www.felipef.com/go/<code>`, which leads to the study page.

| Code | Congress | First author | Abstract |
| --- | --- | --- | --- |
| `inhaled-sedation-ats` | ATS, May 14–19, New Orleans | Figueiredo FC | Inhaled vs intravenous sedation, mortality |
| `remimazolam-soc-sccm` | SCCM, March 14–16, San Diego | Figueiredo FC | Remimazolam vs standard of care |
| `remimazolam-propofol-sccm` | SCCM | not in the CV | Remimazolam vs propofol |
| `vasopressor-sccm` | SCCM | Figueiredo FC | Early vasopressor with fluid restriction |
| `functional-flow-sccm` | SCCM | Figueiredo FC | Functional-flow monitoring and delirium |
| `thermodilution-sccm` | SCCM | Jorqueira ECB | Transpulmonary thermodilution |
| `oxygen-sccm` | SCCM | Rangel da Silva Neto M | Automated vs manual oxygen titration |
| `bariatric-sccm` | SCCM | Pivetta HB | LMWH vs DOACs after bariatric surgery |

## Before printing

1. The codes work only after the site update is live. Scan each printed code once with a phone.
2. Ask the co-authors, and the first author where it is someone else, before you add a code.
3. Read the poster rules of each congress. No rule on QR codes was found for SCCM or ATS.
4. Print the code at 3 cm (1.2 in) or larger, on a white background, with its white border. Use the SVG if the program accepts it.
5. Add a short line next to it, for example: "Question, status, and published evidence".

## Embargo

- SCCM: abstracts are under embargo until March 14, 2027, 7:30 a.m. Pacific Time.
- ATS: abstract content stays unpublished until its presentation.

The study pages report no results before the presentation, and they say so.

## After each presentation

1. Put the final PDF in `public/posters/`.
2. Add `poster: "/posters/<file>.pdf"` to the abstract in `lib/site.ts`. The page then shows the link and removes the embargo note.
3. Update the `format` of the output and its text in `lib/studies.ts`.

To render the codes again: `python scripts/render-congress-qr.py`.
