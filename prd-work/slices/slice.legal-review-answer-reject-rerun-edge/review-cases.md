---
slice: slice.legal-review-answer-reject-rerun-edge
round: 1
status: done
checked: [legal-review-answer.reject-rerun~legal-review-answer.history.events]
---

# Case review: slice.legal-review-answer-reject-rerun-edge, round 1

Rows checked: 1. `list_rows.py` found 1 required grid row, the history row
legal-review-answer.reject-rerun~legal-review-answer.history.events, and it is the only row, so it is both
the one-way row and the sample.

Read: `chg.md`, `cases.md`, `hard-parts.md`, `today.md`, and the book rows the change touches
(`prd/part-10-review-tables/legal-review-answer/reject-rerun.md`,
`prd/part-10-review-tables/legal-review-answer/00-about.md` sections 11 and 12,
`prd/decisions/dec.2026-11-30.answer-history-lives-as-long-as-the-answer.md`, and
`prd/decisions/dec.2026-10-27.pm-is-the-reference.md`).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-answer.reject-rerun~legal-review-answer.history.events | holds | the book's own history rule (prd/part-10-review-tables/legal-review-answer/00-about.md, section 11) names the four fields a line copies, and legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading writes that line through legal-review-answer.reject-rerun.t.history-kept; dec.2026-11-30.answer-history-lives-as-long-as-the-answer settles what the line keeps and for how long. This slice changes only the line's words, so the answer `copy` still matches the book, and the one-way door is the book's own, already decided by Hitansh Chandra on 2026-11-30 | no | fixed |
