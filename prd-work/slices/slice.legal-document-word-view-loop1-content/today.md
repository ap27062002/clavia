---
slice: slice.legal-document-word-view-loop1-content
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-loop1-content
made_at: 2026-11-14T20:00:00Z
status: draft
slice_kind: bug
---

# Today: the Word view loses words in content controls, counts notes twice, splits run-in headings, and warns wrongly

The code was read on origin/main (d0981057, PRs #614 and #615 merged); the quotes are on the branch
`fix/preview-loop1-content`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A bug hunt drew crafted files (content
controls, fields, notes) and public contracts (NVCA right of first refusal, New Zealand government model contracts)
in the view and in Word's viewer:

| gap | what main does |
|---|---|
| content controls | a w:sdt around a table row, a cell or a cell's paragraphs is skipped by docx-preview with its words: NZ model contracts lose "Insert the business address" and a form's rows; the view says it may not match |
| note references | a reference run with its own w:vertAlign is drawn twice by docx-preview (once thrown away): notes numbered 2, 4, 6 and each note drawn twice at the foot |
| style separator | a heading whose paragraph mark is a style separator (w:specVanish) is drawn as two paragraphs, the second numbered too: NVCA "5.3 Heading. Text" drawn "5.4 Heading" then "5.5 . Text" (25 places) |
| text check | an empty `<w:t xml:space="preserve"/>` is read as the markup up to the next text; an equation's drawn signs are counted on one side only: "may not match" on files drawn right |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawing differs | t.01 to t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/wordMarkup.ts | n/a | n/a | yes | rewrites the body's markup before docx-preview parses it |
| fe:clavia/shared/docxText.ts | n/a | n/a | yes | the file's text for the may-not-match check |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `parseSdt` is called only from the body and a paragraph; `parseTableRow` reads only w:tc, `parseTableCell` only w:p and w:tbl; `renderRun` renders a run's children twice when it has a vertical alignment, and `renderFootnoteReference` counts each call |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every content control is replaced by its content before parsing, in the body, headers, footers and notes; placeholder text stays. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/wordMarkup.ts "export function unwrapContentControls(xml: string): string {" | yes |
| t.02 | A run holding a footnote or endnote reference loses its own w:vertAlign, so it is numbered and drawn once. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/wordMarkup.ts "export function plainNoteRefRuns(xml: string): string {" | yes |
| t.03 | A paragraph whose mark is a style separator is joined with the next paragraph, keeping its own properties and number; nothing is joined across a table, a cell's end or a section break. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/wordMarkup.ts "export function joinStyleSeparators(xml: string): string {" | yes |
| t.04 | The text check reads an empty self-closing w:t as nothing. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxText.ts "(?<!\\/)>" | yes |
| t.05 | Equations are left out of the text check on both sides. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxText.ts "function withoutEquations(body: string): string {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the file is changed in memory only for drawing | 0 |
| used-by | grep for `prepareBodyXml` and `docxBodyText` in app/src | 2 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | drawInPage.ts (the in-page preview) draws with docx-preview's own pass and is not changed | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the four gaps above were drawn. The rule says "drawn as Word draws it" and its proofs draw no form
  with content controls, no note reference with its own superscript and no style separator, so nothing caught them.
  Written down as f.2026-11-14-word-view-loop1-content-missed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
