---
id: chg.2026-11-13.view-only-document
kind: change
title: The request's document is view only for now; the editor is kept behind a build switch
status: open
---

# The request's document is view only for now; the editor is kept behind a build switch

## 1. Why
Vinay Khatri asked on 2026-11-11 for the request's document pane to only view the version's Word
file, drawn by docx-preview, and on 2026-11-12 and 2026-11-13 for it to stay view only for now, with
tracked changes always shown, and for the editor's code to be kept, hidden, rather than removed
(prd-work/pm/request-2026-11-11-view-only-docx-preview.md). The book holds editing in place as
decided, so the note first added the open questions and the screen rows of the view-only pane. Apoorva
Ankit answered five of them on Atlas LB-537 on 2026-11-13 (dec.2026-11-13.the-request-document-is-view-only):
five new rules are decided, and the six rules they replace are marked removed. The editor's screen rows say it is drawn only with the DOCUMENT_EDITING
build switch on (off by default). The build is slice.legal-document-view-only-docx-preview.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-document-view-only-docx-preview | added | part-4-requests/legal-document/edit-in-place.md | open: stop typing in place and view the Word file; why: request |
| q.legal-document-view-only-word-comments | added | part-4-requests/legal-document/edit-in-place.md | open: draw a file's own Word comments in the view or not; why: review |
| q.legal-document-view-only-ask-and-playbook-on-the-file | added | part-4-requests/legal-document/edit-in-place.md | open: Ask and Playbook lose the page on a drawn file; why: review |
| q.legal-document-view-only-tracked-changes-for-everyone | added | part-4-requests/legal-document/edit-in-place.md | answered 2026-11-14: every version's tracked changes shown to everyone (dec.2026-11-14.every-versions-tracked-changes-show-to-everyone); why: review |
| q.legal-document-view-only-accept-reject-in-word | added | part-4-requests/legal-document/accept-reject-change.md | open: accept and reject in Word only; why: request |
| q.legal-document-view-only-chat-panel | added | part-4-requests/legal-document/propose-edits-by-chat.md | open: the panel beside a chat views only; why: request |
| q.legal-comment-view-only-anchored-comments | added | part-4-requests/legal-comment/00-about.md | open: no thread started on words selected in a drawn file; why: request |
| screen.request-page.version-docx | added | screens/part-4-requests.md | the version's Word file, read only; why: request |
| screen.request-page.version-docx-behind | added | screens/part-4-requests.md | the line and button when the file lacks the app's edits; why: request |
| screen.request-page.live-doc | changed | screens/part-4-requests.md | drawn only with the DOCUMENT_EDITING switch on; why: request |
| screen.request-page.read-only-reason | changed | screens/part-4-requests.md | drawn only with the switch on; why: request |
| screen.request-document-artifact.show-changes | changed | screens/part-4-requests.md | drawn only with the switch on; why: request |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | added | part-4-requests/legal-document/edit-in-place.md | decided: each version shown as its Word file, read only; edits in Word; why: PM answer |
| legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn | added | part-4-requests/legal-document/edit-in-place.md | decided: a file's own Word comments are not drawn; why: PM answer |
| legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view | added | part-4-requests/legal-document/edit-in-place.md | decided: no selection question or Playbook highlight on the Word view; why: PM answer |
| legal-document.edit-in-place.r.tracked-changes-shown-to-everyone | added | part-4-requests/legal-document/edit-in-place.md | decided 2026-11-14: everyone who can open a version sees its tracked changes, with who and when on hover (dec.2026-11-14.every-versions-tracked-changes-show-to-everyone); why: PM answer |
| legal-document.accept-reject-change.r.changes-are-settled-in-word | added | part-4-requests/legal-document/accept-reject-change.md | decided: tracked changes settled in Word; why: PM answer |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | added | part-4-requests/legal-document/propose-edits-by-chat.md | decided: the chat panel shows the Word file; why: PM answer |
| q.legal-document-view-only-apply-from-the-tabs | added | part-4-requests/legal-document/edit-in-place.md | open: Apply, Accept and Undo in the tabs while view only; why: PM answer |
| legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | changed | part-4-requests/legal-document/edit-in-place.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | changed | part-4-requests/legal-document/edit-in-place.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |
| legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change | changed | part-4-requests/legal-document/accept-reject-change.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |
| legal-document.accept-reject-change.r.accept-all-and-reject-all | changed | part-4-requests/legal-document/accept-reject-change.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |
| legal-document.accept-reject-change.r.show-clean-copy | changed | part-4-requests/legal-document/accept-reject-change.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | changed | part-4-requests/legal-document/propose-edits-by-chat.md | marked removed, the code kept behind DOCUMENT_EDITING; why: PM answer |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.view-only-document
why: the request's document is view only for now, and the editor is kept behind a build switch
decisions: [dec.2026-11-13.the-request-document-is-view-only, dec.2026-11-14.every-versions-tracked-changes-show-to-everyone]
added: [q.legal-document-view-only-docx-preview, q.legal-document-view-only-word-comments, q.legal-document-view-only-ask-and-playbook-on-the-file, q.legal-document-view-only-tracked-changes-for-everyone, q.legal-document-view-only-accept-reject-in-word, q.legal-document-view-only-chat-panel, q.legal-comment-view-only-anchored-comments, screen.request-page.version-docx, screen.request-page.version-docx-behind, legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file, legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn, legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view, legal-document.edit-in-place.r.tracked-changes-shown-to-everyone, legal-document.accept-reject-change.r.changes-are-settled-in-word, legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file, q.legal-document-view-only-apply-from-the-tabs]
changed: [screen.request-page.live-doc, screen.request-page.read-only-reason, screen.request-document-artifact.show-changes, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.the-page-follows-the-files-layout, legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy, legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
removed: []
```

The questions, rules and screen rows are written in full on the pages named above. Five rules are decided and six are removed by dec.2026-11-13.the-request-document-is-view-only. On 2026-11-14 Apoorva Ankit answered q.legal-document-view-only-tracked-changes-for-everyone yes (dec.2026-11-14.every-versions-tracked-changes-show-to-everyone), so legal-document.edit-in-place.r.tracked-changes-shown-to-everyone is decided too, with the draft proof proof.sam-and-priya-see-bens-change-on-v1-and-v2; two questions stay open.
