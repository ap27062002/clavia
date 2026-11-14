---
id: dec.2026-11-13.the-request-document-is-view-only
kind: decision
title: A request's document is view only, shown as its Word file; every edit, accept and reject is made in Word
status: agreed
---

# A request's document is view only, shown as its Word file; every edit, accept and reject is made in Word

## 1. Question
Vinay Khatri asked on 2026-11-11 for the request's document pane to only view the version's Word
file, drawn by docx-preview, and on 2026-11-12 for it to stay view only for now, writing later
(pm:request-2026-11-11-view-only-docx-preview.md "we are going to only viewing and will allow write later").
That reverses dec.2026-11-03.a-document-is-typed-into-in-place, so the PM was asked five questions on
Atlas LB-537: view only with every edit in Word; a Word file's own comments in the view; Ask and
Playbook on a drawn file; Accept and Reject in Word only; and the panel beside a chat.

## 2. Choice

```decision
id: dec.2026-11-13.the-request-document-is-view-only
question: Should a request's document stop being edited in the app, shown as its Word file read only, with every edit, accept and reject made in Word?
options: [view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (recommended) | keep typing in place, Show changes, Accept and Reject in the app, as decided on 2026-11-03]
chosen: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only
reason: answered by Apoorva Ankit on Atlas LB-537 on 2026-11-13, one line per question, "yes" / "comments list" / "yes" / "yes" / "yes" (pm:answers.md "the request page shows each version's Word file read only, and every edit is made in Word"; pm:answers.md "a Word file's own comments are not drawn in the view; they are read in the comments list"; pm:answers.md "a tracked change is accepted or rejected in Word only; the app shows the changes and has no Accept or Reject"; pm:answers.md "the panel beside a chat shows the document's Word file read only, Clavia's changes marked, and they are accepted in Word"), following pm:request-2026-11-11-view-only-docx-preview.md "scrap the edit part if it is taking the word experience away"
door: one-way
decided_by: Apoorva Ankit (Atlas LB-537, her reply of 2026-11-13 to the comment "Five questions before PR 478 can merge")
date: 2026-11-13
answers: [q.legal-document-view-only-docx-preview, q.legal-document-view-only-word-comments, q.legal-document-view-only-ask-and-playbook-on-the-file, q.legal-document-view-only-accept-reject-in-word, q.legal-document-view-only-chat-panel]
changes: [legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file, legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn, legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view, legal-document.accept-reject-change.r.changes-are-settled-in-word, legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.the-page-follows-the-files-layout, legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy, legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
may_change_if: the PM team asks for writing in the app again; the editor is kept behind the DOCUMENT_EDITING build switch for that
```

## 3. Why
**One-way door.** It takes away decided behaviour people use (typing in place, Accept and Reject in
the app), so a person decided it, not an agent.

**What it ends, and what it keeps.** It ends, for what people see, dec.2026-11-03.a-document-is-typed-into-in-place
and the accept and reject of dec.2026-11-04.tracked-changes-are-saved-with-the-document: the rules
they decided are marked removed where this answer replaces them. The editor's code is not deleted:
Vinay Khatri asked on 2026-11-13 to keep it hidden (pm:request-2026-11-11-view-only-docx-preview.md "can we make it hidden for now"),
and the app builds it in only when DOCUMENT_EDITING is set at build time, which it is not by
default. The rest of legal-document.edit-in-place's rules are that kept editor.

**Since changed in part.** That a Word file with the newer edits is made only on a click of Show
with latest edits (the option text of q.legal-document-view-only-docx-preview) is superseded by
dec.2026-11-14.the-latest-edits-show-on-their-own (Apoorva Ankit, Atlas LB-506, 2026-11-14): the
latest edits now show on their own. The rest of this decision stands.

**Still open.** Whether a thread can start on words selected in a drawn file
(q.legal-comment-view-only-anchored-comments) was not in this answer and stays open. Whether every
version's tracked changes are shown to everyone, older versions and requesters included
(q.legal-document-view-only-tracked-changes-for-everyone), was answered yes by Apoorva Ankit on
2026-11-14: dec.2026-11-14.every-versions-tracked-changes-show-to-everyone.
