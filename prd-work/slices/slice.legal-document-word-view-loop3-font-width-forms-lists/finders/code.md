---
finder: code
slice: slice.legal-document-word-view-loop3-font-width-forms-lists
status: done
---

# Hard parts found by reading: code

1. **Where Word's 10pt goes.** Word uses 10pt when w:rPrDefault names no w:sz, whatever Normal says. Writing it into
   the run defaults (not a frame-wide CSS size) keeps every style that sets its own size, and a style that sets none
   inherits 10pt, as in Word. docx-preview writes the default on `.docx span`; hoistRunFontSizes mirrors it onto the
   wrapper, so an empty paragraph's line and a list number get 10pt too.
2. **Which page the frame is scaled from.** The frame is one width for all pages. Sized from the first page, a later
   landscape page overflowed a flex column centred with `align-items: center`, which pushes overflow off BOTH edges,
   where no scroll reaches. Sizing it from the widest page (first push of #770) shrank every portrait page to fit
   one landscape page (MSC schedules: 100% to 78% in a 900px panel). Now the scale comes from the most common page
   width (`measurePageWidths`; a tie goes to the first page), the unscaled frame widens to the widest page when the
   panel has room (`fitFrame`), and otherwise a wider page scrolls sideways inside the frame: `safe center` starts it
   at the left edge, so nothing is cut off. Word keeps the portrait scale too.
3. **Form fields and the text check.** A check box's saved result is empty; Word draws the box from w:ffData. The
   drawn ☒/☐ is new text, so the may-not-match check must add it from the file too (docxBodyText `formFieldsDrawn`),
   only when the body was prepared (`prepared.marked`); the older DocxPreview pane does not pass it. A FORMCHECKBOX
   with no w:ffData (or-mediation) is an empty box. A drop-down's saved result words are replaced, not added to.
4. **numStyleLink before the fold.** The linked levels are copied in before foldLevelOverrides, so a list that
   overrides one level of a linked numbering gets its own copy holding the resolved levels; a level the linking
   numbering defines itself is kept; a link to a style no numbering defines is left as it is.
5. **A list style with no level.** A style's w:numPr with a w:numId and no w:ilvl takes the level whose w:pStyle
   names the style, else level 0. docx-preview does the first and leaves the second undefined (no number). Only the
   second is written in: writing level 0 for a style a level names moved the DSTL template's "1.1.1" headings to
   "1." in the first try. A w:numId of 0 (no list) is left alone. Only styles: no body paragraph in the corpus has
   a w:numId without a w:ilvl, and whether one inherits its style's level was not checked against Word.

No stored shape changes; everything is drawing only.
