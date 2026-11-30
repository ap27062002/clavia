---
id: chg.2026-12-01.lb-1204-a-version-on-a-deleted-document-is-refused
kind: change
title: A new version on a deleted document is refused with "that document was deleted" (LB-1204)
slice: slice.lb-1204-a-version-on-a-deleted-document-is-refused
status: open
---

# A new version on a deleted document is refused with "that document was deleted"

## 1. Why
Atlas LB-1204, decided by engineering (Harshal Kotti) on 2026-11-30, built on QA in Legal Document | Add v55
on 2026-12-01. The rule was written as today's code with no decision; this makes it decided and names the case
the code missed (a row that is gone).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.add.r.refuses-a-deleted-document | changed | part-4-requests/legal-document/add.md | today to decided; a gone row counts; reason and code named; decided: dec.2026-11-30.a-version-on-a-deleted-document-is-refused |
| legal-document.add.x.a-version-on-a-document-deleted-in-another-tab | added | same | its example |
| dec.2026-11-30.a-version-on-a-deleted-document-is-refused | added | decisions | engineering |
| proof.add-a-version-on-a-document-deleted-in-another-tab-is-refused | added | proofs.md | draft |

```change
id: chg.2026-12-01.lb-1204-a-version-on-a-deleted-document-is-refused
why: engineering decided LB-1204 on 2026-11-30 and it was built on QA on 2026-12-01
decisions: [dec.2026-11-30.a-version-on-a-deleted-document-is-refused]
added: [dec.2026-11-30.a-version-on-a-deleted-document-is-refused, legal-document.add.x.a-version-on-a-document-deleted-in-another-tab]
changed: [legal-document.add.r.refuses-a-deleted-document]
removed: []
```

The rows are in full on part-4-requests/legal-document/add.md.
