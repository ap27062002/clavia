---
slice: slice.legal-document-word-view-loop3-page-cut
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-loop3-page-cut
made_at: 2026-11-17T12:00:00Z
status: draft
slice_kind: bug
---

# Today: the Word view's page cut leaves footnotes on the wrong page and never breaks a table row

The code was read on origin/main (7d1cf1e2); the quotes are on the branch `fix/preview-loop3-footnotes-tall-rows`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A bug hunt (loop round 3) drew crafted
files and public templates (World Bank, Canada IPP, UK model forms) in the view:

| gap | what main does |
|---|---|
| footnotes | docx-preview draws a page's footnotes as one list after its body; when the view cut that page, the list stayed on the first part: s4, s5, s7 put 29 to 37 notes on one page 2,183 to 4,596px tall, and a reference on a later part had its note pages away |
| rows | a page was cut only between top-level blocks and between table rows: a row taller than a page (nested tables, a tall cell, a content box made of one outer table, a long w:cantSplit row) drew as one page up to 6,117px tall, and a row Word breaks across pages moved whole, leaving the page before part empty (World Bank templates 4 to 10 over-tall pages each, ca-ipp 9) |
| columns | a table cut between rows laid each part out on its own, so its columns changed width from page to page (n15-longtable: 191/215/192px, then 200/200/200px, each part a line taller and over its paper) |
| note numbers | with numbering restarting each page (w:numRestart eachPage), a note's own number was written before the cut, so after one it no longer matched its reference |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawn pages differ | t.01 to t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/paginate.ts | n/a | n/a | yes | measures the drawn pages in a hidden frame with no script and cuts those that run past their foot |
| fe:clavia/shared/docxView/drawnMarks.ts | n/a | n/a | yes | numbers footnote references on from page to page, and each page's list |
| fe:clavia/shared/docxView/noteMarks.ts | n/a | n/a | yes | fills each note's own mark with its number |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `renderSections` appends `renderNotes(this.currentFootnoteIds, ...)` after a page's articles, one `ol`; `parseTableRowProperties` reads w:tblHeader but not w:cantSplit |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each footnote is counted in the room of the page its reference lands on, by its paragraphs; a paragraph stays when it and its note's first paragraph fit, the rest going on to the next page ahead of that page's own (shown without a number again); notes left past the last page go on pages of notes alone; endnotes go to the last part. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/paginate.ts "export function planPages(units: Unit[], limit: number, noteGap = 0): Plan {" | yes |
| t.02 | A row is broken between its cells' blocks where the page ends, as Word breaks a row: one set not to break (w:cantSplit, read from the file) only when it is taller than a page; a nested table across the line is cut between its rows, or inside a row in turn. Rows with a cell merged down are not broken. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/paginate.ts "export function splitRow(tr: HTMLElement, y: number, boxes: Map<Element, Box>): HTMLElement {" | yes |
| t.03 | A table that is cut keeps the column widths it was measured with (fixed), on every page it runs onto, when it fits up to the page's edge; a table laid out wider than that, with no picture, is set to the file's own grid and measured again before it is cut; else it is left to lay itself out. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/paginate.ts "export function freezeColumns(table: HTMLElement, { width, cols }: Columns): void {" | yes |
| t.04 | Each note's own number is written again after the cut, as its reference shows it: a note carried on keeps its reference's number, the rest of a note shows none. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/drawnMarks.ts "function numberNotes(list: Element, waiting: string[], own: string[]): string[] {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the cut is done in the measuring frame on the drawn tree | 0 |
| used-by | grep for `splitPage`, `planBreaks`, `numberFootnotes` and `section > ol` in app/src | 3 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | `fillNoteMarks` (noteMarks.ts) numbers notes before the cut and reads `ol[start]`; the numbers move with the notes, the list's start is set again after the cut | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the gaps above were drawn. The rule says "drawn as Word draws it" and its proofs draw no file whose cut
  page holds footnotes or whose table row is taller than a page. Written down as
  f.2026-11-17-word-view-loop3-page-cut-missed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
