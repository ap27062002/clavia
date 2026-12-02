---
id: kind.legal-review-export-format
kind: kinds
title: Export formats of a review table
of: nothing stored; the format picked on the Export tab of the Share box
closed: yes
status: draft
---

# Export formats of a review table

## 1. What the list is
The three formats a review table can be exported in, picked on the Export tab of the Share box (Share › Export), which exports the
whole table; the selection bar has no Export (legal-review-table.export, dec.2026-12-02.export-is-for-the-whole-table). The format is not stored: it shapes one
file. Every format takes the same rows and columns: which rows is
legal-review-table.export.r.which-rows-go-in-the-file, which columns is
legal-review-table.export.r.columns-shown-columns-shown-order, and what no file holds is
legal-review-table.export.r.what-the-file-never-holds. Each answer goes with its status, one of
kind.legal-review-cell-status.

Who exports what is legal-review-table.export.r.who-exports-what: the owner, Edit and Legal Admins export
the whole table, a Review person their own rows, View nothing. Up to 10,000 cells (rows times columns) the
file is handed over at once; over that, it is emailed when ready (legal-review-table.email-export), so each
format can leave the app by email. The list is closed: the request names three formats. Nothing of it is
built (`ours: no-code-yet`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-review-export-format.excel | n/a: not stored; `excel` is the format picked | Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access | planned | legal-review-table.export or legal-review-table.email-export | n/a: a file; its citation links name the table, row and clause, which open only for people with access | yes | n/a: a format is not a trigger | pm:request-2026-11-30-review-tables.md "**Excel**, **CSV**, **PDF report**." · pm:request-2026-11-30-review-tables.md "In Excel each citation links to that clause in Clavia, which opens for people with access." |
| kind.legal-review-export-format.csv | n/a: not stored; `csv` is the format picked | CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links | planned | legal-review-table.export or legal-review-table.email-export | n/a: a file; it stores no id | yes | n/a: a format is not a trigger | pm:request-2026-11-30-review-tables.md "**Excel and CSV:** a **Document** column, then for each answer column: the answer, its **Status**" · pm:request-2026-11-30-review-tables.md "Exported N rows to Excel, with a Status and Citation column after each answer." |
| kind.legal-review-export-format.pdf-report | n/a: not stored; `pdf-report` is the format picked | PDF report — each document, then each answer with its status and its clause quoted | planned | legal-review-table.export or legal-review-table.email-export | n/a: a file; it stores no id | yes | n/a: a format is not a trigger | pm:request-2026-11-30-review-tables.md "**PDF report:** each document, then each answer with its status and its clause quoted." |

## 3. Open questions
None of its own: the request names the three formats and what each holds. An empty answer that was
verified or flagged says Verified (or Flagged) in the Status column (legal-review-table.export.r.excel-csv-document-column-answer-column).
