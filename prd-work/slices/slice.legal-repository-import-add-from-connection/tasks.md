---
slice: slice.legal-repository-import-add-from-connection
kind: tasks
status: done
---

# Tasks (LB-731)

| id | rows / proofs | side | entity | done by |
|---|---|---|---|---|
| t.01 | legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection (open point o.01) | FE | n/a (connection read) | `useSharePoint.ts` reused as-is, factored token read into `useSharePointToken.ts` |
| t.02 | legal-repository-import.add-from-connection.r.what-a-folders-other-files-show | FE | n/a | `repositorySharePoint.ts` (`acceptedMetas`, folder one level in, PDF/DOC/DOCX filter) |
| t.03 | legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied | FE | n/a | `repositorySharePoint.ts` (`downloadAccepted`) + `RepositoryUploads.tsx` `start`'s `preFailed` lines |
| t.04 | legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in | FE | `Legal Repository \| Import` (unchanged, already built) | `RepositoryUploads.tsx` `importFrom` → `start(source, ...)` → `calls.addFiles(files, source, batch)` |
| t.05 | legal-repository-import.add-from-connection.r.cancel-adds-nothing | FE | n/a | `SharePointPicker`'s existing close/Cancel → `onClose`, no `onFiles` call |
| t.06 | screen.repository-upload-menu.sharepoint | FE | n/a | `RepositoryListScreen.tsx` `Head`: SharePoint row now reads `sp.row` (Connect SharePoint / unavailable / Add from SharePoint) |
| t.07 | (none — new unit coverage) | test | n/a | `repositorySharePoint.test.ts`, `sharePoint.test.ts` additions, `RepositoryListScreen.sharepoint.dom.test.ts` |

All seven done in this PR. Google Drive (LB-730) is untouched — left disabled, `why: NEXT`.
