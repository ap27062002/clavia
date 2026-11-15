---
finder: code
slice: slice.legal-document-word-view-page-layout
status: done
---

# Hard parts found by reading: code

1. **A section that already ends on a page break.** `breakBeforeSections` must not add a second break
   (a blank page: DCIA 10/55/61/68, warmth 40, wb-rfp-db2 154). It runs after `moveLeadingPageBreaks`,
   so it also reads breaks that pass turned into "page break before" (tracked in `movedBreaks`); a
   file's own `w:pageBreakBefore` is left alone.
2. **Page size changes one section late.** docx-preview switches page size only on the section after.
   Where the size changes, the section keeps its own break and the earlier one is dropped, or the
   next section's first page keeps the old orientation (warmth Annex 5, wb-rfb-works Section IV).
3. **Saved marks are not breaks.** Only a real `w:br type=page` counts as the earlier break; a moved
   `w:lastRenderedPageBreak` does not cancel a section's break. A paragraph that ends a section is
   never the earlier break for the next, so an empty section keeps its blank page.
4. **Merged cells and columns.** A cut inside a cell merged down keeps each column in place with a
   stand-in cell; a page in newspaper columns is measured one column wide before it is cut.
5. **Even and odd headers** follow the page's own number, not its place in the drawn list.

No stored shape changes; everything is drawing only. Known gaps left open are in
`f.2026-11-14-word-view-still-differs-after-page-layout`.
