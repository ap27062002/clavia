---
id: bugs.lb-1825-add-from-the-repository-edge
slice: slice.legal-review-row-add-from-the-repository-edge
---

# Bugs found during slice.legal-review-row-add-from-the-repository-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.picker-empty-words-and-left-out-count | S1 | The Add from Repository picker's empty list draws 'No documents match.' rather than the book's "No documents match these filters. Clear a filter to see more.", and a ticked Repository document gone before Add N rows is pressed is skipped silently with no count of what was left out; the book names both | fe:clavia/reviewTables/ReviewTableScreen.tsx "No documents match." | code | book is right: legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | chg.2026-12-03.lb-1825-add-from-the-repository-edge (no page of prd/ changes: both rows keep their text and the code follows them) | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, so the line already caught this itself
(`bugs.py` "a bug the line caught itself starts no hunt"). The one brother found by reading: the same picker's
Add N rows message says only how many documents were added and never what was left out (t.06), which this
ticket's own add path closes; nothing else in `app/src` skips a ticked Repository document.
