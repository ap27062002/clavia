---
slice: slice.legal-document-word-view-page-breaks
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-page-breaks
made_at: 2026-11-14T16:30:00Z
status: draft
slice_kind: bug
---

# Today: the Word view draws one long page where the file saved no page break, and no header logo or watermark

The code was read on origin/main a7cdc1d6.

## 1. The ask
> docx-preview 0.4.1 only breaks pages at breaks Word saved (w:lastRenderedPageBreak, explicit breaks, section
> breaks). When missing/stale, a page grows (Template_Lease: 41 Word pages vs 1 ours; Funding Agreement 61 vs 7;
> MSC schedules 712 vs 131), so "Page X of Y" totals and page numbers are wrong. Header logos and "DRAFT"
> watermarks are missing (sustainable-warmth-mou, Template_Funding_Agreement).

(Vinay Khatri, 2026-11-14, from the comparison of 14 public contracts drawn by the view and by Word.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.the-word-view-numbers-each-page.page-count-without-saved-breaks | rule-differs | legal-document.edit-in-place.r.the-word-view-numbers-each-page | a file saved without Word's page marks is drawn as a few very long pages, so each page's number and the page count are those of the long pages |
| rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.header-pictures-and-watermarks | rule-differs | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | a header's floating logo is floated to the left whatever its place, inside the header's flow; a WordArt watermark is drawn as an empty shape |

Seeds: legal-document.edit-in-place.r.the-word-view-numbers-each-page and
legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | part-4-requests/legal-document/edit-in-place.md | reads | seed; "that page's own number … the page count where it asks for the number of pages": right only when the drawn pages are Word's | t.01, t.02 |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | seed; "drawn as Word draws it" | t.03, t.04 |
| screen.request-page.version-docx | screens/part-4-requests.md | reads | names what the drawn file shows; kept as written | t.01, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | draws the file with docx-preview into a staging tree, finishes it, serializes it into the frame's srcdoc |
| fe:clavia/shared/docxView/drawnMarks.ts | n/a | n/a | yes | numbers each drawn page (PR #606): right for the pages it is given |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `splitBySection` ends a page only at `isPageBreakElement`; `parseDrawingWrapper` floats an anchored picture left unless its align says right; `parseVmlElement` keeps a shape's style and fill but not its `v:textpath`; `renderVmlElement` sizes the svg from `getBBox` in a later frame |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A page ends only where the file saved a break; a file without Word's page marks draws as a few pages, each as long as its words (Template Lease: 1 page, Word 41). | legal-document.edit-in-place.r.the-word-view-numbers-each-page | docx-preview 0.4.1 "isPageBreakElement" | no |
| t.02 | The page count written in a footer ("Page 3 of 56") counts the drawn pages, so it is wrong with them (Short Form Contract: "of 56", Word 76). | legal-document.edit-in-place.r.the-word-view-numbers-each-page | fe:clavia/shared/docxView/drawnMarks.ts "else if (kind === 'NUMPAGES') value = formatPageNumber(pages.length, format)" | no |
| t.03 | A header's floating picture with an offset is floated left inside the header's flow: the DCMS logo of the Template Funding Agreement sits at the left, and the header grows and pushes the body down. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | docx-preview 0.4.1 "result.cssStyle[\"float\"] = posX.align;" | no |
| t.04 | A header's WordArt watermark ("DRAFT" in the Sustainable Warmth MOU and the DCIA grant agreement) is drawn as an empty shape: no words. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | docx-preview 0.4.1 "case \"shape\":" | no |

## 5. Bug class
Code error: the book says each page carries its own number and the page count, and that the file is drawn as Word
draws it; the code drew docx-preview's pages, which are Word's only where the file saved its breaks. The book had
written the limit down (f.2026-11-14-the-word-view-cannot-lay-out-pages-itself) but no proof compared page counts
with Word's on files without saved breaks. The step that should have caught it: write-proofs, with a proof row
for legal-document.edit-in-place.r.the-word-view-numbers-each-page on a file saved with no page marks.

## 6. The fix and what it gives
The fix touches app/src only. `fe:clavia/shared/docxView/paginate.ts` lays the drawn pages out once in a hidden
frame of the app's (sandboxed with no script, the viewer's CSP), cuts each page that runs past its foot between
paragraphs and table rows (heading rows repeated, keep-with-next kept), repeats the header and footer, and the
page numbers of PR #606 are written after. `fe:clavia/shared/docxView/headerImages.ts` places a header's floating
pictures where Word does and draws its watermark faded behind the page. Approximate, not Word's layout engine
(f.2026-11-14-the-word-view-cannot-lay-out-pages-itself).

Page counts against Word, the 14 public contracts (fidword comparison, 2026-11-14):

| file | Word | before | after |
|---|---|---|---|
| Mainstream supplemental funding agreement | 70 | 67 | 70 |
| Bonterms Cloud playbook | 3 | 1 | 3 |
| Collaboration Agreement | 36 | 27 | 38 |
| DCIA grant funding agreement | 69 | 51 | 67 |
| DSTL template | 18 | 15 | 20 |
| Fast-track model agreement | 17 | 17 | 17 |
| MSC consolidated schedules | 712 | 131 | 695 |
| First Homes s106 | 11 | 6 | 12 |
| Short Form Contract | 76 | 56 | 82 |
| Template Funding Agreement | 61 | 7 | 71 |
| Template Lease | 41 | 1 | 54 |
| Template Services Agreement | 60 | 8 | 65 |
| UKSA low value GFA | 23 | 7 | 21 |
| Sustainable Warmth MOU | 98 | 66 | 106 |
| pages off Word's, all 14 | | 835 | 68 |
