---
slice: slice.legal-review-answer-unverify
round: 1
status: done
checked: [legal-review-answer.unverify~legal-review-answer.history.events]
---

# Case review: slice.legal-review-answer-unverify, round 1

Rows checked: 1 — the slice's only row, which is one-way (the history row copies a personal field,
`legal-review-answer.f.verified-by`), and which is also the sample `list_rows.py` names. There are no
other rows to sample: cases.md carries one history row and no ripple, part-way or step-kind row, because
the action's own page says its Ripple and People-part-way sections are None.

Read: `chg.md`, `cases.md`, `hard-parts.md`, `today.md`, and the book rows the change touches
(`prd/part-10-review-tables/legal-review-answer/unverify.md` — its four rules, its three screen-text rows
and its three examples; `prd/part-10-review-tables/legal-review-answer/00-about.md` — sections 2, 3, 8,
11 and 12; `prd/part-10-review-tables/legal-review-table/00-about.md` —
`legal-review-table.r.messages-appear-as-in-intake` and `.r.undo-stays-10-seconds`;
`prd/part-10-review-tables/kinds-legal-review-answer-event.md` — the `removed-the-verification` row;
`prd/screens/part-10-review-tables.md` — `screen.review-cell-card.verified`,
`screen.review-cell-card.verify` and `screen.review-side-panel.tab-history`;
`prd/decisions/dec.2026-10-27.pm-is-the-reference.md` and
`prd/decisions/dec.2026-11-30.answer-history-lives-as-long-as-the-answer.md`).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-answer.unverify~legal-review-answer.history.events | agree | `legal-review-answer.history.events` (00-about.md section 11) still copies the answer's value, Clavia's reading and the two personal fields, and the unverify writes one line of `kind.legal-review-answer-event.removed-the-verification` on the answer, after the person's name (`legal-review-answer.unverify.t.history-removed-the-verification`, section 7 of the action page); the answer's own page (section 12) says the line goes with the answer, its row or its table, so nothing about the copies changes and `cases.md` answers copy | no | fixed |
