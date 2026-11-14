---
who: Vinay Khatri
date: 2026-11-11
kind: request
part: part-4-requests
source: said in chat (Claude Code session), 2026-11-11, asking for a draft PR
---

# Request: the document pane only views the Word file, drawn by docx-preview

Vinay Khatri's words, as given:

create a PR where we only support view functionality in the preview with docx-preview scrap the edit part if it is taking the word experience away , check from the www repo of tweeks we made to the library for perfect word experience keep other things like opening in word , download and compare functionalities intact create this PR then test it with agent and review it too

## What this says, read plainly

1. The document pane on a request shows the version's Word file, drawn with docx-preview, read only.
2. Typing into the document in the app ("the edit part") is taken out where it costs the look of the
   Word file.
3. The docx-preview tweaks the platform made in the `www` repo (its DocViewer) are reused, so the
   file looks as it does in Word.
4. Open in Word, Download and Compare stay as they are.

## What this does not decide, and must not be read into it

- It removes behaviour the book holds as decided: edit-in-place, accept and reject in the app,
  reviewing Clavia's proposed edits in the app, and comments anchored to selected words. The PM has
  not yet confirmed each of these goes. Each is an open question on its book page:
  q.legal-document-view-only-docx-preview, q.legal-document-view-only-accept-reject-in-word,
  q.legal-document-view-only-chat-panel, q.legal-comment-view-only-anchored-comments.
- It says nothing about stored data: the live doc, its tracked changes and the comment threads are
  kept as they are. Nothing is deleted.
- The change ships as a DRAFT PR, waiting on the PM's answers.

## Two more questions for the PM (from the review of the draft, 2026-11-11; on legal-document/edit-in-place.md)

- **q.legal-document-view-only-word-comments: show a file's own Word comments in the view?** The
  platform's viewer draws them (a 💬 marker with a popover). Here they are OFF for every file shown,
  stored or made: a stored file carries every Word comment written into it, and drawing them would
  show each one to everyone who opens the version, where Download gives each person only the threads
  they may read (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned). Options: (1) off,
  as built (recommended until access is settled); (2) on, for legal only; (3) on, filtered per person
  (needs the file made per person, which means a write on every view).
- **q.legal-document-view-only-ask-and-playbook-on-the-file: the Ask and Playbook tabs lose the page.**
  The drawn Word file sits in a sandboxed frame the page cannot read or select in, so Ask Clavia's
  "ask about the selected words", its go-to-clause, and the Playbook pane's clause highlight do
  nothing on a drawn file (they still work on a version shown as plain text). Options: (1) accept
  the loss while the view is read only (as built); (2) keep the editor's page for these tabs; (3) a
  frame the page can read (same origin, still no scripts), built later.
- **Opening a version makes no file.** When the newest version's live doc has words its stored file
  lacks, the pane shows the stored file with the line "This shows the file as uploaded. Edits made
  since v<n> was uploaded aren't shown." and a Show with latest edits button; the Word file with the
  edits is made only on that click, for the person who clicks. Built this way; the PM may prefer
  another way.

## 2026-11-12: view only for now, and tracked changes always on

Vinay Khatri's words, as given (said in chat, Claude Code session, 2026-11-12):

what it does right now we are going to only viewing and will allow write later , so keep that in mind , also we will be keeping the tracking on right now always so check this

### What this says, read plainly

1. For now the document pane only views; writing in the app comes back later.
2. Tracked changes are always shown: there is no way to hide them or show a clean copy.
3. Checked in the draft: the Word file's view draws every tracked change (`renderChanges: true`, no
   switch to hide them), and files the export makes keep each mark as a real Word change. The
   stored-text view (a version with no Word file) drew its text with the mark tags as words; it now
   draws insertions underlined green and deletions struck red, with who and when on hover, and
   Clavia's changes named as Clavia.

### What this does not decide

- Nothing here is decided. It is added to the open questions q.legal-document-view-only-docx-preview
  and q.legal-document-view-only-accept-reject-in-word: "for now view only, writing later; tracked
  changes always shown (no hide/clean view)".
- When writing comes back, whether Track changes is always on (no off switch) is a question for the
  PM (see prd-work/findings.md, f.2026-11-12-track-changes-always-on-when-writing-returns).

## 2026-11-13: keep the editor's code, hidden, instead of removing it

Vinay Khatri's words, as given (said in chat, Claude Code session, 2026-11-13):

why are we removing the edit code can we make it hidden for now so that when this requirement comes we dont have to do all this again pls check this

His earlier words (2026-11-12), which this builds on:

what it does right now we are going to only viewing and will allow write later , so keep that in mind , also we will be keeping the tracking on right now always

### What this says, read plainly

1. The editor's code is not removed. It is kept, hidden, so turning writing back on later needs no
   rebuild of it.
2. What people see does not change: the document pane and the chat's side panel stay view only.
3. Built this way: one build switch, DOCUMENT_EDITING (`VITE_DOCUMENT_EDITING=1` at build time turns it
   on), off by default (fe:clavia/intake/documentEditing.ts). Off, the pane draws the version's Word
   file (VersionDocxView). On, the request page and the chat's side panel draw the editor exactly as on
   main: typing in place, Show changes with Accept and Reject, the Word clash bars, the read-only reason
   line, Show as uploaded / with edits. The editor's files and tests are back unchanged, and load only
   when the switch is on.

### What this does not decide

- Nothing here is decided. Whether and when editing comes back stays with the PM:
  q.legal-document-view-only-docx-preview (open). Turning the switch on is that decision and a deploy.
- The book's screen rows for the editor quote its code again, and say it is hidden behind the switch
  until the PM answers.
