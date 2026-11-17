---
finder: code
slice: slice.legal-document-word-view-loop3-page-cut
status: done
---

# Hard parts found by reading: code

1. **Which note is whose.** docx-preview draws a page's footnotes as one list after its body, in the order
   it met the references, and numbers each page from 1. Our footnote mark (`_lbxn`, wordMarkup.ts) sits
   before each reference in the body, so the k-th mark is the k-th note. When marks and notes are not as
   many (a reference in a header), the notes stay where they were drawn.
2. **Room for the notes.** A note takes room on its reference's page, with the list's own spacing once.
   A paragraph stays when it and its first note's first paragraph fit; the note's other paragraphs go on
   to the next page ahead of that page's own notes, as Word continues a footnote. A page carried more
   notes than it holds still shows one paragraph of them, so they end; notes left past the last body
   page go on pages of notes alone.
3. **Numbers after the move.** Notes are numbered on from page to page after the cut (drawnMarks.ts
   `numberFootnotes`). A note carried on heads the next page's list, so that list starts as many numbers
   earlier (`data-lbx-carried`); a continued note shows no number again.
4. **Breaking a row.** Word breaks a row across pages unless it is set not to (w:cantSplit), and breaks
   even such a row when it is taller than a page. docx-preview does not read w:cantSplit, so it is read
   from document.xml as w:tblHeader is (row order; every row kept whole when the rows do not line up).
   A row is broken between the blocks of its cells: each cell's blocks reaching past the line go, whole,
   to a copy of the row (its cells drawn as they are); a nested table across the line is cut between its
   rows, or inside its row in turn. Rows with merged cells are not broken (the merge code cuts those).
5. **A table's parts keep its columns.** Laid out alone, a part of a table chooses new column widths from
   the rows it holds (wb-sbd2021: a part 1,162px wide on a 612px page, because a cell's run of spaces
   widened its column). A table that is cut is set to the column widths it was measured with, fixed,
   but only when it fits up to the page's edge: frozen wider, every part is clipped. A table laid out
   wider than that, with no picture in it, is set to the file's own grid (its colgroup) and its page
   measured again before the cut.
6. **Note numbers.** fillNoteMarks writes each note's number before the cut; with numbering restarting
   each page it must be written again after (each number now in its own box, `data-lbx-note-number`).

No stored shape changes; everything is drawing only. What is left is in
`f.2026-11-17-word-view-loop3-page-cut-missed` (prd-work/findings/part-4-requests.md).
