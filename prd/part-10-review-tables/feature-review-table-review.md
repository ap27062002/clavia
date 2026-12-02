---
id: feat.review-table-review
kind: feature
title: Review the answers
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-review-load-and-cost]
cost: [q.feat-review-table-review-load-and-cost]
---

# Review the answers

## 1. Job
When Clavia has filled in a table, I want to check each answer against its clause and verify it, correct it, flag it or put back an earlier value, one by one or a row at a time, and work through what needs review in a queue, so the table ends with every answer checked by a person.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-review.scope.review-states | in | every cell holds one answer in exactly one review state: Not yet verified (with Needs review when Clavia is unsure), Verified, Flagged; an answer can also be empty, Not found or Not applicable, reviewed one by one; Unreadable cells are not reviewed; a cell Clavia has not read for its column is Not run and holds no answer (dec.2026-12-02.a-cell-can-be-not-run) | a table is done when its answers are verified | pm:request-2026-11-30-review-tables.md "Every cell holds one **answer** and is in exactly **one review state** at a time." · pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**" |
| feat.review-table-review.scope.verify | in | Verify sets Verified, by the person, today, and clears a flag; Undo puts back only that answer; who may: the owner, Edit and Legal Admin on every row, Review on their own rows | verifying is a person's act (dec.2026-11-30.clavia-never-verifies) | pm:request-2026-11-30-review-tables.md "Sets **Verified**, by the person, today. Clears a flag if there was one." |
| feat.review-table-review.scope.unverify | in | clicking Verified sets Not yet verified and keeps the value, with Undo | a check made by mistake can be taken back | pm:request-2026-11-30-review-tables.md "sets **Not yet verified**; the answer keeps its value." |
| feat.review-table-review.scope.flag | in | Flag on any answer, verified or not, sets Flagged and opens the comment box for why; flagging a verified answer removes its verification; clicking Flagged removes the flag (round 7, S8) | a doubtful answer is marked for others | pm:request-2026-11-30-review-tables.md "S8 Flag shows on a verified answer; flagging removes the verification." |
| feat.review-table-review.scope.edit | in | an answer is edited from the pencil on it in the cell card (Edit answer), Edit on its entry in the answers panel, or a double-click on the cell (dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click); saving a changed answer replaces it, makes it Verified by the person and removes any flag; Clavia's reasoning stays under it; History records the edit with Restore; marking Not found or Not applicable is an answer edit; only an edit of the answer verifies | a corrected answer is a checked answer | pm:request-2026-11-30-review-tables.md "Only an edit of the **answer** verifies." · pm:request-2026-12-02-review-tables-new-design.md "a pencil on the answer in the cell card (Edit answer), or a double-click on the cell." |
| feat.review-table-review.scope.typed-answers | in | what a typed answer accepts for each type (a real date in the accepted forms, a number with a period unit, an amount with a currency or a rule in words, a Single select's or Multi-select's own options, Yes or No, any text for Free text), with the request's words when it does not; empty or unchanged input changes nothing | an answer stays filterable and sortable after an edit | pm:request-2026-11-30-review-tables.md "Empty or unchanged input changes nothing." |
| feat.review-table-review.scope.two-possible-answers | in | an answer with two possible answers shows each with its clause and Use; Use chooses one and verifies it, and Undo puts back only that answer with its two choices; Verify is off until one is chosen | Clavia does not choose between two readings | pm:request-2026-11-30-review-tables.md "Pick one of the two answers first." |
| feat.review-table-review.scope.restore | in | in History, Restore this answer under every earlier value that differs from the current one, for who may edit; the answer goes back to that value, Not yet verified, with Undo | a wrong edit can be undone later | pm:request-2026-11-30-review-tables.md "The answer goes back to that value, **Not yet verified**" |
| feat.review-table-review.scope.document-view | in | the document view, opened from a citation, a document's name, Open document, the selection bar's Open or review mode, for who may open the document and never View; two panes, the document and the answers; its top line: ‹, the table's name / the document's name with its kind ▾, then Show chat, Download and Full screen, with no Previous, Next or Done; ‹ or Escape returns to the cell you came from; an unreadable file says so | the answer is checked beside its clause | pm:request-2026-11-30-review-tables.md "Owner, Edit and Legal Admin, on any row; Review on own rows; never View." · pm:request-2026-12-02-review-tables-new-design.md "the table's name / the document's name with its kind ▾, then Show chat, Download and Full screen." |
| feat.review-table-review.scope.answers-panel | in | the answers panel: Answers N ▾, Assign, and Verify all or All verified; one entry per shown column, closed or open, with Verify and Flag on hover, Edit as in the card, the outcome line and the reasoning; opening an answer moves the document to its first citation | every answer of one document beside it | pm:request-2026-11-30-review-tables.md "**One entry per shown column.**" |
| feat.review-table-review.scope.verify-all-in-a-column | in | Verify all in this column, on a column's menu, verifies every answer left in that column that can be verified, on the rows the person may review, as Verify all does for a row, with Undo (legal-review-answer.verify-all-in-a-column) | a clean column is verified in one act | pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified." |
| feat.review-table-review.scope.verify-all | in | Verify all verifies every answer left in the row except two possible answers, empty answers, flagged answers and unreadable cells, with Undo; All verified is a state, not a button | a clean document is verified in one act | pm:request-2026-11-30-review-tables.md "(a state, not a button. Fixes the prototype, where clicking it unverified the whole row)" |
| feat.review-table-review.scope.document-switcher | in | the document name ▾ switches documents, with search and the chips All, Needs review and Flagged; a Review person sees only their rows; there is no Previous or Next, in or out of review mode (dec.2026-12-02.the-document-view-has-no-previous-next-or-done) | the next document is one pick away | pm:request-2026-11-30-review-tables.md "S9 ‹ › only in review mode (previous/next answer to review)" · pm:request-2026-12-02-review-tables-new-design.md "the back arrow, and the document name ▾ to pick another document, stay" |
| feat.review-table-review.scope.review-mode | in | Review mode on the toolbar, shown when the queue has answers, opens the three-pane view at the first document with an answer in the queue; Verify and Edit move on, Flag keeps the answer in the queue; the documents list or the document name ▾ moves to another document; no Previous, Next or Done; the end says everything has been reviewed; ‹ or Escape leaves | the work of reviewing in one pass | pm:request-2026-11-30-review-tables.md "Opens the three-pane document view (21.2) at the first document, in table order, with an answer in the queue" |
| feat.review-table-review.scope.review-queue | in | the queue is every answer in a shown column that is Needs review and not verified, and every Flagged answer; a Review person's queue is their own rows; the toolbar's hover and the documents list count the same | the queue and the counts always agree | pm:request-2026-11-30-review-tables.md "The toolbar's hover and the documents list count the same answers." |
| feat.review-table-review.scope.progress-line | in | the table's footer under the grid, for everyone with a column shown: a progress bar and X of N answers verified; N documents · N columns; and the counts N need review, N verified, N flagged and N comments, each a button that filters the rows for that person; no N assigned to you (dec.2026-12-02.the-footer-shows-progress-and-count-filters); N leaves out unreadable and Not run cells, and for a Review person every count covers only their own rows, as Clavia's do | everyone sees how far the review is | pm:request-2026-11-30-review-tables.md "T counts every answer in the columns shown to that person, except unreadable cells" · pm:request-2026-11-30-review-tables.md "Both own rows (Recommended)" · pm:request-2026-12-02-review-tables-new-design.md "clickable counts that filter the rows: N need review, N verified, N flagged, N comments." |
| feat.review-table-review.scope.comments-in-the-document-view | out | comments in the document view | the request's own no: comments are in the card and the panel (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "The document view has no comments." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-review.step.verify | verify an answer on its card | screen.review-cell-card.verify | legal-review-answer.verify |
| feat.review-table-review.step.unverify | press Verified to unverify it | screen.review-cell-card.verified | legal-review-answer.unverify |
| feat.review-table-review.step.flag | flag an answer and say why | screen.review-cell-card.flag | legal-review-answer.flag |
| feat.review-table-review.step.remove-flag | press Flagged to remove the flag | screen.review-cell-card.flagged | legal-review-answer.remove-flag |
| feat.review-table-review.step.edit | edit an answer in the card's field | screen.review-cell-card.edit-field | legal-review-answer.edit |
| feat.review-table-review.step.not-applicable | mark an answer Not applicable from the edit field | screen.review-cell-card.not-applicable | legal-review-answer.edit |
| feat.review-table-review.step.use | use one of two possible answers | screen.review-cell-card.use | legal-review-answer.choose-an-answer |
| feat.review-table-review.step.restore | restore an earlier value from History | screen.review-side-panel.restore | legal-review-answer.restore |
| feat.review-table-review.step.review-mode | open review mode from the toolbar | screen.review-table.review-mode | n/a: a screen move into the three-pane view |
| feat.review-table-review.step.verify-in-review-mode | verify an answer in the answers panel and move on | screen.review-document-view.entry-verify | legal-review-answer.verify |
| feat.review-table-review.step.verify-all | verify every answer left in a document | screen.review-document-view.verify-all | legal-review-answer.verify-all |
| feat.review-table-review.step.verify-all-in-a-column | verify every answer left in a column from its menu | screen.review-column-menu.verify-all-in-this-column | legal-review-answer.verify-all-in-a-column |
| feat.review-table-review.step.filter-to-need-review | filter to the answers that need review from the footer | screen.review-table.progress-need-review | legal-review-view.filter |

## 4. Work with no screen
None: every review act is a person's, from a control (dec.2026-11-30.clavia-never-verifies).

## 5. Targets
None: no target is set yet; the load and cost of review acts are asked in q.feat-review-table-review-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-review-load-and-cost
blocks: [feat.review-table-review]
ask: How many people review at once, how many review acts a day, and what may one cost? Verify, unverify, flag, edit, restore, Verify all and Verify all in this column each write the answer and a History line, and call no model; the document view reads one file. The request gives no number.
options: [20 people reviewing at once, 5000 review acts a day, an act under 0.1 cent and a document view open under 0.2 cent; 100 people reviewing at once, 30,000 review acts a day, an act under 0.5 cent and a document view open under 1 cent]
recommended: 20 people reviewing at once, 5000 review acts a day, an act under 0.1 cent and a document view open under 0.2 cent
default_if_no_answer: 20 people reviewing at once, 5000 review acts a day, an act under 0.1 cent and a document view open under 0.2 cent
door: two-way
level: main
who: [engineering]
status: open
```
