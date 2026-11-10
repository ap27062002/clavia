---
id: chg.2026-11-10.legal-document-word-live-sync
kind: change
title: With the Clavia pane open in Word, Word and the request page meet in seconds, for the words and comment changes
slice: slice.legal-document-word-live-sync
status: open
skill_version: git:none files:e3b0c442
---

# With the Clavia pane open in Word, Word and the request page meet in seconds

## 1. Why
Apoorva Ankit asked on LB-535 and LB-433 for Word and the app to meet in under 10 seconds, for the words and for
comment changes. The book rows came in first (chg.2026-11-10.lb-535-lb-433-word-live-sync, decided by her in
dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open); this slice builds them and keeps
their text. App: `fe:word/live/`, `fe:word/WordPane.tsx`, `fe:data/liveSync.ts`, `fe:data/wordAddinSync.ts`,
`fe:clavia/intake/LiveDocEditor.tsx`, `fe:clavia/intake/RequestPage.tsx`. Backend: the Sync Now and Word Add-in
automations, exported in `backend/entities/`. Whose name is on what the pane writes, sessions already open, and what a pane merge credits were answered by her on LB-433 on 2026-11-10.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | changed | part-4-requests/legal-document/edit-in-place.md | target text kept (added by chg.2026-11-10.lb-535-lb-433-word-live-sync); the code must follow it; why: request, t.01, t.02, t.04, t.05 |
| legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | changed | part-4-requests/legal-document/edit-in-place.md | target text kept (added by chg.2026-11-10.lb-535-lb-433-word-live-sync); the code must follow it; why: request, t.11, t.12, t.13, t.14 |
| legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name | changed | part-4-requests/legal-document/edit-in-place.md | decided by the PM, so the rule is decided; why: t.07, t.15, h.03; decided: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies |
| legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways | changed | part-4-requests/legal-comment/sync-comment.md | target text kept (one sentence added by the same book change); the old timing stands with the pane closed; why: t.08 |
| legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds | changed | part-4-requests/legal-comment/sync-comment.md | target text kept (added by chg.2026-11-10.lb-535-lb-433-word-live-sync); the code must follow it; why: request, t.08, t.09, t.10, h.01 |
| legal-comment.sync-comment~kind.legal-comment-origin.in-word | changed | part-4-requests/legal-comment/sync-comment.md | decided: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.legal-document-word-live-sync
why: the PM asked for Word and the app to meet in under 10 seconds; the Clavia pane in Word and the page's 2 s ask build it
decisions: [dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting, dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name, dec.2026-11-10.word-sessions-already-open-get-the-pane-timing]
added: []
changed: [legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open, legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name, legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways, legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds, legal-comment.sync-comment~kind.legal-comment-origin.in-word]
removed: []
```

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds · With the Clavia pane open in Word, Word and the page meet in seconds
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** send Word's words to Clavia about a second after the typing stops, so they show on the request page within about 6 to 8 seconds, and **shall** every 2 seconds write the page's saved changes into the open document as tracked changes, so they show in Word within about 2 to 4 seconds. It **shall not** write into a paragraph the Word user's cursor is in, nor one whose neighbours Word no longer has: that change waits for the next round. **While** the pane is closed or hidden, Word's words reach the page in about a minute, when Word for the web saves the file, and the page's changes reach Word the next time the document is opened in Word.

#### legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open · The page asks for a sync every 2 seconds while the document is open in Word
**While** a document is open on the request page, its browser tab is in view, and somebody has it open in Word, **the system shall** every 2 seconds ask Clavia to take in what the page saved, ready for the Clavia pane in Word, then read the paragraphs that moved (legal-document.edit-in-place.r.others-saved-words-reach-the-page), in place of the usual 5 seconds. A round that fails waits twice as long before the next, up to a minute, and a failed ask never stops the page's own reading.

#### legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name · Whose name is on what the Clavia pane writes into Word
**When** the Clavia pane writes the page's changes into the open document, or a Clavia comment, reply or thread, **the system shall** write it under the name of whoever has Word open, as Office.js allows: a tracked change typed on the page by another person shows in Word as the Word user's, and a Clavia comment or reply shows under the Word user's name with "<name>: " in front of its words. Clavia keeps and shows the true author on the document and on the thread.

### part-4-requests/legal-comment/sync-comment.md, 2. Rules

#### legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways · A reply, a resolve or a delete on either side reaches the other, on each direction's own timing
**When** somebody replies, resolves, reopens or deletes a synced thread on either side, **the system shall** carry that same change to the other side — the pull direction at the next sync, within a minute or two, the push direction once Word has no unsaved changes left open — so the two never disagree about whether a thread is open, replied, resolved or gone, even though neither direction is promised within a fixed minute. While somebody has the document open in Word, SharePoint refuses Clavia's write, so a change made in Clavia does not reach Word until everyone has closed it, and a resolve says so on screen (legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait). With the Clavia pane open in Word, the change crosses in seconds instead (legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds).

#### legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds · With the Clavia pane open in Word, comment changes cross in seconds both ways
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** every 2 seconds compare Word's comments with Clavia's threads, and **shall** carry a resolve, a reopen, a reply, a new comment or a delete made on either side to the other within seconds, in place of the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways: a change made in Word goes to Clavia with Word's file, and a change made in Clavia is made in the open document by the pane. A new Clavia comment goes on the words it quotes, at the same occurrence; one whose words Word no longer has waits for the next round. **While** the pane is closed or hidden, the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways stands.

