---
id: chg.2026-11-03.edit-in-place
kind: change
title: A request's document is typed into in place, and Save as Version freezes it
status: open
---

# A request's document is typed into in place, and Save as Version freezes it

## 1. Why
LB-76's test run on 2026-11-03 showed `/api/doc` answers on orbit UAT, so a document added since has a
live doc the app can read and write. Vinay Khatri asked for it to be typed into on the request page, as
the reference's document artifact is, with no Edit, Save or Cancel
(prd-work/pm/request-2026-11-03-edit-in-place.md), and chose autosave with Save as Version, legal side
only. Two action pages are added; Save Version's page was owed.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place | added | part-4-requests/legal-document/edit-in-place.md | typing into the newest version in place |
| legal-document.save-version | added | part-4-requests/legal-document/save-version.md | Save as Version |
| feat.intake-documents.scope.edit-in-place | added | part-4-requests/feature-intake-documents.md | in |
| feat.intake-documents.scope.save-version | added | part-4-requests/feature-intake-documents.md | in |
| feat.intake-documents.step.edit-in-place | added | part-4-requests/feature-intake-documents.md | the step |
| feat.intake-documents.step.save-version | added | part-4-requests/feature-intake-documents.md | the step |
| screen.request-page.live-doc | added | screens/part-4-requests.md | the editable newest version |
| screen.request-page.live-doc-clash | added | screens/part-4-requests.md | Use theirs, Keep mine |
| screen.request-page.read-only-reason | added | screens/part-4-requests.md | why it cannot be typed into |
| screen.request-page.version-save | added | screens/part-4-requests.md | Save as Version |
| dec.2026-11-03.a-document-is-typed-into-in-place | added | decisions/ | autosave and Save as Version |
| dec.2026-11-03.only-legal-types-into-a-document | added | decisions/ | legal side only |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.edit-in-place
why: a request's document is typed into in place, and Save as Version freezes it
decisions: [dec.2026-11-03.a-document-is-typed-into-in-place, dec.2026-11-03.only-legal-types-into-a-document]
added: [legal-document.edit-in-place, legal-document.save-version, feat.intake-documents.scope.edit-in-place, feat.intake-documents.scope.save-version, feat.intake-documents.step.edit-in-place, feat.intake-documents.step.save-version, screen.request-page.live-doc, screen.request-page.live-doc-clash, screen.request-page.read-only-reason, screen.request-page.version-save]
changed: []
removed: []
```

See the pages named above.
