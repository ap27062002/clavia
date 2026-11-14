---
finder: scale
slice: slice.legal-repository-field-highlight
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The PDF page search has no page cap: when a click's target sentence is not found on an earlier page, `PdfView`'s effect calls `pdf.getPage(n)` then `pg.getTextContent()`, awaited one page at a time, for every page up to `pdf.numPages`, before it gives up. A long signed contract (100-300+ pages is realistic for the Repository's SOWs and MSAs) with a field whose sentence cannot be matched (code.4, code.5) pays the cost of reading and text-extracting the WHOLE file on every such click, not once per document but once per click that misses. | this is a read cost a plain build would not notice from the rule text alone ("scroll it into view") — the rule's own example sentence sits on page 7 of an unstated-length file, so nothing in the book flags the unbounded, per-click, per-page cost of the miss path | fe:app/src/components/FileViewer.tsx "for (let n = 1; n <= pdf.numPages; n += 1) {" · fe:app/src/components/FileViewer.tsx "// the viewer only renders the page on screen, so a 150-page file's other 149 pages are read through pdf.js's own text content, not the DOM" |
| scale.2 | `DocxView` draws the whole document at once (`breakPages: true`, no per-page render boundary), so every click's `applyHighlightToContainer` walks a `TreeWalker` over EVERY text node of the ENTIRE document, not one page — there is no cap on nodes visited, and it reruns in full on every click, including a click that clears the previous highlight before applying the new one. A long `.docx` MSA with many clauses and many custom fields means every single field click re-scans the full document's text a second time (clear, then re-apply). | the rule's own cost model is "search the file", which the book never scopes to "one page at a time" for DOCX the way the PDF path at least bounds itself to pages up to a miss; for DOCX there is no page bound at all, so the per-click cost scales with the WHOLE document's size on every click, pass or miss | fe:app/src/components/FileViewer.tsx "breakPages: true," · fe:app/src/lib/textHighlight.ts "const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)" |

`limits.md` (from `find_limits.py`) confirms 0 numeric read-limit lines in the one file `today.md`
section 3 cites (the backend automation); it did not look at the UI files `rules-in-code.md` lists
(`textHighlight.ts`, `FileViewer.tsx`), which is where the only scale-relevant loop (scale.1) lives.
No backend read limit (a 500/1000-row cap) applies to this change: the highlight reads only the one
document already open, and the server-side `closeTo` call runs once per field at Get time, not in a
loop this slice touches.
