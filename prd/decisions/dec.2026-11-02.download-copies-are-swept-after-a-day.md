---
id: dec.2026-11-02.download-copies-are-swept-after-a-day
kind: decision
title: A Download's Word copy is swept 24 hours after it was made, and only copies Download itself marked
status: agreed
---

# A Download's Word copy is swept 24 hours after it was made, and only copies Download itself marked

## 1. Question
`q.legal-document-download-asset-retention` asked how long the per-person platform file a Download
`write` makes should be kept; today nothing ever deletes it. The PM left it to the developers
(`pm:answers.md:178 "leave it for devs"`, recorded on
[dec.2026-11-01.download-asset-retention-is-the-developers-call](dec.2026-11-01.download-asset-retention-is-the-developers-call.md)).
This page is the developers' choice.

## 2. Choice

```decision
id: dec.2026-11-02.download-copies-are-swept-after-a-day
slice: slice.word-sync-timer-and-session-close
question: How long should the per-person file a Download write makes be kept?
options: [24 hours, then swept by the editor timer, touching only files Download marked as its own; kept for ever; deleted as soon as the link is opened]
chosen: 24 hours, then swept by the editor timer, touching only files Download marked as its own
reason: the PM left it to the developers, pm:answers.md:178 "leave it for devs". The copy is regenerable - pressing Download again makes a fresh one from the document's current version and threads - and legal-document.download.r.a-word-copy-made-for-the-person-who-pressed already says it is stored nowhere a person can reach, so a day is long enough for the person who pressed to save it, and nothing the book keeps is lost.
door: one-way
decided_by: the developers (Vinay Khatri's dev-loop, word-sync-timer-and-session-close), delegated by Apoorva Ankit on 2026-11-01 (pm:answers.md:178); step: safest for people's data
date: 2026-11-02
answers: [q.legal-document-download-asset-retention]
cases: [legal-document.download.r.a-word-copy-made-for-the-person-who-pressed]
changes: []
keeps_today: the Download rule is unchanged - the copy is still made for the person who pressed and stored nowhere a person can reach; only the platform file underneath now goes after 24 hours
reference: [pm]
reference_option: 24 hours, then swept by the editor timer, touching only files Download marked as its own
door_tests:
- stored data: no, a marker is written on the new file Download makes; no record of the book changes shape
- people part way: no, a link opened within the day works as before; after a day the person presses Download again
- deletes data: yes, the platform files are deleted after 24 hours; they are copies the book keeps nowhere, and the PM delegated the call, pm:answers.md:178
- sends to real people: no
- money: no, it lowers storage
- law or privacy: no, deleting a copy that holds comment threads reduces what is kept
- permissions: no
may_change_if: people report a Download link dead before they used it, at which point the window grows
```

## 3. Why

### 1. Restate the case
One trigger (the editor timer), no person, one result: platform files Download made, marked as its own,
older than 24 hours, are deleted. Files made before the marker existed carry no marker and are never
touched; they stay as a known leftover.

### 2. Who is hurt, and how many
A person who pressed Download and did not save the file within a day: they press it again.

### 3. What the reference product does
The PM is the reference, and left this to the developers (pm:answers.md:178).

### 4. What our code does today
`Legal Document | Word Comments` `write` makes a new per-person file each time and nothing deletes it.

### 5. Options
1. 24 hours, swept by the timer, marker only (picked).
2. Kept for ever: storage grows with every press.
3. Deleted once opened: the platform tells nobody a link was opened, and a second open would fail.

### 6. Cost to people part way through
A link younger than a day is untouched.

### 7. Data shape and undo
A deleted copy cannot be undone, but it is remade by pressing Download, so nothing is lost for good.

### 8. Law and privacy
Deleting copies of comment threads lowers what is kept; no duty asks to keep them.

### 9. Pick and why
Option 1. Pre-mortem: "it failed because the sweep deleted files another feature made" - so the sweep
deletes only files carrying Download's own marker, never by name or age alone, and a bounded number per
run.

### 10. Proof that it works
Given one Download copy made now and one made more than 24 hours ago, both marked, and one unmarked file
When the timer sweeps
Then only the marked copy older than 24 hours is deleted.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
