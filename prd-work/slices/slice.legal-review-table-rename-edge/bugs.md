---
id: bugs.legal-review-table-rename-edge
slice: slice.legal-review-table-rename-edge
---

# Bugs found during slice.legal-review-table-rename-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.rename-comment-names-an-old-rule | S1 | The doc comment above `renameReviewTable` cites `legal-review-table.r.table-name-100-characters`, a rule id the book no longer has; the rule it means is `legal-review-table.r.table-name-100-characters-empty-name` | fe:data/reviewTables.ts "an empty name keeps the old one (legal-review-table.r.table-name-100-characters)" | code | book is right: legal-review-table.r.table-name-100-characters-empty-name | n/a | n/a |

## Hunt for brothers
No hunt: this gap row is the build loop's own, not a person's report, so the line already caught it itself
(`bugs.py` "a bug the line caught itself starts no hunt"). The brother found by reading: the comment is the only
place in `app/src` that names the old id — `grep -rn "table-name-100-characters\b" app/src` returns this one line and
no other, so no second citation of the retired rule is left to fix.
