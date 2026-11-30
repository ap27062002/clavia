---
id: kind.legal-review-rerun-outcome
kind: kinds
title: Outcomes of a re-run of one answer
of: legal-review-answer.f.rerun-outcome
closed: yes
status: draft
---

# Outcomes of a re-run of one answer

## 1. What the list is
What the last re-run of an answer found, stored on the answer in `answer_rerun_outcome`
(legal-review-answer.f.rerun-outcome) and shown under the answer in its card, in the document view and in
review mode (legal-review-answer.reread.r.the-outcome-shows-under-the-answer), until the card is next opened
on another answer (legal-review-answer.reread.r.the-outcome-line-stays-until-another-answer-is-opened).
legal-review-answer.reread writes it for every answer a re-run reads, whatever started the re-run (a column,
a row, ticked rows, one answer, Update on changed files, or the re-run an instruction offers). Verified and
hand-edited answers are read too (S7). The column and row re-runs count `updated` and `different` answers in
their box: N changed, N to choose.

The list is closed: the request's re-run table has three rows. A flagged answer keeps its flag whatever the
outcome (legal-review-answer.reread.r.a-flag-survives-a-rerun). Re-read the verified ones too replaces a
verified answer outright and so never ends in `different`
(legal-review-answer.reread.r.re-read-the-verified-ones-too-replaces-them); whether it ends in `same` or `updated`,
and whether Undo follows, is open (legal-review-answer.reread.r.a-replaced-verified-answers-outcome-line). An outcome starts nothing of its
own: its "calls actions" cell names what a person can press on it. It reaches nothing outside the app.
Nothing of it is built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-rerun-outcome.same | `same` | The same answer: unchanged, it keeps its state; shown as Answer remains same (legal-review-answer.reread.r.the-same-answer-keeps-its-state) | planned | n/a: nothing to press; written by legal-review-answer.reread | n/a: a value on the answer; it stores no id | no | n/a: an outcome is not a trigger | pm:request-2026-11-30-review-tables.md "Unchanged, keeps its state" · pm:request-2026-11-30-review-tables.md "Answer remains same" |
| kind.legal-review-rerun-outcome.updated | `updated` | A different answer to one not verified and not edited by hand: it takes the new reading and is marked Needs review; shown as Answer updated with Undo, which puts the old answer back (legal-review-answer.reread.r.a-changed-unverified-answer-takes-the-new-reading) | planned | n/a: written by legal-review-answer.reread; its Undo is legal-review-answer.reread.r.undo-puts-the-old-answer-back | n/a: a value on the answer; it stores no id | no | n/a: an outcome is not a trigger | pm:request-2026-11-30-review-tables.md "Takes the new reading; it is marked **Needs review**" · pm:request-2026-11-30-review-tables.md "with **Undo** (puts the old answer back)" |
| kind.legal-review-rerun-outcome.different | `different` | A different answer to one verified or edited by hand: it stays as it is until someone chooses; shown as Re-run found a different answer, the new reading under it (Read more when long), with Accept and Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits) | planned | legal-review-answer.accept-rerun or legal-review-answer.reject-rerun | n/a: a value on the answer; the waiting reading is held on the answer itself | no | n/a: an outcome is not a trigger | pm:request-2026-11-30-review-tables.md "**Stays as it is** until someone chooses" · pm:request-2026-11-30-review-tables.md "Re-run found a different answer" · pm:request-2026-11-30-review-tables.md "S7 Re-runs follow the design: verified and hand-edited answers are read too;" |

## 3. Open questions
None: the request gives the three outcomes, what each does to the answer and what each shows.
