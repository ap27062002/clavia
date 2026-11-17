---
slice: slice.legal-document-word-view-loop3-rtl-columns-objects
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-word-view-loop3-rtl-columns-objects
made_at: 2026-11-17T12:00:00Z
status: draft
slice_kind: bug
---

# Today: the Word view puts right-to-left text on the wrong side, drops column breaks, page borders, line numbers and embedded objects, and draws charts blank with no note

The code was read on origin/main (7d1cf1e2); the quotes are on the branch `fix/preview-loop3-rtl-columns-objects`.

## 1. The ask
> The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

(Vinay Khatri, 2026-11-14, pm:request-2026-11-14-word-view-fidelity.md.) A bug hunt (loop round 3) drew crafted
files, one Word feature each, in the view and compared them with what Word draws:

| gap | what main does |
|---|---|
| right to left | in a w:bidi paragraph Word reads w:jc as logical ("left" is the start, the RIGHT edge); docx-preview turns it into a physical side, so Arabic and Hebrew set "left" were drawn at the left edge. A table with w:bidiVisual was drawn with its first column at the left. A display equation (m:oMathPara) was drawn at the paragraph's left, not centred |
| columns and sections | a column break (w:br w:type="column") was dropped: the words after it ran on in the same column. Page borders (w:pgBorders) and line numbers (w:lnNumType, used on pleadings) were not drawn |
| objects | an embedded object (w:object, a spreadsheet's picture) was dropped, leaving a gap between the words around it. A chart or SmartArt was drawn as an empty box and the "may not match" note stayed away, though its words were missing |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | part-4-requests/legal-document/edit-in-place.md | reads | "drawn as Word draws it": every gap is a way the drawing differs | t.01 to t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/docxView/render.ts | n/a | n/a | yes | the order of the passes around docx-preview, the text check and the page cut |
| fe:clavia/shared/docxView/drawnMarks.ts | n/a | n/a | yes | `sectionsOfPages`: which section each cut page belongs to, from the section marks |
| fe:clavia/shared/docxText.ts | n/a | n/a | yes | the file's text for the may-not-match check; charts' and SmartArt's parts are not read |
| docx-preview 0.4.1 dist | n/a | n/a | yes | `valueOfJc` maps left/start to left and right/end to right; `parseTableProperties` reads no bidiVisual; `renderBreak` draws only a line break; `parseSectionProperties` parses pgBorders but nothing draws them and reads no lnNumType; `parseRun` has no case for w:object; an m:oMathPara is a bare span; a chart or diagram graphic is drawn as an empty box |

## 4. What the code does now (on the branch)
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A right-to-left paragraph aligned to a side is aligned to its start or end; a w:bidiVisual table is drawn right to left with its cells' words in their own direction; a display equation sits on its own line at its m:jc, centred by default. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/bidiLayout.ts "export function alignBidiParagraphs(parsed: unknown): number {" | yes |
| t.02 | A column break starts the next column; each page draws its section's page border; each body line is numbered in the left margin as its section's w:lnNumType says (count by, start, restart), leaving out tables and paragraphs that turn numbers off. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/lineNumbers.ts "export async function drawLineNumbers(" | yes |
| t.03 | An embedded object is drawn as its preview picture; a chart's or SmartArt's words are counted by the text check, so the note shows where they are missing. | legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | fe:clavia/shared/docxView/wordObjects.ts "export function oleObjectPictures(xml: string, drawable" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the view stores nothing; the body docx-preview reads is changed in memory only for drawing | 0 |
| used-by | grep for `renderDocxToHtml`, `withFallbacksOnly` and `sectionsOfPages` in app/src | 3 |
| history | the view writes no history row | 0 |
| timer | none | 0 |
| shared-code | `withFallbacksOnly` (docxText.ts) is now exported for wordObjects.ts; its behaviour is unchanged | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the gaps above were drawn. The rule says "drawn as Word draws it" and its proofs draw no file
  with right-to-left text, columns with a break, page borders, line numbers, an embedded object or a chart.
  Written down as F-2026-11-17-782107 (prd-work/findings/part-4-requests.md); what the fix leaves is F-2026-11-17-810123.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
