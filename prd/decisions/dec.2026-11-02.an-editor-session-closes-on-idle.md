---
id: dec.2026-11-02.an-editor-session-closes-on-idle
kind: decision
title: An editor session closes when a sync finds the file idle for 10 minutes, whether or not its text changed
status: agreed
---

# An editor session closes when a sync finds the file idle for 10 minutes, whether or not its text changed

## 1. Question
`q.legal-document-reclaim-session-close-trigger` asked what actually closes an editor session, and the
PM left it to the developers (`pm:answers.md "leave it for devs"`, recorded on
[dec.2026-11-01.session-close-trigger-is-the-developers-call](dec.2026-11-01.session-close-trigger-is-the-developers-call.md)).
The live code stamps `editorFile.reclaimedAt` only when the document's text changed, and nothing calls
`sync` on a clock at all, so a session where nobody typed never closes and
`legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open` could not
ship without locking such a document out of signing for ever. This page is the developers' choice.

## 2. Choice

```decision
id: dec.2026-11-02.an-editor-session-closes-on-idle
slice: slice.word-sync-timer-and-session-close
question: What closes an editor session - the 10-minute idle timeout alone, SharePoint reporting the file closed, or a person ending it?
options: [the 10-minute idle timeout alone, run by a timer every 5 minutes, stamping reclaimedAt on every idle sync whether the text changed or not; the idle timeout plus SharePoint's own file-closed signal; a person-facing "I'm done" control]
chosen: the 10-minute idle timeout alone, run by a timer every 5 minutes, stamping reclaimedAt on every idle sync whether the text changed or not
reason: the PM left the trigger to the developers, pm:answers.md "leave it for devs", after the idle length itself was settled at pm:answers.md "10 minutes, the same for both SharePoint and Google Docs"; and a session is open exactly while reclaimedAt is empty or older than the last open, pm:answers.md "reclaimedAt being set is what". That one test, openedAt later than reclaimedAt on a file not gone, is the only meaning of a live session in Signing, Editor Sync and SharePoint sync alike; a second person opening the file re-stamps openedAt, and so does a sync that finds text typed after the close, so neither is lost under a closed stamp (pm:answers.md "the send itself is refused while anybody has the document open for editing, so the two can never race"). The idle timeout is the one trigger the book already decided; SharePoint gives no reliable file-closed event to this platform, and a person-facing control would be a new screen nobody asked for.
door: two-way
decided_by: the developers (Vinay Khatri's dev-loop, word-sync-timer-and-session-close), delegated by Apoorva Ankit on 2026-11-01 (pm:answers.md:180); step: recommended
date: 2026-11-02
answers: [q.legal-document-reclaim-session-close-trigger]
cases: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version, legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open]
changes: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version, legal-document.reclaim-as-version~legal-document.l.request]
row_answer: keep
rule_text:
- legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version: **When** an editor file has had no change reach Clavia for 10 minutes, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed; **and when** its text did change, **the system shall** also save its contents as a new version named for the editor it came from, carrying every editor's name who had the session open, so the document's version list always reflects what the outside file last held.
reference: [pm]
reference_option: the 10-minute idle timeout alone, run by a timer every 5 minutes, stamping reclaimedAt on every idle sync whether the text changed or not
door_tests:
- stored data: no, reclaimedAt and openedAt already exist on editorFile; no field is added or reshaped (pm:answers.md settled no new field)
- people part way: no, a session open today closes at its next idle sync exactly as the rule already says; nobody inside loses anything, since a text change is still saved as a version first
- deletes data: no, closing a session stamps a time; nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: no, no personal data is added or exposed
- permissions: no, who may open, edit or send is unchanged; the per-run caps under "Limits" below bound how much the timer does in one run, not how much any person may do: nobody is refused anything by them, a document past a cap is reached on a later run
may_change_if: a document is found locked out of signing by a session nobody holds, or people ask to end a session sooner than 10 minutes, at which point a file-closed signal or an explicit control is added
```

## 3. Why

### 1. Restate the case
One trigger (the editor idle timer, `timer.editor-idle`), one actor (no person), one result: a session
that has seen no change for 10 minutes is closed - `editorFile.reclaimedAt` is stamped - and, only if the
text changed, a new "Edited in Word" version is added first. Rows: the two rules in `cases:`.

### 2. Who is hurt, and how many
Every document that was opened in Word and then left without typing: today its session never closes, so
under the signing refusal it could never be sent for signature. Every person who re-opens a reclaimed
document is unaffected: `open` stamps a new `openedAt`, later than `reclaimedAt`, so the session is live
again.

### 3. What the reference product does
The PM is the reference. The PM settled the length (pm:answers.md:102), what "cleared" means
(pm:answers.md:182) and left the trigger to the developers (pm:answers.md:180).

### 4. What our code does today
`be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_17.json` op `sync` stamps `reclaimedAt` only in
the branch that adds a version (text changed), and no automation calls `sync` on a schedule.

