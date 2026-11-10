---
slice: slice.legal-document-word-live-sync
kind: questions
made_by: make-decisions
date: 2026-11-10
skill_version: git:none files:e3b0c442
---

# Questions for the person: slice.legal-document-word-live-sync

Three one-way questions for Apoorva Ankit. The first blocks the in-Word comment row and the authorship rule; the second blocks the row for people already in Word when the pane ships; the third blocks what a pane merge records as its editor and in the Activity. While nobody answers, each default keeps today (origin/main): the page's changes reach an open Word only at the next Open in Word, and sessions opened before the release keep the old timing. The PR branch builds the recommended option of both; it should not be released to users before the PM answers, or the PM accepts the recommended options.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | legal-comment.sync-comment~kind.legal-comment-origin.in-word | yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies | no: do not carry the page's changes into an open Word, back to the next Open in Word |
| 1 | q.legal-document-word-sessions-open-when-the-pane-ships | legal-document.edit-in-place.k.sessions-open-at-release | yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes | no: keep the old timing for sessions opened before the release, until the document is next opened in Word |
| 1 | q.legal-document-what-a-pane-merge-records-as-its-editor | legal-document.edit-in-place.k.pane-merge-history | keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes | keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes |

## q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name

```question
id: q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name
slice: slice.legal-document-word-live-sync
cases: [legal-comment.sync-comment~kind.legal-comment-origin.in-word, hp.pane-writes-under-word-user]
ask: With the Clavia pane open in Word, the page's changes and Clavia's comments reach Word in seconds (LB-535, LB-433). Word only lets the pane write under the name of whoever has Word open: a tracked change Ana typed on the page shows in Word as Roger's, and Ana's reply shows as Roger's with "Ana Ortiz: " in front. Clavia itself keeps Ana as the author. Is that acceptable?
options: [yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies; no: write the page's changes into Word untracked, so no wrong name is shown, keeping the name in front of comments; no: do not carry the page's changes into an open Word, back to the next Open in Word; no: write the page's changes into Word tracked under the Word user, and also add a Word comment on each naming the true author]
recommended: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies
default_if_no_answer: no: do not carry the page's changes into an open Word, back to the next Open in Word
reference: silent: whose name Word shows on what Clavia writes into an open document
read:
- pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md
- pm:request-2026-11-03-word-comment-sync-speed.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
searched: [author, name, credited, tracked change, Word user]
reference_option: none
door: one-way
door_tests:
- stored data: no, Clavia keeps the true author on the thread and the version; only Word's copy carries the Word user's name
- people part way: no, nothing waits on it
- deletes data: no, nothing is removed
- sends to real people: yes, the pane writes into a file other people open, outside the app, under a name that is not the author's
- money: no, nothing is charged
- law or privacy: yes, tracked changes and comments in a contract are a record of who proposed what, and one person's words appear under another's name
- permissions: no, the same people may edit and comment
blocks: [legal-comment.sync-comment~kind.legal-comment-origin.in-word]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies (person: Apoorva Ankit, 2026-11-10)
```

### 1. Restate the case
With the pane open, Ana's change on the page and Ana's reply in Clavia's comments pane are written into Roger's open Word document within seconds. Office.js writes them as Roger: Word shows Ana's tracked change as Roger's, and her reply as Roger's with "Ana Ortiz: " in front.

### 2. Who is hurt, and how many
Everyone who reads the Word file: the Word user, and anyone the file is shared with, such as a counterparty. Every page change and every Clavia comment or reply made while one pane is open, on every document: at a 2 s round, up to 30 writes a minute per open pane, each under 1 wrong name.

### 3. What the reference product does
The PM team is the reference. Its request asks for under 10 seconds and says nothing about names; the developers' note says the authorship limit "is asked back to her". Silent on the choice.

### 4. What our code does today
On the PR branch, the page's tracked changes are written with Track Changes on (fe:word/live/officePort.ts "if (canTrack) doc.changeTrackingMode = (on ? 'TrackAll' : 'Off') as Word.ChangeTrackingMode"), and comments get the author's name in front (be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "(name + ': ' + text)"). Clavia keeps the true author.

