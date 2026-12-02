---
id: book.answer-canvas-copy-or-show-a-clean-copy
kind: generated
title: What happens when someone does this: Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu
status: generated
---

# What happens when: Copy the clean draft or the issues summary, or show the clean copy, from the editor's More menu

Action `canvas.copy-or-show-a-clean-copy`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/copy-or-show-a-clean-copy.md](../part-1-chat/canvas/copy-or-show-a-clean-copy.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Copy clean draft" on The document editor, the target (ours: not built yet. the More menu); "Copy issues summary" on The document editor, the target (ours: not built yet. the More menu); "Show clean copy" on The document editor, the target (ours: not built yet. the More menu).
- **Where the code starts it:** `screen.document-editor.more-copy-clean-draft`, `screen.document-editor.more-copy-issues-summary`, `screen.document-editor.more-show-clean-copy`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

Three items of the editor's More menu only copy or show the review: Copy clean draft, Copy issues summary and Show clean copy. They change nothing. The other three items settle the review, and are canvas.settle-every-change. What each copy holds is q.canvas-what-the-copy-items-hold.

(from [part-1-chat/canvas/copy-or-show-a-clean-copy.md](../part-1-chat/canvas/copy-or-show-a-clean-copy.md))

## 2. Rules it follows

#### canvas.copy-or-show-a-clean-copy.r.the-review-can-be-copied-clean-or-as-an-issues-summary · The More menu copies the clean draft, or the issues as a summary
**When** a person presses Copy clean draft or Copy issues summary on the editor's More menu, **the system shall** put on their clipboard the clean draft, or a summary of the issues, and **shall** change nothing in the document.
- Status: decided; open: q.canvas-what-the-copy-items-hold.
- Example canvas.copy-or-show-a-clean-copy.x.the-clean-draft-is-copied: Given a redline of the Northwind NDA with nine changes, three accepted and six open. When the lawyer presses Copy clean draft, then Copy issues summary. Then the clipboard first holds the document with no marks, then a summary of the issues; the nine changes are as they were: three accepted and six open; read back: pasting into an email shows the text she copied, and the change column still shows six open cards.

#### canvas.copy-or-show-a-clean-copy.r.the-clean-copy-can-be-shown · Show clean copy shows the document without its marks, and changes nothing
**When** a person presses Show clean copy on the editor's More menu, **the system shall** show the document without its tracked-change marks, and **shall** leave every change as it was, so reading the clean copy decides nothing.
- Status: decided; open: q.canvas-what-the-copy-items-hold.
- Example canvas.copy-or-show-a-clean-copy.x.the-clean-copy-is-shown: Given the same redline. When the lawyer presses Show clean copy. Then the page shows the document with no struck or underlined words; read back: turning the marks back on shows the same three accepted and six open changes.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: n/a, it reads no other stored thing; it copies the document in the panel.
- **empty-input**: [q.canvas-what-the-copy-items-hold](../part-1-chat/canvas/00-about.md). Open question: In the shared Chat prototype Copy clean draft copies the page with deleted words, tables, the note under the title and the section headings left out; the title and the clause headings stay. Copy issues summary copies a header, then one entry per change with its number, risk, clause, action and status, then its reason and the playbook position. Show clean copy changes its own label to "Show all markup". If the browser blocks copying, a message says "Copy was blocked by the browser. Select the text in the page and copy it." Is that what each holds?
- **outside**: n/a, the copy goes to the person's own clipboard; nothing is sent.
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-what-the-copy-items-hold](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype Copy clean draft copies the page with deleted words, tables, the note under the title and the section headings left out; the title and the clause headings stay. Copy issues summary copies a header, then one entry per change with its number, risk, clause, action and status, then its reason and the playbook position. Show clean copy changes its own label to "Show all markup". If the browser blocks copying, a message says "Copy was blocked by the browser. Select the text in the page and copy it." Is that what each holds? If no answer: as the shared Chat prototype does.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
