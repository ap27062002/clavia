---
slice: slice.legal-document-word-view-page-layout
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-page-layout
made_at: 2026-11-14T20:30:00Z
status: draft
slice_kind: bug
---

# Today: the Word view lays some pages out unlike Word: paragraph spacing, merged cells, columns, sections, even headers

The code was read on origin/main (d0981057); the quotes are on the branch `fix/preview-loop1-layout`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) Loop round one drew 33 files (public
contracts and crafted ones) in the view and in Microsoft's Word viewer, page by page:

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.spacing-and-merged-cells | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | "at least" spacing set on a paragraph drawn as size plus height (EU SCC: 26 pages for Word's 21, pages up to 1786px for 1056); a cut inside a merged cell moves every cell of the next page one column left, and leaves the page before almost empty |
| rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.columns-and-sections | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | a page in newspaper columns is never cut (2288px); a "next page" section runs on where no page mark was saved; a sideways section joins the page before, which shows its footer |
| rule-differs:legal-document.edit-in-place.r.the-word-view-numbers-each-page.even-headers-by-number | rule-differs | legal-document.edit-in-place.r.the-word-view-numbers-each-page | even and odd headers chosen by the page's place, not its number |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | seed; "drawn as Word draws it" | t.01, t.02, t.03, t.04 |
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | part-4-requests/legal-document/edit-in-place.md | reads | seed; each page's own number decides its even or odd header | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/atLeastSpacing.ts | n/a | n/a | yes | turns "at least" line heights into floors, in the sheets and the inline styles |
| fe:clavia/shared/docxView/paginate.ts | n/a | n/a | yes | measures the drawn pages in a hidden frame with no script and cuts those that run past their foot |
| fe:clavia/shared/docxView/leadingBreaks.ts | n/a | n/a | yes | turns a paragraph's leading page mark into "page break before" |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `groupByPageBreaks` breaks a page at a saved break, or after the first part of a section whose page size differs; `renderHeaderFooter` takes the even header when "page % 2 == 1" (its place); a cell merged down is drawn once with a rowspan, and a hidden cell stands in each row below |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | "At least" spacing is a floor in any unit, either side of the 100%, on the line height only: a style the browser wrote back in px is read too. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/atLeastSpacing.ts "const MAYBE = (css: string) => css.includes('calc(') && css.includes('100%')" | yes |
| t.02 | A cell merged down rows that fit on a page moves whole; one taller than a page is cut between its rows, and on the next page an empty cell drawn as the merged one (its borders, fill and width) keeps its column, each part with its own row count. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/paginate.ts "export function mergeOrigins(rows: HTMLElement[]): Map<number, StandIn[]> {" | yes |
| t.03 | A page in newspaper columns is measured one column wide and counted as the Nth of that length its columns fill side by side, then cut like any page; only the last part keeps the columns filled one after the other. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/paginate.ts "export function columnFrames(" | yes |
| t.04 | A section Word starts on a new page (any but continuous, or another page size) starts one where the file saved no page mark; a sideways section's leading saved mark is moved like any other, so the page before keeps its own footer; a page left with nothing in it by two breaks is dropped. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/leadingBreaks.ts "export function breakBeforeSections(parsed: unknown): number {" | yes |
| t.05 | With even and odd headers on, every page shows the header and footer of its own number's kind (a section restarting at i begins odd); a section's first page with its own first-page header is left as drawn. | legal-document.edit-in-place.r.the-word-view-numbers-each-page | fe:clavia/shared/docxView/paginate.ts "if (evenAndOdd && pageNumber % 2 === 0) return 'even'" | yes |

## 5. Bug class
Code error: the book says the file is drawn as Word draws it and each page carries its own number; the code laid
these pages out unlike Word. The rules still have no proof row that compares pages with Word's
(f.2026-11-14-word-view-rules-have-no-proof-rows); the step that should have caught it: write-proofs, with a row
that draws named files (columns, merged cells, sideways sections, even and odd headers) and compares them with
Word's viewer page by page. Brothers searched: a browser keeps a plain length's unit (`841.9pt`) and writes only a sum (`calc()`) back in px;
the other passes that read drawn styles (paginate.ts page sizes, render.ts page width) read plain lengths, and
headerImages.ts reads the parsed tree: none found.

## 6. The fix and what it gives
App code only (docxView). The stored file, Download and every backend item are unchanged. Page counts against
Word's viewer (the files with a Word count; the rest in the PR):

| file | Word | before | after |
|---|---|---|---|
| EU SCC controller to processor | 21 | 26 | 22 |
| EU SCC processor to processor (tallest page) | 22 (1056px) | 21 (1786px) | 21 (1244px) |
| NZ procurement policy | 8 | 6 | 7 |
| MSC consolidated schedules | 712 | 693 | 725 |
| Sustainable Warmth MOU | 98 | 105 | 104 |
| DCIA grant funding agreement | 69 | 67 | 71 |
| Template Funding Agreement | 61 | 64 | 66 |
| pages off Word's, 24 files | | 66 | 56 |

Crafted files: c3-tables 11 to 8 (no near-empty page, merged column kept), c2-shapes 1 page of 2288px to 3,
t-land-plain 2 to 3 (S1, sideways S2, S3), c7-sections the right footer on page 1 and odd header on page "i".
Body text identical to before on all 95 files.
