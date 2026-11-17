---
finder: code
slice: slice.legal-document-word-view-loop3-rtl-columns-objects
status: done
---

# Hard parts found by reading: code

1. **jc is logical in a right-to-left paragraph.** Word reads "left" as the paragraph's start. docx-preview has
   already turned it into `text-align: left` when the tree is parsed, so the fix rewrites the side to CSS
   `start`/`end` on the parsed paragraph, reading the direction and the side from its style chain too.
   The file's own paragraph defaults (w:docDefaults, docx-preview's style with no id) count as the end of the
   chain: a whole document set right to left there (review of #769).
2. **A w:bidiVisual table.** docx-preview reads no bidiVisual but does read w:bidi as `direction: rtl`, so the
   body handed to it says w:bidi. The cells must keep their own words' direction, or English cells would align
   right: one frame rule puts the table's direct cells back to `ltr`.
3. **A column break inside a paragraph.** CSS can break a column only before a block, so the paragraph is cut at
   the break: the rest is a copy of the paragraph (marked as a continuation, no second indent or number) that
   starts with `break-before: column`. A page's columns take one break fewer than they are: one more would make
   a column past the page's right edge, clipped with its words (review of #769, r02b bilingual contract), so the
   rest of a break in the last column starts a new page (a copy of the page with its header and footer), as in
   Word. In a section of one column the break is a page break on the parsed tree, as in Word. A break in a
   table cell is left out. The page cut measures columns as one long column, so a page whose words between
   breaks overrun a column (CSS columns are even; Word carries them on) would be drawn up to twice the paper
   and never cut: the pages are laid out once more (only for a file with column breaks) and, if any column
   block is taller than its page's room, the file is drawn as before, its breaks left out (second review of
   #769: r02d, r02f). A page made at a break takes its references' footnotes with it.
4. **Unequal columns (w:equalWidth="0").** CSS columns are always equal. Left as they are (findings).
5. **A page border measured from the text** goes round the header and the footer too, as Word draws it, unless
   settings.xml says w:bordersDoNotSurroundHeader / Footer (review of #769: the box struck through the footer).
   **Which section a cut page belongs to.** Page borders and line numbers go by section, and the pages are cut
   after drawing. Both are drawn after the cut, while the section marks are still there (`sectionsOfPages`),
   and the sections are read from the body in the same order as `sectionsPass`, skipping a w:sectPrChange.
6. **Line numbers need a layout.** A line exists only once the page is laid out, and the viewer's frame runs no
   script. The cut pages are laid out once more in a hidden frame of ours, only for a file that numbers lines;
   each body paragraph's text boxes are grouped into lines and each number is written onto its page. Word
   stores the first number less one (w:start="0" is 1). Tables, headers, footers and notes are not numbered;
   w:suppressLineNumbers (own or style) is marked in the body before parsing and read back on the page.
7. **An embedded object.** docx-preview drops w:object whole. Its v:imagedata is handed over as an inline
   DrawingML picture at the v:shape's size (or w:dxaOrig/w:dyaOrig), only when the body's relationship leads to a
   picture a browser draws: a Windows metafile (WMF, EMF: every Equation 3.0 object) would draw a broken box.
   It is never wider than the narrowest section's text, keeping its shape (a picture past the edge is clipped).
8. **Charts and SmartArt.** Not drawn. Their words (chart title, cached labels; SmartArt data text) are read
   from their parts through the body's relationships and make the check differ, so the "may not match" note
   shows. One kept only in an mc:Choice beside a drawn Fallback picture is not counted.
9. **A display equation** is docx-preview's bare <span> around a <math>: found from each <math>, so one inside a
   tracked change, a link or a table cell counts too, and each keeps its own m:jc (review of #769).

No stored shape changes; everything is drawing only. Known gaps left open are in the findings
F-2026-11-17-810123 (prd-work/findings/part-4-requests.md).
