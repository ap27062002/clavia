---
slice: slice.legal-document-word-view-fidelity-round2
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-fidelity-round2
made_at: 2026-11-14T16:30:00Z
status: draft
slice_kind: bug
---

# Today: the Word view's lines, tabs, lists, notes and first pages differ from Word's own viewer

The code was read on origin/main (1f1097cb, PR #606 merged); the quotes are on the branch
`fix/preview-fidelity-round2`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A tester drew 14 public contracts (gov.uk model
agreements, Bonterms) in the view and in Microsoft's Word viewer, page by page:

| gap | what main does |
|---|---|
| at-least spacing | `w:lineRule="atLeast"` is drawn as the font size PLUS the height (`calc(100% + Npt)`): Fast-track model agreement pages 1.4 to 1.8 times too tall |
| tabs | every tab is one em space: a contents line's page number sits beside its title, a header's centred words sit left, words after "(a)" or a list number do not line up at the indent; `w:ptab` is dropped |
| contents links | contents entries are blue and underlined, as web links |
| footnote marks | the mark inside a footnote (`w:footnoteRef`) is dropped: "[]" under the list's own number |
| first page | a "different first page" section with no first-page footer shows the running footer on its cover |
| number font | a list number is drawn in the frame's serif, not its words' font |
| numbering | a list level shown before any paragraph used it shows start - 1 ("1.15" for Word's "2.15"); `w:startOverride` is ignored; a paragraph restarts only the next level |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawing differs | t.01 to t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | parses with docx-preview, repairs the parsed tree, draws, finishes the drawn pages |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `parseSpacing` "calc(100% + ${line / 20}pt)"; `renderTab` draws " " and measures stops only with `experimental` and a live layout; `renderHeaderFooter` falls back to the default reference; `renderNumbering` resets each level to start - 1 |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | "At least" line spacing is a floor: the larger of a single line and the given height. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/atLeastSpacing.ts "max(1.15em, ${n}pt)" | yes |
| t.02 | Each tab is sent to the stop Word would choose (the paragraph's and its style's stops, the hanging indent, the default stop); a contents line is drawn title, leader, page number; a header's centred and right words are placed at their stops; a list number gets a box to its tab's stop. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/tabStops.ts "export function planTabs(doc: ParsedDocument): TabPlans {" | yes |
| t.03 | Links in contents paragraphs and links to `_Toc` bookmarks are drawn in the paragraph's colour with no underline; the link stays neutralized. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/tocLinks.ts "{color:inherit;text-decoration:none}" | yes |
| t.04 | A footnote's own mark is filled with its number, in the file's footnote format, and the list's own number is hidden. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/noteMarks.ts "export function fillNoteMarks(" | yes |
| t.05 | A "different first page" section with no first-page header or footer shows none on its first page; each kind of reference is inherited on its own. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/headerFooterChoice.ts "if (section.titlePage && !inherited.has('first'))" | yes |
| t.06 | A list number is drawn in its paragraph style's font, or its first words' font and size. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/numberFonts.ts "export function numberFontsFromRuns(" | yes |
| t.08 | A paragraph whose saved page mark comes before any of its words starts its page whole ("page break before"), so a section that opens with one gets its first-page header and footer on its own first page (YC SAFE signature page). | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/leadingBreaks.ts "export function moveLeadingPageBreaks(parsed: unknown): number {" | yes |
| t.07 | A level shown before it was used shows its start; a list's own start override counts; a paragraph restarts every deeper level. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/numberCounters.ts "export function orphanLevels(" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the file is changed in memory only for drawing | 0 |
| used-by | grep for `renderDocxToHtml` in app/src | 1 |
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
- On origin/main the seven gaps above were drawn. The rule says "drawn as Word draws it" and has no proof row
  (f.2026-11-14-word-view-rules-have-no-proof-rows), so nothing caught them: the same book error as
  f.2026-11-14-the-word-view-missed-moves-and-page-numbers. Written down as
  f.2026-11-14-word-view-round-two-found-by-comparison.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
