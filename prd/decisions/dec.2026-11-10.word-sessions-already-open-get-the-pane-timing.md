---
id: dec.2026-11-10.word-sessions-already-open-get-the-pane-timing
kind: decision
title: Word sessions already open when the pane ships get the seconds timing once the pane is opened
status: agreed
---

# Word sessions already open when the pane ships get the seconds timing once the pane is opened

## 1. Question
When the Clavia pane ships, some people will already have a request's document open in Word. Nothing
they have is changed or lost; once they open the Clavia pane, their words and the page's changes
cross in seconds instead of about a minute. Is that right for people already in Word?

## 2. Choice

```decision
id: dec.2026-11-10.word-sessions-already-open-get-the-pane-timing
slice: slice.legal-document-word-live-sync
question: Do Word sessions already open when the pane ships get the seconds timing once the pane is opened?
options: [yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes; no: keep the old timing for sessions opened before the release, until the document is next opened in Word]
chosen: yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes
reason: the PM's answer, Apoorva Ankit on Atlas LB-433, 2026-11-10 ("2>1", the first and recommended option), saved in the slice's questions.md
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.legal-document-word-sessions-open-when-the-pane-ships]
cases: [legal-document.edit-in-place.k.sessions-open-at-release, hp.sessions-open-at-release]
changes: [legal-document.edit-in-place.k.sessions-open-at-release]
row_answer: new-for-all
reference: silent: what happens to Word sessions already open when a faster sync ships
read:
- pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md
- pm:request-2026-11-03-edit-in-place.md
searched: [already open, open sessions, release, part way]
reference_option: none
door_tests:
- stored data: no, the editor session row keeps its shape
- people part way: yes, people with a document already open in Word get a different timing than when they opened it
- deletes data: no, nothing is removed
- sends to real people: no, nothing new leaves the app for them beyond what dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name covers
- money: no, nothing is charged
- law or privacy: no, the same people see the same words
- permissions: no, the same people may edit
may_change_if: the first pane round after a long session lands so many tracked changes at once that Word users complain
```

## 3. Why

### 1. Restate the case
On the day the pane ships, Roger already has the Northwind NDA open in Word. He keeps the old timing
until he opens the Clavia pane; then his words and Ana's changes cross in seconds. Rows:
legal-document.edit-in-place.k.sessions-open-at-release, hp.sessions-open-at-release.

### 2. Who is hurt, and how many
Only people with a document open in Word at release time: at most 1 session per document, and 0 words
lost for any of them.

### 3. What the reference product does
Silent: the PM's requests listed under read: name the timing, not this case. The PM team is the reference. Apoorva Ankit answered on Atlas LB-433 on 2026-11-10 ("2>1"):
she picked the first, recommended option, as `chosen:` above says; her answer is saved in the slice's questions.md.

### 4. What our code does today
Nothing on the PR branch tells an old Word session from a new one: the request page switches to
the 2 s ask from the editor session alone, since LB-561 the version on show's own (fe:clavia/intake/RequestPage.tsx "wordLive={versionInWord(doc.wordSessions ?? [], ver.n ?? at + 1)}"; since the view-only change only with the DOCUMENT_EDITING switch on),
and the pane's 2 s loop begins whenever it is opened (fe:word/live/loop.ts "export const POLL_EVERY_MS = 2000").

### 5. Options
1. Sessions already open get the seconds timing once the pane is opened; nothing else changes (chosen).
2. Keep the old timing for sessions opened before the release, until the document is next opened in Word.

### 6. Cost to people part way through
Option 1: faster timing, nothing lost. On the first pane round every page change saved since the
session opened lands at once in Word as tracked changes under the Word user's name. Option 2: about a
minute until they reopen, and the code must tell old sessions apart.

### 7. Data shape and undo
No data shape changes; option 1 needs no extra work. Undone by a code change.

### 8. Law and privacy
n/a: no law or duty applies; what the pane writes is covered by
dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name.

### 9. Pick and why
Option 1, the PM's answer: nothing is lost and it is what she asked for. Pre-mortem: a long session's
first round floods Word with tracked changes. Guard: each lands between its own neighbours and never
in the cursor's paragraph; may_change_if covers complaints.

### 10. Proof that it works
Given Roger opened the Northwind NDA in Word before the release
And Ana changed 3 clauses on the page since he opened it
When he opens the Clavia pane after the release and types "(non-exclusive)"
Then Ana's page shows it within 10 seconds, Word shows Ana's 3 changes as tracked changes within 10 seconds of the pane opening, and nothing he typed before is lost
