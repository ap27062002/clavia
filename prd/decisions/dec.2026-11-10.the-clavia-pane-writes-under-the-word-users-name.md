---
id: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name
kind: decision
title: What the Clavia pane writes into Word is under the Word user's name, and Clavia keeps the true author
status: agreed
---

# What the Clavia pane writes into Word is under the Word user's name, and Clavia keeps the true author

## 1. Question
With the Clavia pane open in Word, the page's changes and Clavia's comments reach Word in seconds
(LB-535, LB-433). Word only lets the pane write under the name of whoever has Word open: a tracked
change Ana typed on the page shows in Word as Roger's, and Ana's reply shows as Roger's with
"Ana Ortiz: " in front. Clavia itself keeps Ana as the author. Is that acceptable?

## 2. Choice

```decision
id: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name
slice: slice.legal-document-word-live-sync
question: Is it acceptable that what the Clavia pane writes into Word shows under the Word user's name, while Clavia keeps the true author?
options: [yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies; no: write the page's changes into Word untracked, so no wrong name is shown, keeping the name in front of comments; no: do not carry the page's changes into an open Word, back to the next Open in Word; no: write the page's changes into Word tracked under the Word user, and also add a Word comment on each naming the true author]
chosen: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies
reason: pm:answers.md "yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name]
cases: [legal-comment.sync-comment~kind.legal-comment-origin.in-word, hp.pane-writes-under-word-user]
changes: [legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name, legal-comment.sync-comment~kind.legal-comment-origin.in-word]
row_answer: keep
rule_text:
- legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name: **When** the Clavia pane writes the page's changes into the open document, or a Clavia comment, reply or thread, **the system shall** write it under the name of whoever has Word open, as Office.js allows: a tracked change typed on the page by another person shows in Word as the Word user's, and a Clavia comment or reply shows under the Word user's name with "<name>: " in front of its words. Clavia keeps and shows the true author on the document and on the thread.
reference: pm:answers.md "yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies"
reference_option: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies
door_tests:
- stored data: no, Clavia keeps the true author on the thread and the version; only Word's copy carries the Word user's name
- people part way: no, nothing waits on it
- deletes data: no, nothing is removed
- sends to real people: yes, the pane writes into a file other people open, outside the app, under a name that is not the author's
- money: no, nothing is charged
- law or privacy: yes, tracked changes and comments in a contract are a record of who proposed what, and one person's words appear under another's name
- permissions: no, the same people may edit and comment
may_change_if: Office.js lets an add-in name another author on a tracked change or comment, or a counterparty or the legal team objects to a change shown under the wrong name
```

## 3. Why

### 1. Restate the case
Roger has the Northwind NDA open in Word with the Clavia pane open. Ana changes a clause on the
request page and replies to a comment in Clavia. Within seconds the pane writes both into Roger's
Word: the change as a tracked change credited to Roger, the reply under Roger with "Ana Ortiz: " in
front. Clavia keeps Ana as the author. Rows: legal-comment.sync-comment~kind.legal-comment-origin.in-word,
hp.pane-writes-under-word-user.

### 2. Who is hurt, and how many
Everyone who reads the Word file: the Word user, and anyone the file is shared with. Every page change
and Clavia comment or reply made while one pane is open: at a 2 s round, up to 30 writes a minute per
open pane, each under 1 name that is not the author's.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered on Atlas LB-433 on 2026-11-10 ("1>1", the first
option), saved at pm:answers.md:358: pm:answers.md "yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies".

### 4. What our code does today
On the PR branch the page's tracked changes are written with Track Changes on
(fe:word/live/officePort.ts "if (canTrack) doc.changeTrackingMode = (on ? 'TrackAll' : 'Off') as Word.ChangeTrackingMode"),
and comments get the author's name in front. Book rule:
legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name.

### 5. Options
1. Keep it: Clavia shows the true author, Word shows the Word user, with the name in front of comments and replies (chosen).
2. Write the page's changes into Word untracked; comments keep the name in front.
3. Do not carry the page's changes into an open Word; back to the next Open in Word.
4. Tracked under the Word user, plus a Word comment on each naming the true author.

### 6. Cost to people part way through
None: no one waits on this. The pick is what the PR branch already builds.

### 7. Data shape and undo
No stored shape changes. Another pick later is a change to the pane's code; what was already written
into Word files stays there under the Word user's name, which cannot be taken back.

### 8. Law and privacy
n/a: no statute names it; the risk is the contract record of who proposed what. The PM accepted it,
with the name in front of comments and replies and the true author kept in Clavia.

### 9. Pick and why
Option 1, the PM's answer. It is what Office.js allows, the name in front tells the reader who wrote a
comment, and Clavia keeps the true record. Pre-mortem: three months later a counterparty reads a
change as Roger's that Ana made. Guard: Clavia's version history and thread name Ana; may_change_if
covers a later objection.

### 10. Proof that it works
Given Roger has the Northwind NDA open in Word with the pane open
When Ana changes "two years" to "three years" on the page and replies "Fees are out." in Clavia
Then within 10 seconds Word shows "three years" as a tracked change whose author (read back from Word's track-changes list) is Roger, and the reply as "Ana Ortiz: Fees are out." under Roger; and Clavia shows both as Ana's
