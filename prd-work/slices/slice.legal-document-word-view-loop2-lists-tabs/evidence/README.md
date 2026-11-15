# Evidence: the Word view, loop round 2, lists, tabs and the may-not-match line

Drawn by `renderDocxToHtml` and `DocxView` in Chromium (the loop 2 harness), before (origin/main 38e41664)
and after (this branch). Each image is before on the left, after on the right.

| file | what to see |
|---|---|
| wb-rfp-db2-banner.jpg | World Bank RFP template: "This preview may not match the file exactly" before; gone after. Same for the RFB works and SBD 2021 templates |
| s7-objects-banner.jpg | crafted file with a text box: the same false line before, none after |
| s2-numbering-p1.jpg | crafted lists: legal (isLgl) levels drew "1.1.a", "1.1.1.i"; after, "1.1.1", "1.1.1.1" as Word (a decimalZero level keeps "1.01") |
| s2-numbering-p2.jpg | a level that never restarts (lvlRestart 0) drew "(a)" again under each section; after "(c)", "(d)", "(e)". A list that replaces its first level (lvlOverride with a whole w:lvl) drew "Article 1"; after "Part A:" |
| nih-crada-p17.jpg, nih-ict-crada-p24.jpg | NIH CRADA: "IC estimates that … person-years of effort …" ran off the page in one line, its underlined tabs drew no line; after, the words wrap at the margin and the tab line is drawn |
| numadv-legal-zero.jpg | review of #623, crafted "Article I / Section 1.01" list: the first push drew "Section 1.1" (isLgl forced decimalZero to decimal); after, "Section 1.01", as Word |
| flowtail-stop-past-edge.jpg | review of #623, case 19: a last stop past the right edge pushed the words to line 2 under "Middle words"; after, the stop is held at the edge and "Middle words" stays on line 1 |
