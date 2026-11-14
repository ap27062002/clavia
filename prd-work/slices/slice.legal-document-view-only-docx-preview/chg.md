---
id: chg.2026-11-11.legal-document-view-only-docx-preview
kind: change
title: The document pane shows the Word file read only; the editor is kept behind DOCUMENT_EDITING
slice: slice.legal-document-view-only-docx-preview
status: open
---

# The document pane shows the Word file read only; the editor is kept behind DOCUMENT_EDITING

## 1. Why
Vinay Khatri's requests of 2026-11-11, 2026-11-12 and 2026-11-13
(prd-work/pm/request-2026-11-11-view-only-docx-preview.md): only view the document in the pane,
drawn by docx-preview with the platform's DocViewer tweaks; keep Open in Word, Download and Compare;
tracked changes always shown; and keep the editor's code, hidden, instead of removing it. It reverses
decided rows, so no rule changes until the PM answers. The rows this slice builds were put in the book
first by chg.2026-11-13.view-only-document: seven open questions and the view-only pane's screen rows.

Built: one build switch, DOCUMENT_EDITING (`VITE_DOCUMENT_EDITING=1`), off by default
(`fe:clavia/intake/documentEditing.ts`). Off, the request page and the chat's side panel draw
VersionDocxView, the Playbook and Ask tabs write nothing (`writeLock`), and a version with no Word
file shows its stored text with its tracked changes red and green (TrackedLine). On, both draw main's
editor unchanged, its parts loaded on first use (`editorParts`). Nothing on the backend changes and
nothing stored changes: the live doc, its tracked changes and the threads stay as they are.

Which file the view shows (`fe:clavia/intake/versionDocx.ts`): a saved comparison, its stored .docx
(old PDF comparisons keep their redline rows); an older version, its stored file; "v<n> with edits",
its stored file, with Show with edits making the Word file from the snapshot on the click; the newest
version, its stored file, and when the live doc has words that file lacks, a line says so and Show
with latest edits makes the Word file Download makes, on the click only. Opening a version makes no
file.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-document-view-only-docx-preview | changed | part-4-requests/legal-document/edit-in-place.md | built as its recommended option, behind the switch; open |
| q.legal-document-view-only-word-comments | changed | part-4-requests/legal-document/edit-in-place.md | built as recommended (no Word comments drawn); open |
| q.legal-document-view-only-ask-and-playbook-on-the-file | changed | part-4-requests/legal-document/edit-in-place.md | built as recommended; with the switch off the tabs also write nothing; open |
| q.legal-document-view-only-tracked-changes-for-everyone | changed | part-4-requests/legal-document/edit-in-place.md | built as recommended; answered yes 2026-11-14 (dec.2026-11-14.every-versions-tracked-changes-show-to-everyone) |
| q.legal-document-view-only-accept-reject-in-word | changed | part-4-requests/legal-document/accept-reject-change.md | built as recommended, behind the switch; open |
| q.legal-document-view-only-chat-panel | changed | part-4-requests/legal-document/propose-edits-by-chat.md | built as recommended, behind the switch; open |
| q.legal-comment-view-only-anchored-comments | changed | part-4-requests/legal-comment/00-about.md | built as recommended, behind the switch; open |
| screen.request-page.version-docx | changed | screens/part-4-requests.md | built: VersionDocxView |
| screen.request-page.version-docx-behind | changed | screens/part-4-requests.md | built: the line and its button |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | changed | part-4-requests/legal-document/edit-in-place.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn | changed | part-4-requests/legal-document/edit-in-place.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view | changed | part-4-requests/legal-document/edit-in-place.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.accept-reject-change.r.changes-are-settled-in-word | changed | part-4-requests/legal-document/accept-reject-change.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | changed | part-4-requests/legal-document/propose-edits-by-chat.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | changed | part-4-requests/legal-document/edit-in-place.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | changed | part-4-requests/legal-document/edit-in-place.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change | changed | part-4-requests/legal-document/accept-reject-change.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.accept-reject-change.r.accept-all-and-reject-all | changed | part-4-requests/legal-document/accept-reject-change.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.accept-reject-change.r.show-clean-copy | changed | part-4-requests/legal-document/accept-reject-change.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | changed | part-4-requests/legal-document/propose-edits-by-chat.md | decided: dec.2026-11-13.the-request-document-is-view-only: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-view-only-docx-preview
why: the request's document is view only for now, and the editor is kept behind DOCUMENT_EDITING
decisions: [dec.2026-11-13.the-request-document-is-view-only]
added: []
changed: [q.legal-document-view-only-docx-preview, q.legal-document-view-only-word-comments, q.legal-document-view-only-ask-and-playbook-on-the-file, q.legal-document-view-only-tracked-changes-for-everyone, q.legal-document-view-only-accept-reject-in-word, q.legal-document-view-only-chat-panel, q.legal-comment-view-only-anchored-comments, screen.request-page.version-docx, screen.request-page.version-docx-behind, legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file, legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn, legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view, legal-document.accept-reject-change.r.changes-are-settled-in-word, legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.the-page-follows-the-files-layout, legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy, legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
removed: []
```

The questions and rows are written in full on their pages (chg.2026-11-13.view-only-document). No rule
changes status until they are answered.
