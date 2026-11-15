---
slice: slice.repository-list-group-rows-3
bug: bug.repository-group-rows-not-as-designed
finder: finder-thing
angle: by thing
kind_of_miss: a screen look QA checks against the design was built from words and the prototype, never measured beside the design
---

| place | why it may be the same miss |
|---|---|
| legal-repository-document.r.one-level-of-grouping | the rows under a header are only "indented under it" in words (pm:request-2026-11-12-repository.md "each followed by its documents, indented under it."); the indent size and the dividers under the header and between its rows, which QA sent back on LB-853, are written nowhere in the book, so a build can only follow the words and the prototype |
| legal-repository-document.r.a-group-header-says-its-name-and-count | the bug's own rule: chevron, picture and semibold come from pm:answers.md "a building before each counterparty group and layers before each type group" (LB-853, "the design's pictures"), but header height, chevron shade, picture size and colour are not written, so each fix round matched words, not the design |
| legal-repository-document.r.the-group-button-shows-it-is-on | the same QA-look kind (LB-851, LB-852): pm:answers.md "yes, match the design" for the stack picture and filled light button; QA already sent the first picture back as "a three-layer pile", and fill shade, box size and tooltip delay are left to the builder's eye |
| legal-repository-document.r.status-and-source-show-their-icon | Status marks are "as the design" (q.legal-repository-document-status-marks-follow-the-design, LB-854); sizes and exact green/grey/red are in words only, and the cell and document icons point at a §7.3 table the page says cannot be quoted (K47) |
| legal-repository-document.r.several-counterparty-names-on-the-list | the " +N" look in the Counterparty cell is fixed only by request words; nothing says the weight, colour or spacing of "+N" against the design |
| legal-repository-document.r.nine-document-fields-in-order | the details page's field lines ("label on the left, value on the right", each name its own line with ×) are from request words; label width, spacing and the "Add counterparty" link look are never measured against the design |
| legal-repository-document.r.cut-text-shows-in-full-on-hover | the cut and hover are in words; whether the hover is the app's own tooltip (as the Group button rule now demands) or the browser title is not said, the same gap QA found on LB-852 |
| legal-repository-import.r.progress-is-one-card-per-batch | the floating upload card's look (Clavia icon, Cancel on the title line, bar, spinning mark) comes from pm:request-2026-11-15-repository-upload-corner.md words alone; card size, corner offset and bar colour are left to the build |
| legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top | the "In process" marker after the name is request words only ("marker; the other cells stay blank."); its look as a pill or plain text is not pinned to the design |
| legal-request.r.every-wait-shows-the-working-card | the working card's look (quill, steps pending/turning/ticked, red step with Try again) is decided from pm:answers.md "1> all" plus proto:src/working-card.js, i.e. prototype plus words, never the design measured side by side |
| legal-request.r.the-requester-sees-chips-and-a-signing-line | the requester's chips and signing line come from pm:answers.md "chips for Out for signature and Signed, plus a signing line" with no colour, mark or placement written; the build follows words |
| legal-request.r.the-app-carries-the-prototypes-signing-surface | the signing surface's look is pinned to "the senior lead's artifact" and §10 of the spec by pointer, not restated, so each screen's look depends on someone measuring against that artifact |
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | the signed card's look is from pm:answers.md "the panel shows a card: the document is signed, who signed it, and where the final copy now lives"; no design measure for the card exists in the book |
| canvas.r.on-a-narrow-window-it-covers-the-conversation | widths (1000 px, 360 px floor, 70%) are read from fe:clavia/clavia.css, i.e. from the code itself, and LB-525 asked for a different look; nothing ties them to the design |
| obj-lb-playbook-clause.r.the-sheet-counts-its-clauses | the sheet bar's count and match marks are read only from fe:clavia/playbooks/PlaybookView.tsx; how a mark looks is never compared to the design |
