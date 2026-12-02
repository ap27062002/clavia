---
id: kind.legal-review-cell-status
kind: kinds
title: Statuses of a review-table cell
of: nothing stored as a kind; worked out from legal-review-answer.f.review-state, .f.needs-review, .f.empty-kind and .f.unreadable, and from a cell having no answer yet (Not run)
closed: yes
status: draft
---

# Statuses of a review-table cell

## 1. What the list is
The eight statuses a cell of a review table can be in, as the filter's Cell status field offers them
(kind.legal-review-filter-condition.state-is) and as the Status column of an Excel or CSV export and the
PDF report write them (legal-review-table.export). No record stores the status: it is worked out from the
answer's review state (legal-review-answer.f.review-state: not yet verified, verified or flagged), its
Needs review mark (legal-review-answer.f.needs-review), its empty kind (legal-review-answer.f.empty-kind:
not found or not applicable), whether its file was unreadable (legal-review-answer.f.unreadable), and whether
Clavia has read the cell at all: a cell it has not read is Not run (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run),
added by the request of 2026-12-02 (dec.2026-12-02.a-cell-can-be-not-run).

Needs review is not a fourth review state: a cell that needs review is still Not yet verified
(legal-review-answer.r.needs-review-is-not-a-fourth-state). Flagged takes the place of the Needs review
mark. An Unreadable cell holds no answer and is never reviewed
(legal-review-answer.r.unreadable-cells-are-not-reviewed). A Cell status rule matches a row when any shown
cell has the status (legal-review-view.filter.r.cell-status-matches-row-shown-cell). The table's footer and
review mode count the same answers (23), but by their own words, not by this list; neither counts a Not run cell.

The list is closed: the filter and the export name the same eight. The filter lists them in the order
below; the export's Status names them as Verified, Needs review, Flagged, Not yet verified, Not found, Not
applicable, Unreadable and Not run. Which status an empty answer that a person has verified or flagged shows is not
said: q.legal-review-cell-status-of-a-reviewed-empty-answer. A status is worked out, so it calls no action
and reaches nothing outside the app; its "calls actions" cell names the actions that put a cell in it.
Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-cell-status.needs-review | n/a: worked out; `needs-review` in a filter rule | Needs review — Not yet verified, with Clavia's low-confidence mark (two possible answers included) | planned | n/a: a status calls nothing; legal-review-answer.read, legal-review-answer.reread and legal-review-answer.mark-a-mentioning-answer set the mark; verifying, editing or flagging ends it | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "Not yet verified, Needs review" · pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified." |
| kind.legal-review-cell-status.flagged | n/a: worked out; `flagged` in a filter rule | Flagged — a person thinks the answer is wrong or risky and wants it looked at | planned | n/a: a status calls nothing; legal-review-answer.flag sets it, legal-review-answer.remove-flag and legal-review-answer.verify end it | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "A person thinks it is wrong or risky and wants it looked at." |
| kind.legal-review-cell-status.not-yet-verified | n/a: worked out; `not-yet-verified` in a filter rule | Not yet verified — Clavia read it and no one has checked it | planned | n/a: a status calls nothing; legal-review-answer.read and legal-review-answer.reread write it, and legal-review-answer.unverify, legal-review-answer.remove-flag, legal-review-answer.restore and legal-review-answer.accept-rerun put it back | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "Clavia read it; no one has checked it" |
| kind.legal-review-cell-status.verified | n/a: worked out; `verified` in a filter rule | Verified — a person has checked it against the document | planned | n/a: a status calls nothing; legal-review-answer.verify, legal-review-answer.verify-all, legal-review-answer.verify-all-in-a-column, legal-review-answer.edit, legal-review-answer.choose-an-answer and legal-review-answer.change-from-chat set it | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "A person has checked it against the document" |
| kind.legal-review-cell-status.not-found | n/a: worked out; `not-found` in a filter rule | Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) | planned | n/a: a status calls nothing; legal-review-answer.read or legal-review-answer.reread finds nothing, or a person marks it from the edit field (legal-review-answer.edit) | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "**Not found** — the document doesn't say." |
| kind.legal-review-cell-status.not-applicable | n/a: worked out; `not-applicable` in a filter rule | Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) | planned | n/a: a status calls nothing; legal-review-answer.read or legal-review-answer.reread marks it, or a person marks it from the edit field (legal-review-answer.edit) | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "**Not applicable** — the question doesn't apply to this document" |
| kind.legal-review-cell-status.not-run | n/a: worked out; `not-run` in a filter rule | Not run — Clavia has not read that document for that column, so the cell holds no answer and is not reviewed (legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run); whether a column condition can leave cells Not run is dec.2026-12-02.no-column-conditions-in-this-version | planned | n/a: a status calls nothing; a column added or a reading stopped before it reaches the cell leaves it, and legal-review-answer.read ends it | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**: Clavia has not read that document for that column (for example, a column whose condition is not met)." |
| kind.legal-review-cell-status.unreadable | n/a: worked out; `unreadable` in a filter rule | Unreadable — the row's file gave no text Clavia could read; every cell of the row is Unreadable and none is reviewed | planned | n/a: a status calls nothing; legal-review-answer.read sets it, and a reading of a better copy (legal-review-row.upload-a-better-copy) ends it | n/a: worked out from the answer; it stores no id | no | n/a: a status is not a trigger | pm:request-2026-11-30-review-tables.md "A file Clavia cannot read makes every cell of its row **Unreadable** (13.7). Unreadable cells are not reviewed." · pm:request-2026-11-30-review-tables.md "its **Status** (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable, Unreadable)" |

## 3. Open questions

```question
id: q.legal-review-cell-status-of-a-reviewed-empty-answer
blocks: [kind.legal-review-cell-status.not-found, kind.legal-review-cell-status.not-applicable, legal-review-view.filter.r.cell-status-matches-row-shown-cell, legal-review-table.export.r.excel-csv-document-column-answer-column]
ask: An empty answer (Not found or Not applicable) is reviewed like any other, so a person can verify or flag it. Its cell then has two statuses at once, for example Not found and Verified. Which does a Cell status filter match, and what does the export's Status column say for it?
options: [both: the filter matches it for Not found and for Verified, and the export's Status says Verified (or Flagged) once a person has reviewed it, Not found or Not applicable until then (recommended) | the empty kind wins: it is only Not found or Not applicable, for the filter and the export, whatever its review state | the review state wins: once verified or flagged it is only Verified or Flagged]
recommended: both: the filter matches it for Not found and for Verified, and the export's Status says Verified (or Flagged) once a person has reviewed it, Not found or Not applicable until then
default_if_no_answer: both: the filter matches it for Not found and for Verified, and the export's Status says Verified (or Flagged) once a person has reviewed it, Not found or Not applicable until then
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Both (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; a reviewed empty answer has both statuses: the filter matches it for Not found (or Not applicable) and for Verified (or Flagged), and the export's Status says Verified (or Flagged) once reviewed, Not found or Not applicable until then; carried into legal-review-view.filter.r.cell-status-matches-row-shown-cell and legal-review-table.export.r.excel-csv-document-column-answer-column
```

Recommended because the request reviews an empty answer like any other
(pm:request-2026-11-30-review-tables.md "An empty answer is reviewed like any other, one by one") and a
person filtering for Verified expects to see every answer that was checked; an export reader most needs to
know whether a person checked it.
