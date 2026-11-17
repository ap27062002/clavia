---
slice: slice.legal-document-word-view-loop3-font-width-forms-lists
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-loop3-font-width-forms-lists
made_at: 2026-11-17T12:00:00Z
status: draft
slice_kind: bug
---

# Today: the Word view draws files with no font size at 16px, cuts off landscape pages, leaves out form fields and numbering-style lists

The code was read on origin/main (7d1cf1e2); the quotes are on the branch `fix/preview-loop3-font-width-forms-lists`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A third bug hunt drew public contracts (UK
government Lambert and "Mutual" templates, the UK MSC schedules, Oregon mediation, Canadian IPP) and crafted files in the
view, against Word's own PDF of the same file:

| gap | what main does |
|---|---|
| font size | a file whose run defaults and styles name no size (Word: 10pt) is drawn at the browser's 16px: uk-lambert6, the Mutual templates and ca-ipp wrap far earlier than Word and run to more pages |
| page width | the frame is sized from the FIRST page; a landscape section after a portrait page is cut off on both sides and cannot be scrolled (n16-orient; uk-msc-sched has 5 landscape sections) |
| form fields | docx-preview never reads w:ffData: a legacy check box (FORMCHECKBOX) and drop-down (FORMDROPDOWN) draw nothing (uk-msc-sched 62 boxes, or-mediation, n10-sdt) |
| list numbers | a numbering that takes its levels from a numbering style (w:numStyleLink) draws no number and no indent (n01-legalnum, the UK Short Form Contract's "Audit" list); a paragraph style naming a list with no level (no w:ilvl) draws none either (docx-preview's class reads "docx-num-4-undefined") |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawing differs | t.01 to t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/prepareDocx.ts | n/a | n/a | yes | the file's parts rewritten in memory before docx-preview parses them |
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | the frame's natural width and its styles |
| fe:clavia/shared/docxView/useFitToWidth.ts | n/a | n/a | yes | the frame's scale and width in the panel |
| fe:clavia/shared/docxView/numberCounters.ts | n/a | n/a | yes | the numbering part folded before parsing |
| fe:clavia/shared/docxText.ts | n/a | n/a | yes | the file's text for the may-not-match check |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `parseDefaultStyles` writes no size when rPrDefault has none; `parseRun` keeps fldChar and instrText as field runs and never reads w:ffData; `parseAbstractNumbering` reads numStyleLink into `numberingStyleLink` but takes levels only from the numbering's own w:lvl |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A file whose run defaults name no size gets Word's 10pt (sz 20, szCs 20) in its run defaults before drawing. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/docDefaults.ts "export function withDefaultFontSize(stylesXml: string): string {" | yes |
| t.02 | The frame is scaled from the most common page width (a tie: the first page's), so one landscape section does not shrink the portrait pages; a wider page keeps that scale, the frame widens to it when the panel has room, else it scrolls sideways inside the frame, its left edge reachable (`safe center`). | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/render.ts "export function measureNaturalWidth(staging: HTMLElement): number \| undefined {" | yes |
| t.03 | A legacy check box shows ☒ or ☐ (w:checked, else w:default) and a drop-down its chosen entry; a text field keeps its saved text; the may-not-match check counts them the same way. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/formFields.ts "export function drawFormFields(xml: string): string {" | yes |
| t.04 | A numbering with w:numStyleLink is given the levels of the numbering whose w:styleLink defines that style, before docx-preview parses it; a list style naming a list and no level, and named by no list level's w:pStyle, is at the first level. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/numberCounters.ts "export function resolveStyleLinks(numberingXml: string): string {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; styles, numbering and body are changed in memory only for drawing | 0 |
| used-by | grep for `docxBodyText`, `measureNaturalWidth`, `foldLevelOverrides`, `prepareDocx` in app/src | 4 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | DocxPreview.tsx (the older pane) uses docxBodyText too; it draws no form fields, so it does not pass `formFieldsDrawn` and its check is unchanged | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the four gaps above were drawn. The rule says "drawn as Word draws it" and its proofs draw no file
  with no font size, a landscape section after a portrait one, a legacy form field or a numbering-style list.
  Written down as F-2026-11-17-752729 (prd-work/findings/part-4-requests.md).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
