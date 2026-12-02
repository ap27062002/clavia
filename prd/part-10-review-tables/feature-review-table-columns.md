---
id: feat.review-table-columns
kind: feature
title: Columns
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia]
load: [q.feat-review-table-columns-load-and-cost]
cost: [q.feat-review-table-columns-load-and-cost]
---

# Columns

## 1. Job
When I want the same thing found in every document, I want to add a column with its question and answer type, try it on 5 documents first, have Clavia draft several from my words, and edit, drag to reorder or delete columns, so the table asks exactly the questions my review needs.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-columns.scope.answer-types | in | the seven answer types, Free text, Single select, Multi-select, Yes / No, Date, Number and Currency, each with what an answer holds and how it is edited (kinds-legal-review-answer-type); Single select and Multi-select replace Pick list (one) and (many), and Clause text goes (dec.2026-12-02.seven-answer-types-with-yes-no) | an answer is filtered, sorted and checked by its type | pm:request-2026-11-30-review-tables.md "It has a **name**, a **prompt** (what Clavia should find) and an **answer type** (2.4)." · pm:request-2026-12-02-review-tables-new-design.md "**Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." |
| feat.review-table-columns.scope.header-cell | in | the header cell is one button that opens the column's menu; it shows the type's icon, the name and the marks for sort, Filtered, Preview and reading; it resizes by its right edge and reorders by drag for who may; + Add column sits after the last column | the header says what the column is and what is happening to it | pm:request-2026-11-30-review-tables.md "The whole header is a button that opens the column's menu (15.2)." |
| feat.review-table-columns.scope.column-menu | in | the column menu in its order, each item only for who may: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column, and Show hidden columns once a column is hidden; no Move left or Move right (dec.2026-12-02.columns-move-only-by-dragging); ↑ and ↓ move, Escape closes | every act on one column in one menu | pm:request-2026-11-30-review-tables.md "In order, each only for who may:" · pm:request-2026-12-02-review-tables-new-design.md "Column menu: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column." · pm:request-2026-12-02-review-tables-new-design.md "Show hidden columns, and the toolbar's" |
| feat.review-table-columns.scope.add-column | in | + Add column opens the column card at the right of the table: Column name (optional, made from the prompt when left blank), Answer type, Options for a Single select or Multi-select, each taking the next of the 12 colours with a square beside it (Change colour) to pick another (dec.2026-12-02.twelve-option-colours), the Prompt with @, and Add, which adds the column at the end and reads every document | one column, written by the person | pm:request-2026-11-30-review-tables.md "adds the column at the end and reads every document." · pm:request-2026-12-02-review-tables-new-design.md "A square beside each option (Change colour) opens the 12 colours to pick from." |
| feat.review-table-columns.scope.preview | in | Preview adds the column tagged Preview and reads only the first 5 documents in the table's order; then Preview again, Run, a Run under each preview column, the toolbar box N columns in preview with Discard and Run all, and removing a preview column from its menu | a prompt is tried before it is paid for on every document | pm:request-2026-11-30-review-tables.md "reads **only the first 5 documents in the table's current order**" |
| feat.review-table-columns.scope.add-columns-dialog | in | the toolbar's Add columns is a menu: With AI · Manually · From a template (dec.2026-12-02.review-tables-follow-the-new-design); With AI opens the Add columns dialog at Clavia's box, Manually at the person's own column form, and From a template opens the template picker (feat.review-table-templates); the dialog has no tabs and no separate Add template button; over one list of columns to add, each with its tag, prompt, type, Edit and Remove; names unique in the table and the list; Preview on 5 and Add N columns; closing with columns in the list asks first | several columns set up at once | pm:request-2026-11-30-review-tables.md "Each column is a question Clavia asks of every document." · pm:request-2026-12-02-review-tables-new-design.md "Toolbar: Filter, Add files, Add columns (a menu: With AI" |
| feat.review-table-columns.scope.generate | in | With AI (the old Generate with Clavia) drafts columns from the words, matched by meaning with small typos forgiven, at most 6 at a time, tagged Clavia, even when the table already has such a column; nothing usable is said, and Clavia never makes up columns from noise | Clavia proposes, the person decides in the list | pm:request-2026-11-30-review-tables.md "S10 Generate adds what it finds even if the table already has that column (tagged Clavia)." · pm:request-2026-11-30-review-tables.md "Clavia never makes up columns from noise." |
| feat.review-table-columns.scope.edit-column | in | Edit question opens the same card: Save for a name or colours only, Save and re-run when the prompt, type or options change, with Re-read the N verified answers too when there are verified answers; a renamed column renames its mentions | a column's question can be improved after reading | pm:request-2026-11-30-review-tables.md "S7 Re-runs follow the design" · pm:request-2026-11-30-review-tables.md "Renaming a mentioned column renames the mention." |
| feat.review-table-columns.scope.reorder | in | drag a header to another place, for the owner, Edit and Legal Admin; the order is the same for everyone; the column menu has no Move left or Move right (dec.2026-12-02.columns-move-only-by-dragging) | the columns read in the order the review needs | pm:request-2026-11-30-review-tables.md "The order is the same for everyone." · pm:request-2026-12-02-review-tables-new-design.md "Move left and Move right (columns move by dragging their header);" |
| feat.review-table-columns.scope.remove | in | Delete column takes the column and its answers out at once, verified ones included, with no ask; a mention of it in other columns becomes plain text; the message offers Undo for 10 seconds (dec.2026-12-02.rows-and-columns-go-at-once-with-undo) | a column's answers may hold review work, and Undo gives them back | pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included." · pm:request-2026-12-02-review-tables-new-design.md "Remove from table (one row or the ticked rows) and Delete column happen at once, with an Undo message that stays 10 seconds. They no longer ask first." |
| feat.review-table-columns.scope.mentions | in | @ in a prompt lists the table's columns; Clavia uses the mentioned column's answer from that row; a column is read after the columns it mentions, never mentions itself or one that mentions it; a changed mentioned answer marks the mentioning answer Needs review unless it is verified | a worked-out answer depends on other answers | pm:request-2026-11-30-review-tables.md "A column is read **after** the columns it mentions." · pm:request-2026-11-30-review-tables.md "**A verified answer stays verified.**" |
| feat.review-table-columns.scope.instructions | in | instructions, the table's standing rules, are set, listed, changed and removed only in the chat, with no control on the table screen; they apply to columns added or re-run afterwards, and Clavia offers to re-run the columns they affect | a rule for the whole table is said once | pm:request-2026-11-30-review-tables.md "There is no control for them on the table screen." |
| feat.review-table-columns.scope.limits | in | a table has up to 100 columns; adding one more is refused with the limit's words, in the card and in the chat | a table stays readable | pm:request-2026-11-30-review-tables.md "A table can have up to 100 columns. Remove one first." |
| feat.review-table-columns.scope.calculated-columns | out | calculated columns: a worked-out answer is asked for in the prompt and read like any answer | the request's own no (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "There are **no calculated columns**" |
| feat.review-table-columns.scope.repository-columns | out | columns copied from the Repository's own fields | the request's own no: every column is read by Clavia from the documents (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "**no columns copied from the Repository**" |
| feat.review-table-columns.scope.yes-no-type | in | a Yes / No answer type, holding Yes or No, shown as a chip, edited by picking, filtered with Is and Is not and sorted Yes before No | the request of 2 Dec 2026 adds it and reverses the 30 Nov no (dec.2026-12-02.seven-answer-types-with-yes-no) | pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier" |
| feat.review-table-columns.scope.lock | out | locking a column | the request's own no, in its decisions log (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "D5 No Lock." |
| feat.review-table-columns.scope.playbooks | out | playbooks in review tables: checking answers against a playbook | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "Review tables do **not** use playbooks in this version (31)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-columns.step.open-the-card | open the column card with + Add column | screen.review-table.add-column | n/a: it opens the card |
| feat.review-table-columns.step.add | add a column and read every document | screen.review-column-card.add | legal-review-column.add |
| feat.review-table-columns.step.preview | preview a column on the first 5 documents | screen.review-column-card.preview | legal-review-column.preview |
| feat.review-table-columns.step.preview-again | read the same 5 again after changing the prompt | screen.review-column-card.preview-again | legal-review-column.preview-again |
| feat.review-table-columns.step.run-all | run every preview column on the rest | screen.review-table.preview-box-run-all | legal-review-column.run-preview |
| feat.review-table-columns.step.discard | discard the preview columns | screen.review-table.preview-box-discard | legal-review-column.discard-preview |
| feat.review-table-columns.step.with-ai | open Add columns › With AI | screen.review-add-columns-menu.with-ai | n/a: it opens the Add columns dialog at Clavia's box |
| feat.review-table-columns.step.generate | generate columns from words in Add columns › With AI | screen.review-add-columns-dialog.generate | legal-review-column.generate-drafts |
| feat.review-table-columns.step.manually | open Add columns › Manually | screen.review-add-columns-menu.manually | n/a: it opens the Add columns dialog at the column form |
| feat.review-table-columns.step.add-several | add the list's columns | screen.review-add-columns-dialog.add-n-columns | legal-review-column.add-several |
| feat.review-table-columns.step.edit | change a column's prompt and save and re-run | screen.review-column-card.save-and-rerun | legal-review-column.edit |
| feat.review-table-columns.step.move | move a column by dragging its header | screen.review-table.column-drag | legal-review-column.move |
| feat.review-table-columns.step.remove | delete a column at once from its menu, with Undo | screen.review-column-menu.remove | legal-review-column.remove |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-columns.work.mentioning-answers | an answer whose mentioned answer changed is marked Needs review, unless it is verified | actor.clavia | legal-review-answer.mark-a-mentioning-answer |

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-columns-limit | a column over it is refused |
| target.review-table-preview-size | a preview reads that many documents and no more |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-columns-load-and-cost
blocks: [feat.review-table-columns]
ask: How many columns are added, previewed, edited and generated at once and a day, and what may one Generate cost? Adding, editing and removing a column writes a row; Generate is a model call over the words typed; reading a column for every document is the reading feature's cost. The request gives no number.
options: [10 people changing columns at once, 300 column changes and 100 Generates a day, a plain change under 0.1 cent and a Generate under 3 cents; 50 people changing columns at once, 1500 column changes and 500 Generates a day, a plain change under 0.5 cent and a Generate under 10 cents]
recommended: 10 people changing columns at once, 300 column changes and 100 Generates a day, a plain change under 0.1 cent and a Generate under 3 cents
default_if_no_answer: 10 people changing columns at once, 300 column changes and 100 Generates a day, a plain change under 0.1 cent and a Generate under 3 cents
door: two-way
level: main
who: [engineering]
status: open
```
