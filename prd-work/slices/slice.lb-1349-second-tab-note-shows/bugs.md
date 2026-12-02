---
slice: slice.lb-1349-second-tab-note-shows
kind: bugs
---

# Bugs: slice.lb-1349-second-tab-note-shows

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-note-posted-in-another-tab-never-shows | S1 | A note posted in one browser tab of a request never showed in a second tab of the same request, not after bring-to-front, focus or visibilitychange. The page mounts its window-focus and visibilitychange re-read only while an envelope on the request is a pending draft or out, and the second listener it mounts on its own reads only when a read was skipped, so a request with no pending envelope reads nothing when the person looks at it (Atlas LB-1349, QA run 2026-11-28-full, case qa.access.intake-work.second-tab-sees-note) | gap | code | book is right: legal-request.r.the-page-reads-again-when-it-comes-back-into-view; missed by check-today [T5-T8 evidence, the same gap found by the line]: the QA case named only a qa.* case id with no book row behind it, so nothing in the book said when the page reads again on focus with no envelope out; the new rule carries it now, under the book's missing-in-book hunt rather than this slice's | n/a | n/a |
