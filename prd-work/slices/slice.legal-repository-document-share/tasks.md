---
id: tasks.legal-repository-document-share
kind: tasks
slice: slice.legal-repository-document-share
change: chg.2026-11-15.repository-share
planned_by: the LB-864 build agent
status: done
---

# Tasks: slice.legal-repository-document-share

One page-layer task set, frontend only (app/src). No backend entity changes: the automations are live on QA (Pranshu Lakhotia, Atlas LB-864).

| task | rows | proofs | side | entity | agent | order |
|---|---|---|---|---|---|---|
| task.1 the row menu by access | legal-repository-document.share.r.only-the-owner-and-legal-admin-share; legal-repository-document.r.viewer-and-editor | none yet | frontend | app/src/clavia/repository/repositoryRowMenu.ts, RepositoryListScreen.tsx | this session | 1 |
| task.2 the read-only details page and noAccess | legal-repository-document.r.viewer-and-editor; legal-repository-document.r.a-document-has-its-own-address | none yet | frontend | app/src/clavia/repository/RepositoryDocumentPage.tsx | this session | 2 |
| task.3 the Share dialog and its data layer | legal-repository-document.share and its six rules | none yet | frontend | app/src/clavia/repository/RepositoryShareDialog.tsx, app/src/data/repository.ts | this session | 3 |

Proofs: the rules this slice builds name no proof row yet (`proofs: []`), so the write-proofs step is owed for them; the unit tests in app/src/clavia/repository/repositoryShare.test.ts and app/src/data/repository.test.ts check each rule meanwhile.
