---
slice: slice.legal-document-word-view-loop2-lists-tabs
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-loop2-lists-tabs
made_at: 2026-11-14T22:30:00Z
status: draft
slice_kind: bug
---

# Today: the Word view warns falsely on text boxes, numbers some lists unlike Word, and lets words after a tab run off the page

The code was read on origin/main (38e41664); the quotes are on the branch `fix/preview-loop2-lists-tabs-banner`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A bug hunt drew crafted files and public
contracts (World Bank procurement templates, NIH CRADA models) in the view:

| gap | what main does |
|---|---|
| text check | a text box is written twice (mc:Choice, Word's shape, and mc:Fallback, an older copy); docx-preview draws only the Fallback, the check counted both: "may not match" on all four World Bank templates and the crafted s7 |
| list numbers | a legal level (w:isLgl) drew its own number in its own format ("1.1.a" for "1.1.1"); w:lvlRestart was not read ("(a)" again where Word goes on); a whole w:lvl in a list's w:lvlOverride was not read ("Article 1" for "Part A:") |
| tab words | words after the last tab of a short line were placed in a box held to one line (white-space: pre): "IC estimates that<tab><tab> person-years of effort …" ran 151px off the page; the underlined tabs drew no line |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawing differs | t.01 to t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxText.ts | n/a | n/a | yes | the file's text for the may-not-match check |
| fe:clavia/shared/docxBullets.ts | n/a | n/a | yes | each numbered level's ::before formats |
| fe:clavia/shared/docxView/numberCounters.ts | n/a | n/a | yes | list counters, starts and resets |
| fe:clavia/shared/docxView/tabStops.ts | n/a | n/a | yes | tab stops on the drawn page |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `checkAlternateContent` returns the Choice only for a supported namespace, and the list is empty, so the Fallback is always drawn; `parseNumberingLevel` reads no lvlRestart and the numbering part reads no lvlOverride |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The text check reads only each mc:AlternateContent's mc:Fallback, as docx-preview draws it. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxText.ts "function withFallbacksOnly(body: string): string {" | yes |
| t.02 | A legal level draws every number it shows, its own too, in plain numbers, keeping a format already in Arabic numbers (decimalZero "1.01"); a level's w:lvlRestart decides which paragraphs restart it; a whole level in a list's w:lvlOverride is that list's level. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/numberCounters.ts "export function foldLevelOverrides(numberingXml: string): string {" | yes |
| t.03 | Words after a left stop that ends a short line flow from the stop and wrap at the margin; underlined tabs draw their line. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/tabStops.ts "function flowTail(" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the numbering part is changed in memory only for drawing | 0 |
| used-by | grep for `docxBodyText`, `fixNumberCss`, `deeperResetCss` and `layoutTabs` in app/src | 4 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | DocxPreview.tsx (the older pane) uses docxBodyText too and gets the same text check | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the three gaps above were drawn. The rule says "drawn as Word draws it" and its proofs draw no file
  with a text box, these list settings or a tab line longer than the page. Written down as
  f.2026-11-14-word-view-loop2-lists-tabs-missed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
