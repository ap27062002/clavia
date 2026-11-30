---
id: chg.2026-11-30.lb-1289-requester-and-stakeholder-cannot-download
kind: change
title: Download is legal's own, and the requester view lists the document without it (LB-1289, LB-1290)
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Download is legal's own, and the requester view lists the document without it (LB-1289, LB-1290)

## 1. Why
Atlas LB-1289 and LB-1290 came from the QA run of 2026-11-28: the book named actor.requester and
actor.stakeholder in the who_may of legal-document.download, and those two people are shown the
requester view, whose control list has no Download. The book read two ways and the case could not say
which one was right. The PM settled it on 2026-11-23 in
dec.2026-11-23.a-shared-document-posts-no-update (Nishtha Sharma): the requester view lists the
document and the requester cannot open it. The code already does that, so this holds the book fix
alone: the two actors leave who_may and the three screen rows' who-sees cells, and the two QA cases
stop expecting a control the book never gave them. No code and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.download | changed | part-4-requests/legal-document/download.md | who_may drops actor.requester and actor.stakeholder: the page they are shown lists the document and offers no Download; why: d.01, t.01, t.02 |
| screen.request-page.download | changed | screens/part-4-requests.md | who sees it is the lawyer and the legal admin, not the four actors; why: d.02, t.03 |
| screen.request-page.version-docx-behind | changed | screens/part-4-requests.md | who sees it follows the same Download, so the requester and the stakeholder leave the cell; why: d.02, t.03 |
| screen.request-document-artifact.download | changed | screens/part-4-requests.md | the panel's Download, same action, same two actors left out; why: d.02, t.03 |
| proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | changed | proofs.md | the five Non-Legal readers get the same copy by the test calling word-comment.write by hand, since the page they are shown draws no Download, and the three legal actors keep pressing it; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1289-requester-and-stakeholder-cannot-download
why: the book named the requester and the stakeholder in Download's who_may while the page they are shown offers no Download, and the PM settled on 2026-11-23 that the requester view lists the document and the requester cannot open it
bug: bug.download-names-the-people-its-page-never-offers-it-to
decisions: []
added: []
changed: [legal-document.download, screen.request-page.download, screen.request-page.version-docx-behind, screen.request-document-artifact.download, proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people]
removed: []
```

### part-4-requests/legal-document/download.md, 1. What it does

who_may is [actor.lawyer, actor.legal-admin]. The requester and the stakeholder leave it: the page
those two are shown is the requester view, which lists the document and offers no Download
(dec.2026-11-23.a-shared-document-posts-no-update, Nishtha Sharma: "the requester view lists the
document and the requester cannot open it"; feat.intake-requester-view.scope.shared-documents).

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.download | Download (aria-label), and Download on the document's ⋯ menu for the newest version | the toolbar of the document pane | legal-document.download | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "onClick={() => download(doc, ver)}" |
| screen.request-page.version-docx-behind | a line above the version's Word file: "Updating to the latest edits…" while the Word file with the latest words is made on its own; "The latest edits couldn’t be shown: <reason>" with Try again when that fails; a line saying the file on show lacks edits, with Show with edits (a version typed into before the next upload) or Show with latest edits (a live doc whose revision cannot be read) | above the version's Word file. Since dec.2026-11-14.the-latest-edits-show-on-their-own the latest edits show on their own (legal-document.edit-in-place.r.the-latest-edits-show-on-their-own): when the live doc moves past the file on show, the Word file is made a few seconds after the edits stop and swapped in, the file on show kept until the new one is drawn (with no file on show yet, the pane says Opening the document… instead of this line, screen.request-page.version-docx); the stored upload stays while the live doc has not moved. Show with edits and Show with latest edits remain clicks; the view is decided by dec.2026-11-13.the-request-document-is-view-only and drawn while the DOCUMENT_EDITING build switch is off (the default); with it on, the kept editor is drawn instead (screen.request-page.live-doc). The file is the one Download gives (`Legal Document \| Word Comments` op write), for the person viewing | legal-document.download | actor.lawyer, actor.legal-admin | pm:answers.md "show as soon as changes are done" · fe:clavia/intake/VersionDocxView.tsx "{view.building ? 'Making the Word file…' : view.behind.action}" · fe:clavia/intake/VersionDocxView.tsx "<span>{updatingShown ? UPDATING_LINE : ''}</span>" |
| screen.request-document-artifact.download | Download (aria-label) | the panel's header | legal-document.download | actor.lawyer, actor.legal-admin | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "onClick={() => download(doc, ver)}" |