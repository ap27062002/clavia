---
slice: slice.legal-document-open-in-editor
kind: today-check
checker: today-checker (fresh agent, wrote nothing in this slice)
made_at: 2026-11-06T14:30:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: the request page says nothing when the Word file is behind the page

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.07 (6 of 7 claims).

All reads are of origin/main (`git show origin/main:app/src/...`), not the working tree.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | RequestPage.tsx:437-450 maps editorFile to since, version, by and `error: d.editorFile.syncError`; nothing else from editorFile; `git grep "\.behind"` in app/src at origin/main: no hits |
| t.02 | yes | yes | yes | openWord at RequestPage.tsx:2191: on `result.ok && result.url` it calls sendTab, refresh(legalDocument), return; no field of the answer other than ok/url/code/error is read |
| t.03 | yes | yes | yes | RequestPage.tsx:3349-3370: `rqp-old` shows only when `at !== latestI`; on latest only the `editWhy` bar; editBlockedBy (liveDoc.ts:81-89) has six reasons, none about Word |
| t.04 | yes | yes | yes | intakeRecords.ts:300-328, LegalEditorFile ends at `syncError?: string`; no `behind` or `rebuildError` field |
| t.05 | yes | yes | yes | onWrote (RequestPage.tsx:3393) calls wroteInto (1557-1568): stores the edit time in localStorage and asks the restart-approval leave question; nothing about Word |
| t.07 | yes | yes | yes | absence: `git grep rebuildError` over origin/main app/src gives 0 hits; the type has no such field |
