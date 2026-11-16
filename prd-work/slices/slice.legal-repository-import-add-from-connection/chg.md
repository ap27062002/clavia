---
id: chg.2026-11-16.legal-repository-import-add-from-connection
kind: change
title: SharePoint on the Repository's Upload menu, on the person's own connection
slice: slice.legal-repository-import-add-from-connection
status: open
---

# SharePoint on the Repository's Upload menu, on the person's own connection

## 1. Why
legal-repository-import.add-from-connection is already `status: decided` for every rule this PR
builds (the folder-only, one-level-in, PDF/DOC/DOCX filter; the Not added "Could not be read"
line; cancel adds nothing). The code now follows that text, with one exception a developer
decision raises mid-build (Sujal, 16 Nov): the picker opens on the signed-in person's own
SharePoint connection (the chat composer's useSharePoint.ts, LB-478), not the one company
connection feat.repository-add.scope.connect and
legal-repository-import.r.files-come-through-the-one-company-connection currently decide. That
text is not changed here — this PR flags it as a question for the PM instead (questions.md) — so
the book and the code disagree on this one point until the PM answers.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.add-from-connection | unchanged | part-6-vault/legal-repository-import/add-from-connection.md | target text kept; the code follows every rule on this page; the connection source is the open exception above |
| legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection | unchanged, code diverges | part-6-vault/legal-repository-import/add-from-connection.md | the code opens the picker on the person's own connection, not the company one; see questions.md |
| legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in | unchanged | part-6-vault/legal-repository-import/add-from-connection.md | the code follows it: one import per accepted file, one batch per pick, source "sharepoint" |
| legal-repository-import.add-from-connection.r.cancel-adds-nothing | unchanged | part-6-vault/legal-repository-import/add-from-connection.md | the code follows it: the picker's own Cancel/close makes no import |
| legal-repository-import.add-from-connection.r.what-a-folders-other-files-show | unchanged | part-6-vault/legal-repository-import/add-from-connection.md | the code follows it: a folder's PDF/DOC/DOCX children are taken, one level in; the rest are skipped and counted |
| legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied | unchanged | part-6-vault/legal-repository-import/add-from-connection.md | the code follows it: a file that cannot be downloaded is Not added, Could not be read, and the rest go on |
| screen.repository-upload-menu.sharepoint | unchanged, match becomes partial | prd/screens/part-6-vault.md | the row no longer gates on "only while the platform has SharePoint connected"; it is shown per the person's own connection state instead (see questions.md) |

## 3. Open points
- o.01 (door: one-way, connection, privacy): the company-connection vs. person's-own-connection
  question — see questions.md q.01.
- o.02 (door: two-way): no number is decided for the picker's own selection limit
  (feat.repository-add.scope.add-from-drive has no "no limit" quote the way upload-files does);
  a placeholder (`SHAREPOINT_PICK_MAX = 500`) stands in — see questions.md q.02.
