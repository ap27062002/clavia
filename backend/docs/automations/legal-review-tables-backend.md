# Review Tables backend: one document row per file, cells keyed by column (QA, 2026-12-04)

The seven `Legal Review |` automations, the `legal_review_document` object and the `clavia_tables_agent`
agent built on QA for Review Tables (book part 10). They follow the design doc's small shape: a review table
is an `e_artifact_detail` (`artifactType: review_table`, the columns in `pageInputs.columns`), each file of
the table is one `legal_review_document` row, and the answers live in that row's `cells` object keyed by
column id (`cells.<columnId>.{value, confidence, reasoning, state, check, comments, updatedAt}`).

Not yet on UAT. The Review Tables UI (LB-1986 to LB-1991) does not call these yet; the Clavia skill
`legal_review_tables_skill` (`review-tables`, on QA) does, through `clavia_tables_agent`.

## Automations

| Automation | Id | QA version | Does |
|---|---|---|---|
| Legal Review \| Get Table | `6b0fc01bc6ed4d1d3afee767` | v1, deployment 2 | The agent's read: the table named, else this chat's, else the recent tables. Columns with ids, one row per document with each cell's value, state and confidence, per-column counts. |
| Legal Review \| Columns | `6b0efb4965d1526566c97385` | v3, deployment 4 | Adds, edits or deletes a column (`op`, `column`). A new or changed question runs the column. |
| Legal Review \| Add Documents | `6b0efb4a65d1526566c97817` | v5, deployment 6 | One document row per file, numbered on from the last row; updates the table's document count; answers every column on the new rows. |
| Legal Review \| Run Column | `6b0efb4765d1526566c965ea` | v8, deployment 9 | One Answer Cell per document (or per row given), started as persisted async children, so the call returns in about a second with the rows it started. |
| Legal Review \| Answer Cell | `6b0efb4665d1526566c960b4` | v6, deployment 7 | Reads the column's question off the table, asks `clavia_tables_agent` about the document's file, and saves `{value, confidence, reasoning}` into the cell. `save: false` returns the answer without writing (Verify uses it). |
| Legal Review \| Rerun Cell | `6b0efb4865d1526566c96a1c` | v3, deployment 4 | Answers one cell again; comments are kept, the state goes back to not verified. |
| Legal Review \| Verify | `6b0efb4865d1526566c96e2d` | v6, deployment 7 | For each answered cell of a column: a second, unsaved answer compared with the stored one. Equal (normalised, numeric or containment) marks `verified`, else `flagged`; the second answer is kept as `cells.<col>.check`. |
| LB \| Review Table Tell Mentioned | `6b11b5eb52d0f03f29bd279d` | v6, deployment 6 | Tells the people a review-table comment or reply @mentions (LB-1967): a Slack or Teams direct message through the Intake senders, honouring `legal_intake_settings.channels.*.mentionMessage` and `notifyOnly`, once per person and reply (`legal_notification_state` rows `rtm_<thread>_<reply\|thread>_<person>`). |
| LB \| Review Table Add Comment | `6b113e3728436a28f76b7443` | v5, deployment 6 | The comment save, which now starts Tell Mentioned in the background (node `n_tellm`, `synchronous: false`) with the people the words mention. Built by another worker; only that wiring is this work. |

Contracts (the START node's `setup` and `result`): every write answers `{ok, message, documentIds}`; Answer Cell
adds `answer`; Columns adds `columnId`; Get Table answers `{ok, message, tables, table, columns, rows, counts}`;
Tell Mentioned answers `{success, sent, message, told[], skipped[{personId, why}]}`.

## Rules the code keeps

- **A cell save is a compare-and-set on that cell.** Every save is `update_records` SINGLE filtered on the
  cell's own `properties.cells.<columnId>.updatedAt` (EQUAL what was read; `MISSING` for a first answer), so a
  racing save of the same cell answers `result: false` instead of silently winning, while saves to other
  columns of the same document land. The record-level `lastUpdatedAt` is the wrong guard: Run Column writing
  column B would make a person's Verify of column A miss.
- **The fully dotted spelling, or nothing.** Only `properties.cells.<columnId>.updatedAt` reaches into the open
  `cells` object; `properties_cells_<id>_updatedAt` matches nothing and the node answers `result: false` with no
  error.
- **Rows read by number.** Every fetch of a table's rows sorts by `properties.number` ASC, so the object's
  `table_number` index (`reviewTableId`, `number`) serves both the filter and the order; without the sort Mongo
  picks the `_id` index and scans.
- **Tell Mentioned is idempotent and quiet by default.** No bell and no email on QA (no notice object, Outlook is
  `mode: person`); a person is told once per reply; the author is never told.

## Object and agent

| Item | Id | QA version | Notes |
|---|---|---|---|
| Legal Review Document | `legal_review_document` | v2 | One row per file of a table: `reviewTableId`, `number`, `file`, `cells` (open object), index `table_number`. Also in uacode (#68018). |
| Clavia Tables | `clavia_tables_agent` | v7, deployment 6 | The reading agent Answer Cell calls: `analyseFile` as its read-document tool, output schema `{value, confidence, reasoning}`. |
| review-tables skill | `legal_review_tables_skill` | v2 | Clavia's skill with tools get_table, edit_columns, run_column, rerun_cell, verify_cells, add_documents. Not exported here: `backend/entities/` has no skill folder. |

## Owed

- Linking the eleven items to the Legal Brain solution on QA (the write was refused in the session that made this
  PR), and the `records/assets/` link rows that follow.
- A live run of Tell Mentioned on QA (a DM-sending test).
- UAT.
- The book's worked example and notice text for `legal-review-comment.tell-the-mentioned`.
