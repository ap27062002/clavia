---
id: tasks.legal-repository-document-counterparty-boxes
kind: tasks
slice: slice.legal-repository-document-counterparty-boxes
change: chg.2026-11-15.repository-counterparty-free-text
planned_by: the LB-864 build agent
status: done
---

# Tasks: slice.legal-repository-document-counterparty-boxes

One page-layer task set, frontend only (app/src). No backend entity changes: the automations are live on QA (Pranshu Lakhotia, Atlas LB-864).

| task | rows | proofs | side | entity | agent | order |
|---|---|---|---|---|---|---|
| task.1 counterparties in the data layer and the list cell | legal-repository-document.r.several-counterparty-names-on-the-list | none yet | frontend | app/src/data/repository.ts, RepositoryListScreen.tsx | this session | 1 |
| task.2 the Counterparty boxes | legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name; .r.add-counterparty-adds-a-name; .r.the-cross-removes-that-name | none yet | frontend | app/src/clavia/repository/RepositoryCounterparties.tsx, RepositoryDocumentPage.tsx | this session | 2 |
| task.3 drop the dropdown and its names read | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time (removed) | none yet | frontend | app/src/data/repository.ts | this session | 3 |

Proofs: the rules this slice builds name no proof row yet (`proofs: []`), so the write-proofs step is owed for them; the unit tests in app/src/clavia/repository/repositoryShare.test.ts and app/src/data/repository.test.ts check each rule meanwhile.
