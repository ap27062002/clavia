---
finder: code
slice: slice.legal-document-word-view-loop2-lists-tabs
status: done
---

# Hard parts found by reading: code

1. **Which copy of a text box is drawn.** docx-preview 0.4.1 supports no `mc:Choice` namespace, so it
   always draws `mc:Fallback` (or nothing). The may-not-match text check must count the same copy, or
   every Word text box is counted twice (`docxText.ts`, `withFallbacksOnly`).
2. **isLgl.** Turns every level to plain Arabic numbers, its own included, but a level already Arabic
   keeps its format: `decimalZero` stays "01" ("Section 1.01").
3. **lvlRestart.** 0 means never restart; n means restart only after a paragraph at a level above n.
   docx-preview resets the next level itself, so a level that must not restart undoes it with
   `counter-set:none` in the same selector, later in the sheet.
4. **A full w:lvl inside lvlOverride.** Each such list gets its own copy of the abstract numbering
   before docx-preview parses it; two lists sharing one abstract stay apart; startOverride still wins.
5. **Words after a tab.** They must wrap back to the indent, so the last left stop becomes the first
   line's indent, capped at the paragraph width (`min(Xpt, 100%)`); words between stops stay on line 1.
   A numbered paragraph keeps the old placement, because its number is drawn first.

No stored shape changes; everything is drawing only. Known gaps left open are in
`f.2026-11-14-word-view-loop2-still-differs`.