### 5. Options
1. Keep it: Clavia shows the true author, Word shows the Word user, with the name in front of comments and replies (recommended).
2. Write the page's changes into Word untracked, so no wrong name is shown; comments keep the name in front.
3. Do not carry the page's changes into an open Word; they reach it at the next Open in Word, as before.
4. Write them tracked under the Word user, and also add a Word comment on each naming the true author.

### 6. Cost to people part way through
None: no one waits on this. A pick other than 1 changes only what the pane writes from then on.

### 7. Data shape and undo
No stored shape changes in any option. Option 2 or 3 is a change to the pane's code and can be undone. What was already written into Word files stays there under the Word user's name.

### 8. Law and privacy
Tracked changes and comments in a contract are read as who proposed what. Option 1 shows one person's words under another's name in a file that may leave the company. Option 2 shows no name and no review mark at all, so a counterparty cannot see the change was proposed. Option 4 keeps the mark and says the true author, at the cost of one extra comment per change. That is the PM's call. n/a: no statute or book duty names it; the risk is the contract record of who proposed what.

### 9. Pick and why
Recommended option 1: it is what Office.js allows, the name in front tells the reader who wrote a comment, and Clavia keeps the true record. Not decided here: it is a one-way door (law and privacy, a write outside the app).

### 10. Proof that it works
Given Roger has the Northwind NDA open in Word with the pane open
When Ana changes "two years" to "three years" on the page and replies "Fees are out." in Clavia
Then within 10 seconds Word shows "three years" as a tracked change whose author (read back from Word's track-changes list) is Roger, and the reply as "Ana Ortiz: Fees are out." under Roger; and Clavia shows both as Ana's

## q.legal-document-word-sessions-open-when-the-pane-ships

```question
id: q.legal-document-word-sessions-open-when-the-pane-ships
slice: slice.legal-document-word-live-sync
cases: [legal-document.edit-in-place.k.sessions-open-at-release, hp.sessions-open-at-release]
ask: When the Clavia pane ships, some people will already have a request's document open in Word. Nothing they have is changed or lost; once they open the Clavia pane, their words and the page's changes cross in seconds instead of about a minute. Is that right for people already in Word?
options: [yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes; no: keep the old timing for sessions opened before the release, until the document is next opened in Word]
recommended: yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes
default_if_no_answer: no: keep the old timing for sessions opened before the release, until the document is next opened in Word
reference: silent: what happens to Word sessions already open when a faster sync ships
read:
- pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md
- pm:request-2026-11-03-edit-in-place.md
searched: [already open, open sessions, release, part way]
reference_option: none
door: one-way
door_tests:
- stored data: no, the editor session row keeps its shape
- people part way: yes, people with a document already open in Word get a different timing than when they opened it
- deletes data: no, nothing is removed
- sends to real people: no, nothing new leaves the app for them beyond what option 1 of the authorship question covers
- money: no, nothing is charged
- law or privacy: no, the same people see the same words
- permissions: no, the same people may edit
blocks: [legal-document.edit-in-place.k.sessions-open-at-release]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes (person: Apoorva Ankit, 2026-11-10)
```

### 1. Restate the case
On the day the pane ships, Roger may already have the Northwind NDA open in Word. He keeps the old timing until he opens the Clavia pane; then his words and Ana's changes cross in seconds.

### 2. Who is hurt, and how many
Only people with a document open in Word at release time: at most 1 session per document, and 0 words lost for any of them.

### 3. What the reference product does
The PM team is the reference; its request names the bound, not the release. Silent.

### 4. What our code does today
The page counts a document as in Word while its row has an editor session (fe:clavia/intake/RequestPage.tsx "the page asks for a sync every 2 s (LB-535)"), so an open session starts the 2 s ask as soon as the new page loads; the pane starts its loop when it is opened (fe:word/live/loop.ts "export const POLL_EVERY_MS = 2000").

### 5. Options
1. Sessions already open get the seconds timing once the pane is opened; nothing else changes (recommended).
2. Keep the old timing for sessions opened before the release, until the document is next opened in Word.

### 6. Cost to people part way through
Option 1: faster timing for them, nothing lost. On the first pane round, every page change saved since their session opened lands at once in the open document, as tracked changes under the Word user's name (the authorship question), which may be many at once after a long session. Option 2: they keep about a minute until they reopen, and the code must tell old sessions apart.

### 7. Data shape and undo
No data shape changes. Option 1 needs no work; option 2 needs a session start check. Either is undone by a code change.

### 8. Law and privacy
n/a: no law or duty applies; no privacy change of its own, and the authorship question covers what the pane writes.

### 9. Pick and why
Recommended option 1: nothing is lost and it is what the PM asked for. Not decided here: a change for people part way through is the PM's.

### 10. Proof that it works
Given Roger opened the Northwind NDA in Word before the release
And Ana changed 3 clauses on the page since he opened it
When he opens the Clavia pane after the release and types "(non-exclusive)"
Then Ana's page shows it within 10 seconds, Word shows Ana's 3 changes as tracked changes within 10 seconds of the pane opening, and nothing he typed before is lost

## q.legal-document-what-a-pane-merge-records-as-its-editor

```question
id: q.legal-document-what-a-pane-merge-records-as-its-editor
slice: slice.legal-document-word-live-sync
cases: [legal-document.edit-in-place.k.pane-merge-history, hp.pane-merge-history]
ask: With the Clavia pane open, Roger's typing in Word is merged into the document every few seconds, through the same Word sync that today credits the person who opened the file in Clavia as last editor and adds an "edited <title> in Word" line, at most one per person per document per 10 minutes. The live rule for that crediting was removed with Word versions on 2026-11-05, so the book says it only in prose. Should pane merges keep that crediting?
options: [keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes; the person who opened the file as last editor, and no Activity line from the pane's merges; write it as a live rule on edit-in-place, crediting the Word user Word reports instead of the opener]
recommended: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes
default_if_no_answer: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes
reference: silent: what history a merge from Word writes when no person saved on the page
read:
- pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md
- pm:request-2026-11-03-edit-in-place.md
- pm:request-2026-11-05-concurrent-editing.md
searched: [last edited, Activity, history, editor, edited in Word]
reference_option: none
door: one-way
door_tests:
- stored data: no, the same lastEdited field and Activity rows are used
- people part way: no, nothing waits on it
- deletes data: no, nothing is removed
- sends to real people: no, an Activity line is read in the app only
- money: no, nothing is charged
- law or privacy: yes, the history names a person as the editor of a legal document, which is a record of who changed it
- permissions: no, the same people may edit
blocks: [legal-document.edit-in-place.k.pane-merge-history]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes (person: Apoorva Ankit, 2026-11-10)
```

### 1. Restate the case
Today the Word sync (Editor Sync, then Add) credits the person who opened the file in Clavia as last editor and adds one "edited <title> in Word" line per person per document per 10 minutes (book prose under legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it, a removed rule). With the pane open, the same merge runs every few seconds. No live rule says what it records.

### 2. Who is hurt, and how many
Everyone who reads a request's Activity or a document's last editor: with the pane open, up to 30 merges a minute per document could each set the editor or add a line.

### 3. What the reference product does
The PM team is the reference. Its requests name the timing and the page save's line, not merges from Word. Silent.

### 4. What our code does today
The pane's send is a Sync Now merge with source addin (be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "1500 ms ago (a page's call): nothing is done now"), which goes through Add as the scheduled Word sync does; the book's prose says Add credits the opener and adds the "edited <title> in Word" line.

### 5. Options
1. Keep the Word sync's crediting: the opener is last editor, with at most one "edited <title> in Word" line per person per document per 10 minutes (recommended; today).
2. The opener as last editor, and no Activity line from the pane's merges.
3. Credit the Word user Word reports instead of the opener, as a live rule.

### 6. Cost to people part way through
None: no one waits on it.

### 7. Data shape and undo
No new field. Lines already written stay; a change of pick changes later merges only.

### 8. Law and privacy
n/a: no statute names it; the history is the record of who changed a legal document, so naming the wrong person or no one is the PM's call.

### 9. Pick and why
Recommended option 1: it is what the Word sync does today, and the 10-minute limit keeps the Activity short. Not decided here: the book has no live rule for it and it is history, a one-way door.

### 10. Proof that it works
Given Roger has the Northwind NDA open in Word with the pane open
When he types in 3 clauses over 5 minutes
Then the document shows Roger (who opened it in Clavia) as last editor, and the request's Activity has exactly one "edited Northwind NDA in Word" line by Roger
