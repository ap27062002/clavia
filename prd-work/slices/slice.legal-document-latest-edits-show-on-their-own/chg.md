---
id: chg.2026-11-14.latest-edits-show-on-their-own
kind: change
title: The latest edits to a request's document show on their own
slice: slice.legal-document-latest-edits-show-on-their-own
status: open
---

# The latest edits to a request's document show on their own

## 1. Why
Apoorva Ankit answered on Atlas LB-506 on 2026-11-14: pm:answers.md "show as soon as changes are done".
Recorded as dec.2026-11-14.the-latest-edits-show-on-their-own. The fix touches app/src only:
`fe:clavia/intake/versionDocx.ts` (the poll, the follower that makes the file after the edits settle,
one make per person per revision, and the seam `useWordCopySource` where a Word copy read from
SharePoint can plug in later) and `fe:clavia/intake/VersionDocxView.tsx` (the Updating line, the
failure line with Try again, and a swap that keeps the file on show until the next is drawn). No
backend change: the same `Legal Document | Doc API` read and `Legal Document | Word Comments` write.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | added | part-4-requests/legal-document/edit-in-place.md | the latest edits show on their own |
| legal-document.edit-in-place.x.ana-sees-bens-word-edit-without-a-click | added | part-4-requests/legal-document/edit-in-place.md | its example |
| q.legal-document-latest-edits-show-on-their-own | added | part-4-requests/legal-document/edit-in-place.md | answered by Apoorva Ankit, Atlas LB-506 |
| screen.request-page.version-docx-behind | changed | screens/part-4-requests.md | the Updating line and the failure line |
| screen.request-document-artifact.latest-edits-line | added | screens/part-4-requests.md | the same lines in the panel beside a chat |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.latest-edits-show-on-their-own
why: the PM asked for the latest edits to show as soon as they are made, with no click
decisions: [dec.2026-11-14.the-latest-edits-show-on-their-own]
added: [legal-document.edit-in-place.r.the-latest-edits-show-on-their-own, legal-document.edit-in-place.x.ana-sees-bens-word-edit-without-a-click, screen.request-document-artifact.latest-edits-line]
changed: [screen.request-page.version-docx-behind]
removed: []
```

The rows are on their pages in full; they are not copied here.

## 4. Tests
`app/src/clavia/intake/versionDocx.test.ts`, "LB-506: the latest edits show on their own", with fake
timers: nothing is made while the upload is current; one make after the settle; a newer revision
restarts the wait; never two makes at once; a failure keeps the last good file and waits for Try
again or a newer revision; one make per person per revision across panes; the poll runs every 12 s
only while the tab is in view, and at once when it is shown or focused again.