### 5. Options
1. Idle timeout alone, run every 5 minutes, stamping on every idle sync (picked).
2. Idle plus SharePoint's file-closed signal: needs a webhook subscription this solution does not have.
3. An "I'm done" control: a new screen control the PM did not ask for, and one people forget to press.

### 6. Cost to people part way through
A session open when this ships closes at the first idle sync after it, the same as any other. Under
option 3 it would stay open until somebody pressed a control.

### 7. Data shape and undo
No new field. Undo is a redeploy of the old `sync`; stamped times stay harmless.

### 8. Law and privacy
n/a: a timestamp on the document's own record; no personal data.

### 9. Pick and why
Option 1: it is the trigger the book already decided, needs nothing new, and makes the signing refusal
safe. Two more things keep it from losing edits: Signing asks SharePoint to `sync` the document just
before it decides (and refuses, with the reason, when that sync fails), and the timer keeps reading a
closed session's file, so text typed after an idle close is saved as a version and makes the session
live again until its next idle close. A sync that cannot read the file (SharePoint throttled, down, or the connection expired) changes nothing, stamps only its try time and answers not ok, so Signing refuses rather than guess; only SharePoint answering that the file is not found marks it gone. Pre-mortem: "it failed 3 months later because the timer stopped running and every opened document
was stuck unsignable" - so the timer's runs are watched in the run history, and a failed sync for one
document never stops the others.

### 10. Proof that it works
Given a document opened in Word and left untouched
When the sync runs with the file idle
Then `editorFile.reclaimedAt` is set, no new version is added, and sending it for signature is no longer
refused for an open session.

### 11. Limits of the timer

The timer's own bounds, chosen by the developers with this page (two-way: each is a number in
`Legal Document | Editor Sync`, changed by a redeploy, and no person is refused anything by it).

| limit | value | reason |
|---|---|---|
| syncs per run | 50 documents | each sync is one or more SharePoint calls; 50 at a time keeps one run well inside the 5-minute interval, so runs do not pile up behind each other (the schedule is sequential) |
| which documents | only those with an editor file, not gone; a closed session only when the document is not locked. The store read can filter only on `removed` today (the automation compiler refuses `editorFile` and `inSharePoint` as filter columns), so the editor-file test runs on each page in code | a document never opened in Word has nothing to sync; a closed one is still read so text typed after an idle close is not lost; a locked one is out for signature and must not change |
| order | live sessions first, then closed sessions not yet confirmed quiet, then quiet closed sessions; inside each group least recently synced or tried first | a live session holds up signing, so it is never crowded out by closed ones; a document that failed is stamped with its try time and goes to the back of its group, so a few failing files never crowd the others out of the 50 |
| closed sessions leave the queue | a closed session is quiet once a sync after the close succeeded and found no Word change since the close (`syncedAt` later than `reclaimedAt`, the file's last seen change `spModified` not later than `reclaimedAt`, and no failed try since). A sync that finds the file of a closed session changed without new text (a comment typed in Word, or Clavia's own comment push) moves `reclaimedAt` up to the file's modified time it read, so a change already read counts as seen and the session can go quiet; it never moves it past now, and never on a session opened again meanwhile. A quiet session is re-read at most once every 30 minutes, at most 10 a run, after every live and unconfirmed one | a closed session nobody touches would otherwise take a sync slot every run for ever; it is still re-read now and then, and Signing syncs every document with a Word file just before it sends, so text typed in Word after the close is still caught before a send |
| page size and pages | 500 rows a page, at most 20 pages (10,000 rows) a run | one read is bounded |
| reach past 20 pages | the run counts the documents first; with more than 20 pages they are cut into windows of 20 pages, and each 5-minute run reads the window `floor(now / 5 min) mod windows`, so every document is read once every `windows` runs (25,000 documents: 3 windows, each read every 15 minutes). The window comes from the clock, so no cursor is stored | before this, every run started at the first row, so documents past the 10,000th were never read; a live session in a later window waits at most `windows` runs, and Signing's own sync before a send covers it meanwhile |
| deletes per run (Download sweep) | 200 files | set by [dec.2026-11-02.download-copies-are-swept-after-a-day](dec.2026-11-02.download-copies-are-swept-after-a-day.md); repeated here because the same run calls it |

**Later.** dec.2026-11-03.word-comments-come-back-at-the-next-sync (LB-422) runs this timer every
minute and reads a live file's Word comments at every sync; the 10-minute idle close and the version
it makes are unchanged.

**Later still, 2026-11-05: the PM overruled the version half and shortened the idle.** This was the
developers' delegated two-way choice, hers to change. An idle close now makes no version at all
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version, answering
q.legal-document-a-word-session-makes-no-version), and the idle length is 30 seconds, not 10
minutes (q.legal-document-editor-idle-is-30-seconds, superseding her 31 Oct answer). The close
trigger, the timer, the live-session test and the limits above stand; this page is kept as decided
rather than rewritten, and those two ids are where the ruled behaviour now lives.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
