---
id: feat.review-table-reading
kind: feature
title: How Clavia reads
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia, actor.ocr]
load: [q.feat-review-table-reading-load-and-cost]
cost: [q.feat-review-table-reading-load-and-cost]
---

# How Clavia reads

## 1. Job
When Clavia fills in a column, I want every answer read from that row's own file, written for its type, explained with citations to the clause, marked when Clavia is unsure, and never made up, and a re-run that never overwrites an answer I checked without asking me, so I can trust the table and review only what needs a person.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-reading.scope.what-clavia-reads | in | for each cell Clavia reads the whole file of that row, schedules and annexes included, and only that file; it follows the column's prompt, type and options, the table's instructions and the mentioned columns' answers on that row; scans are read with text recognition (conv.review-reading) | one row is one file | pm:request-2026-11-30-review-tables.md "It reads **only that file** (one row per file, A2.2)." |
| feat.review-table-reading.scope.the-answer | in | how an answer is written for each of the seven types: key figure first for free text, one date, the number and unit as the document puts it, an amount with its currency or a rule in words, exactly the options that apply, the clause's own words | an answer of one type reads the same in every row | pm:request-2026-11-30-review-tables.md "never a value outside the options." |
| feat.review-table-reading.scope.reasoning-and-citations | in | the reasoning says what the document says, where, how Clavia got to the answer, what it checked and what it is not sure of; every fact ends with a citation number keeping the clause, heading, page and exact quote; an empty answer cites where Clavia looked | the person checks the answer against the clause | pm:request-2026-11-30-review-tables.md "every fact ends with a number before the full stop, never at the start of a line." |
| feat.review-table-reading.scope.needs-review | in | Clavia marks an answer Needs review when its confidence is low (two possible answers, unclear wording, found only in a schedule or what looks like an amendment, a hard scan, a mentioned answer changed, nothing found where an answer is expected); Needs review is not a fourth state, and the reasoning says why | a person looks first where Clavia is unsure | pm:request-2026-11-30-review-tables.md "Needs review is not a fourth state: the answer is still Not yet verified." |
| feat.review-table-reading.scope.not-found-and-not-applicable | in | Not found when the document does not say; Not applicable when the question does not apply, never Not found; None (doesn't renew) is written as Not applicable | the two empties mean different things to a reviewer | pm:request-2026-11-30-review-tables.md "is written as Not applicable, not as a free-text answer." |
| feat.review-table-reading.scope.amendments | in | when another document in the same table looks like an amendment, order form or side letter to this one, Clavia says so in the reasoning and marks the answer Needs review, without reading the other file into it | one row per file, and the person sees the link | pm:request-2026-11-30-review-tables.md "It doesn't read the other file into this answer." |
| feat.review-table-reading.scope.worked-out-answers | in | a worked-out answer asked for in the prompt, with @mentions, uses the mentioned answers from that row, checks them against the document and shows the working; month arithmetic keeps to the month's end; an empty mentioned answer gives Not applicable or Not found | deadlines are worked out, not looked up | pm:request-2026-11-30-review-tables.md "Month arithmetic keeps to the month's end (31 Jan less 2 months is 30 Nov)." |
| feat.review-table-reading.scope.never-making-up | in | no answer without a citation; when the document does not say, Not found; Clavia never states a figure it did not read or work out from read figures | a made-up answer is worse than none | pm:request-2026-11-30-review-tables.md "No answer without a citation." |
| feat.review-table-reading.scope.one-reading-at-a-time | in | one reading runs at a time per table and others wait; while a column or row is read its cells show as being read; a reading started by one person shows its progress to everyone | a table is read once, in order | pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait" |
| feat.review-table-reading.scope.stop | in | the reading row in the chat has Stop; Stop keeps what was read, and Read the other N reads the rest | a long reading can be stopped without losing it | pm:request-2026-11-30-review-tables.md "Stop keeps what was read" |
| feat.review-table-reading.scope.rerun | in | a re-run of a column, a row, the ticked rows or one answer; each answer's outcome is the same answer (kept), a changed unverified answer (takes the new reading, Needs review, with Undo), or a changed verified or hand-edited answer (stays until Accept or Reject); a flag survives a re-run; a column or rows re-run ends with the toolbar box and Show changed (round 7, S7) | a re-run never overwrites a person's check without asking | pm:request-2026-11-30-review-tables.md "A flagged answer keeps its flag through a re-run." · pm:request-2026-11-30-review-tables.md "S7 Re-runs follow the design" |
| feat.review-table-reading.scope.accept-and-reject | in | Accept, for who may edit the answer, makes the new reading the answer, Not yet verified, with Undo; Reject keeps the answer and drops the new reading; Clavia never accepts or rejects for a person (dec.2026-11-30.clavia-never-verifies) | the person chooses between their check and the new reading | pm:request-2026-11-30-review-tables.md "**Reject**: the answer stays; the new reading is dropped." |
| feat.review-table-reading.scope.confidence-numbers | out | confidence shown as a number or percentage, anywhere | the request's own no (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "Confidence is never shown as a number or percentage, anywhere." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-reading.step.rerun-column | re-run a column from its menu | screen.review-column-menu.rerun-column | legal-review-reading.rerun |
| feat.review-table-reading.step.rerun-row | re-run a row from its ⋯ | screen.review-table.row-rerun | legal-review-reading.rerun |
| feat.review-table-reading.step.rerun-one | re-run one answer from its card | screen.review-cell-card.rerun | legal-review-answer.rerun-one |
| feat.review-table-reading.step.accept | accept a re-run's different answer | screen.review-cell-card.accept | legal-review-answer.accept-rerun |
| feat.review-table-reading.step.reject | reject a re-run's different answer | screen.review-cell-card.reject | legal-review-answer.reject-rerun |
| feat.review-table-reading.step.stop | stop a reading from the reading row | screen.review-chat-reading-row.stop | legal-review-reading.stop |
| feat.review-table-reading.step.read-the-rest | read the other N after a stop | screen.review-chat-reading-row.read-the-rest | legal-review-reading.read-the-rest |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-reading.work.a-reading | every add, preview, run and re-run starts one reading of the table, one at a time | actor.clavia | legal-review-reading.start |
| feat.review-table-reading.work.read-a-cell | a cell with no answer is read from its row's file | actor.clavia | legal-review-answer.read |
| feat.review-table-reading.work.reread-a-cell | a cell with an answer is read again, with its re-run outcome | actor.clavia | legal-review-answer.reread |

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-preview-size | a preview reads only that many documents |
| target.review-table-documents-limit | one reading may cover that many rows |
| target.review-table-columns-limit | and that many columns |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-reading-load-and-cost
blocks: [feat.review-table-reading, legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling]
ask: How much reading at once and a day, how fast, and what may one cell cost? A reading is a model call per cell over that row's whole file, with text recognition for a scan; a table may hold 10,000 documents and 100 columns, so one reading may be a million cells. Which model reads is settled (dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns: a smaller model for Date, Number, Single select, Multi-select and Yes / No columns, the chat's model for Free text, under one ceiling per reading); this asks the numbers, and the ceiling (legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling). The request gives none.
options: [5 readings at once across the company, 20,000 cells a day, a usual column of 200 documents read in under 10 minutes, a cell under 1 cent; 20 readings at once, 200,000 cells a day, a usual column of 2000 documents read in under 30 minutes, a cell under 3 cents]
recommended: 5 readings at once across the company, 20,000 cells a day, a usual column of 200 documents read in under 10 minutes, a cell under 1 cent
default_if_no_answer: 5 readings at once across the company, 20,000 cells a day, a usual column of 200 documents read in under 10 minutes, a cell under 1 cent
door: two-way
level: main
who: [engineering]
seen: pm:request-2026-11-30-review-tables.md "Dev team to decide"
status: open
```
