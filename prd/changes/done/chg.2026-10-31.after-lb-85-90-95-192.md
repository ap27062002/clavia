---
id: chg.2026-10-31.after-lb-85-90-95-192
kind: change
title: The book says what the code does after LB-85, LB-90, LB-95 and LB-192
status: done
---

# The book says what the code does after LB-85, LB-90, LB-95 and LB-192

## 1. Why

Four code changes closed gaps the book had named, and left the book quoting code that is gone.

- **LB-85 (#119).** The requester's page shows every document on the request. The `shared` filter is
  gone from the browser and from the read, as the PM ruled (pm:answers.md:81).
- **LB-90 (#120).** No Follow control anywhere. The row item and the request page's button are gone,
  and the Following view is the requests where the signed-in person is on the deal team and is not
  the assignee (pm:answers.md:89). The app no longer reads or writes `followers`; the column is still
  stored, and Update Field still accepts it.
- **LB-95 (#121).** Nothing is masked (pm:answers.md:36). The deployed Update Field v7 and Signing v3
  no longer call `Mask at completion`, and the app reads no masked count. The `backend/` folder on main
  still holds the older version files, so the book quotes those and says they are older than what runs.
- **LB-192 (#122, open).** Only Word .docx files may be added, as a document or as a new version. The
  server half (`Legal Document | Add`, v6 on main) is quoted. The screen half is #122 and not on main,
  so the book names it as a gap. The owner's answer is pm:answers.md:91, the same line #122 adds.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing | added | part-4-requests/legal-activity/legal-intake-update-field.md | the rule renamed from the gap to the fix; the code masks nothing |
| legal-activity.legal-intake-update-field.r.a-move-into-done-masks-the-free-text-and-should-not | removed | part-4-requests/legal-activity/legal-intake-update-field.md | now an old id of the rule above |
| legal-activity.legal-intake-update-field.x.done-keeps-the-words | added | part-4-requests/legal-activity/legal-intake-update-field.md | the example renamed with its rule |
| legal-activity.legal-intake-update-field.x.done-masks-the-words | removed | part-4-requests/legal-activity/legal-intake-update-field.md | now an old id of the example above |
| legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the run still takes the field; no screen sends it |
| legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list | changed | part-4-requests/legal-activity/legal-intake-update-field.md | status removed: there is no Follow control |
| legal-activity.legal-intake-update-field.t.follow | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the button is gone |
| obj-lb-request.follow.r.one-mark-for-everybody-today | changed | part-4-requests/obj-lb-request/follow.md | says what the button did, quotes the code that says it is gone |
| obj-lb-request.follow.r.the-same-control-stops-following | changed | part-4-requests/obj-lb-request/follow.md | status removed, like the rest of the removed page |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | changed | part-4-requests/legal-request/00-about.md | the app does it now; `followers` is left over |
| legal-request.l.followers | changed | part-4-requests/legal-request/00-about.md | source re-pointed; nothing in the app reads it |
| legal-request.f.followers | changed | part-4-requests/legal-request/00-about.md | nothing in the app reads or writes it |
| legal-document.r.everyone-on-the-request-sees-every-document | changed | part-4-requests/legal-document/00-about.md | the code does it now |
| legal-document.conflict.nothing-shares-one | changed | part-4-requests/legal-document/00-about.md | the filter is gone |
| legal-document.r.a-document-and-each-version-is-a-docx-file | added | part-4-requests/legal-document/00-about.md | LB-192 |
| legal-document.r.a-stored-document-in-another-format-stays-as-it-is | added | part-4-requests/legal-document/00-about.md | LB-192 |
| legal-document.add | added | part-4-requests/legal-document/add.md | the action page, ported from the LB-192 branch and quoting the server on main |
| dec.2026-10-30.documents-are-docx-only | added | decisions/dec.2026-10-30.documents-are-docx-only.md | the owner's decision |
| screen.request-page.upload-their-markup | added | screens/part-4-requests.md | names legal-document.add |
| screen.request-page.upload-our-revision | added | screens/part-4-requests.md | names legal-document.add |
| screen.request-page.upload-document | changed | screens/part-4-requests.md | names legal-document.add |
| screen.request-page.follow | changed | screens/part-4-requests.md | gone from the code |
| screen.intake-list.row-follow | changed | screens/part-4-requests.md | gone from the code |
| screen.intake-list.view-following | changed | screens/part-4-requests.md | reads the deal team |
| feat.intake-list.scope.prototype-controls | changed | part-4-requests/feature-intake-list.md | Follow is not built, on purpose |
| feat.intake-requester-view.scope.shared-documents | changed | part-4-requests/feature-intake-requester-view.md | every document is listed |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The findings these changes
close are marked in `prd-work/findings.md`: `f.nothing-ever-shares-a-document-with-the-requester`
(fixed), `f.two-lists-hold-one-set-of-people-and-only-the-wrong-one-is-reachable` (mostly closed),
and the new section with `f.the-done-move-masks-free-text-the-pm-reversed` (fixed),
`f.backend-folder-lags-the-deployed-update-field` and `f.docx-only-screen-half-not-on-main`.

```change
id: chg.2026-10-31.after-lb-85-90-95-192
why: four code changes closed gaps the book named, and the book quoted code that is gone
decisions: [dec.2026-10-29.nothing-is-masked-access-is-the-protection, dec.2026-10-30.documents-are-docx-only]
added: [legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing, legal-activity.legal-intake-update-field.x.done-keeps-the-words, legal-document.r.a-document-and-each-version-is-a-docx-file, legal-document.r.a-stored-document-in-another-format-stays-as-it-is, legal-document.add, dec.2026-10-30.documents-are-docx-only, screen.request-page.upload-their-markup, screen.request-page.upload-our-revision]
changed: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list, legal-activity.legal-intake-update-field.t.follow, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.follow.r.the-same-control-stops-following, legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, legal-request.l.followers, legal-request.f.followers, legal-document.r.everyone-on-the-request-sees-every-document, legal-document.conflict.nothing-shares-one, screen.request-page.upload-document, screen.request-page.follow, screen.intake-list.row-follow, screen.intake-list.view-following, feat.intake-list.scope.prototype-controls, feat.intake-requester-view.scope.shared-documents]
removed: [legal-activity.legal-intake-update-field.r.a-move-into-done-masks-the-free-text-and-should-not, legal-activity.legal-intake-update-field.x.done-masks-the-words]
```
