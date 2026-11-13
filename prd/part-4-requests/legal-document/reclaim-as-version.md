---
id: legal-document.reclaim-as-version
kind: action
thing: legal-document
verb: domain
title: Close an idle editor session
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.editor-connector, timer.editor-idle]
started_from: [timer.editor-idle]
started_by: []
touches: [legal-document.l.request]
writes_fields: [legal-document.f.editor-file]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Close an idle editor session

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-reclaim-as-version.md](../../answers/legal-document-reclaim-as-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When editing stops — 30 seconds pass with no change reaching Clavia from the file, the same for both
editors (q.legal-document-editor-idle-is-30-seconds; 10 minutes until 2026-11-05) — Clavia closes
the live session on `legal-document.f.editor-file` by stamping its reclaimed time. No version is
made: the session's edits land on the newest version's live doc as the session closes (or as a
closed session's file takes new text), exactly as typing on the page does, and versions come from
uploads alone (legal-document.add). That is the PM's
ruling of 2026-11-05 (q.legal-document-a-word-session-makes-no-version); until then this page had
the close save the file as a new version "Edited in Word" or "Edited in Google Docs", which is the
superseded rule kept below, and the action's id keeps the name that behaviour gave it.

Built for Word: `Legal Document | Editor Sync` runs every minute and calls `Legal Document |
SharePoint` `sync`. Since LB-493 (SharePoint v18, Add v15, deployed 2026-11-05) the sync makes
no version: when the file's text changed, it calls `Legal Document | Add` with `intoLiveDoc`, which
writes the text onto the newest version's live doc with the guarded replace, credits the person who
opened the file as the last editor and adds one Activity line "edited <title> in Word", and then
stamps the close (`f.2026-11-05-editor-sync-still-makes-a-version` in `prd-work/findings.md`, fixed).
When the live doc moved since the Word file was last in step with it (typing on the page after a
close), what is on it is first kept as a snapshot on the newest version, the shape an upload keeps
(legal-document.edit-in-place.r.typed-text-stays-on-its-version). Since LB-507 (#406) a session
with a starting revision is merged paragraph by paragraph instead, a paragraph both sides changed
waiting as a clash (legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it;
`f.2026-11-05-word-text-replaces-the-live-doc-wholesale`, fixed). A file made from an older version than
the newest (an upload since the open) is not brought in: the session closes with the reason. Once
every version is editable (feat.every-version-editable, not built yet), such a file is brought into
the version it was made from, when that version has its own editable doc
(legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version). A file
with no text closes the session without writing. A write the live doc refuses leaves the session
open for the next sync, and after 5 failures in a row the reason is kept for the screen. Google Docs has no
open yet (legal-document.open-in-editor), so there is no Google session to close.

## 2. Rules

#### legal-document.reclaim-as-version.r.a-session-close-makes-no-version · A session close stamps the time and makes no version
**When** an editor file has had no change reach Clavia for 30 seconds, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed, and **shall not** save a version: the session's edits land on the newest version's live doc as the session closes (once every version is editable, on the editable doc of the version the file was made from, legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version), exactly as words typed on the page do (legal-document.edit-in-place.r.typing-makes-no-version), and a version comes from an upload alone (legal-document.add).

```rule
id: legal-document.reclaim-as-version.r.a-session-close-makes-no-version
ears: event
uses: [legal-document.f.editor-file]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.an-edited-session-closes-on-the-same-version, legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version"
  - pm:request-2026-11-05-concurrent-editing.md "to 30 sec"
  - pm:answers.md "the edits land on the same version, the newest version's live doc, exactly as in-app typing does"
  - pm:answers.md "30 seconds, the same for both SharePoint and Google Docs"
  - pm:answers.md "reclaimedAt being set is what"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "LB-493: the file's new text is now on the newest version's live doc; no version is made"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "LB-493: a Word session's text goes onto the newest version's live doc, and no version is made"
```

**Ruled against the spec and the code.** The 2026-10-30 spec's 9.9 line had the close save the
result as a new version, the PM adopted that on 2026-10-31, and on 2026-11-05 — shown that line and
the one-session-one-version explanation — she re-ruled it: no version, the same version. The ruling
overrides the version half of dec.2026-11-02.an-editor-session-closes-on-idle (the developers'
delegated two-way choice, hers to change) and supersedes
legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version below. Built by
LB-493: the deployed sync puts the session's text on the live doc and saves no version
(`f.2026-11-05-editor-sync-still-makes-a-version` in `prd-work/findings.md`, fixed). What she did not say is in
q.legal-document-a-word-session-makes-no-version's answer: what the Activity thread says at a close
with changed text — the edits are already recorded per save
(legal-document.edit-in-place.r.each-save-records-its-editor), a session-closed line is the
developers' call — and how approvals re-ask now that versions come from uploads alone, noted and
not ruled.

**What closes a session, unchanged — only the length moved.** The developers chose the idle timeout
alone
([dec.2026-11-02.an-editor-session-closes-on-idle](../../decisions/dec.2026-11-02.an-editor-session-closes-on-idle.md)),
and the PM dropped its length from 10 minutes to 30 seconds on 2026-11-05
(q.legal-document-editor-idle-is-30-seconds, superseding her 31 Oct 10-minute answer):
`Legal Document | Editor Sync`, a scheduled automation, runs every minute (every 5 until 2026-11-03, dec.2026-11-03.word-comments-come-back-at-the-next-sync) and calls
`Legal Document | SharePoint` `sync` for each document with a live session; a sync that finds the file
idle for the idle length stamps `editorFile.reclaimedAt`. The cadence stays the developers' call, but
a once-a-minute check puts a 30-second close between 30 and roughly 90 seconds after the last change,
and the deployed idle test counts whole minutes, so today neither the cadence nor the constant can
honour the number (`f.2026-11-05-idle-is-still-10-minutes` in `prd-work/findings.md`). A session is
live exactly while `openedAt` is later
than `reclaimedAt` (or `reclaimedAt` is empty) and the file is not gone; Signing, Editor Sync and
SharePoint `sync` all use this one test. Each open re-stamps `openedAt`, a second person's too. The
timer also syncs a closed session's file while the document is not locked: text typed in Word after
the close is pulled onto the newest version's live doc and re-stamps `openedAt`, so the session is
live again until its next idle close. SharePoint's own file-closed signal is not read.

#### legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version · A Word file's words come back into the version it was made from
**When** a session's file was made from a version that has its own editable doc, **the system shall** bring the file's words into that version's editable doc as the session closes, as legal-document.reclaim-as-version.r.a-session-close-makes-no-version does for the newest, even when newer versions were added since the file was opened, and **shall not** write them into the newest or any other version; a file made from an older version that has no editable doc of its own (one stored before every version was editable, and older than the newest then) **shall** close with the reason, as today. A file made from the version that was the newest when every version became editable, which holds the document's one live doc, is legal-document.add.r.the-last-version-stored-before. Not built yet.

```rule
id: legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version
ears: event
uses: [legal-document.f.editor-file, legal-document.f.versions]
cases: [changed-while-open]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.v2s-file-closes-after-v3-came]
proofs: []
sources:
  - pm:answers.md "each version opens as its own working Word file, and edits come back into that version"
```

#### legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send · Which Word sessions refuse sending a version for signature
**If** somebody sends a version of a document for signature while a Word session is open on that document, **then the system shall** do what q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send decides. A session on the version being sent refuses the send, as legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open does for the document's one file today. This rule used to refuse a session on any other version too, because the send locked every version; since the PM's ruling of 2026-11-09 the send locks the version sent alone (legal-document.r.the-signing-lock-covers-the-version-sent), so a session on another version no longer races the lock, and whether it still refuses the send is the open question. Not built yet.

```rule
id: legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send
ears: unwanted
uses: [legal-document.f.editor-file, legal-document.f.locked]
cases: [same-time, locked]
states: [legal-document.s.live]
level: edge
status: unknown
decision: none
questions: [q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send]
examples: [legal-document.reclaim-as-version.x.v1-in-word-stops-v3-going-out]
proofs: []
sources:
  - pm:answers.md "the send itself is refused while anybody has the document open for editing"
  - pm:answers.md "only the version sent for signature or signed is locked"
  - pm:answers.md "each version opens as its own working Word file, and edits come back into that version"
```

#### legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · An idle editing session is closed, and saved as a new version when its text changed
**When** an editor file has had no change reach Clavia for 10 minutes, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed; **and when** its text did change, **the system shall** also save its contents as a new version named for the editor it came from, carrying every editor's name who had the session open, so the document's version list always reflects what the outside file last held.

```rule
id: legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version
ears: event
uses: [legal-document.f.editor-file, legal-document.f.versions]
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.idle-session-becomes-a-version]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version"
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
  - pm:answers.md "leave it for devs"
```

Superseded on 2026-11-05 by legal-document.reclaim-as-version.r.a-session-close-makes-no-version
above, which keeps its close half word for word and takes its version half out. Kept as the record
of what the spec's 9.9 line said and the PM first adopted.

#### legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it · The version from the editor names the person who opened the file, who becomes the document's last editor
**When** an editor session's text is saved as a new version, **the system shall** credit the version to the person who last opened the file in Clavia during that session (when nobody opened it since the last close, the last person who ever did), list everyone who opened it during the session on the version, name that person on the request's Activity line, and set the document's last editor to that person, at the moment the editor last saved the file.

```rule
id: legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it
ears: event
uses: [legal-document.f.editor-file, legal-document.f.versions, legal-document.f.last-edited]
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version"
  - pm:answers.md "the platform user, as the id already suggests, written by the save-version automation whenever a person saves one"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "a version taken back from Word: the timer that brings it runs as nobody, so its author is who opened the file in Clavia"
```

Removed with the version it named: since the 2026-11-05 ruling a session close saves no version, so
there is nothing for this rule to credit. How a Word session's edits stamp the document's last
editor (`legal-document.f.last-edited`) is the developers' mechanics under the sync; the in-place
half is already decided (legal-document.edit-in-place.r.each-save-records-its-editor).

#### legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval · Reclaiming a new version leaves any approval waiting on the one before it exactly as it is
**When** a reclaimed version is saved and the document's last version had an approval waiting on it, **the system shall not** replace, reset or otherwise touch that approval — an in-place Word edit is not treated as a fresh upload, on the ground that small wording changes should not restart a sign-off every time.

```rule
id: legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version"
  - pm:answers.md "a different rule: editing in Word does not disturb a pending approval, on the ground that small wording changes should not restart a sign-off every time"
```

Removed with the version it guarded: with no version made at a session close there is nothing to
disturb, and what it protected holds trivially. The re-ask on a pending approval now hangs on
uploads alone (legal-document.add) — noted here, not ruled; the approvals pass owns it.

#### legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open · Sending for signature is refused while anybody has the document open for editing
**When** somebody tries to send a document for signature while it has a live editor session open, **the system shall** refuse the send, so a document can never become locked while an editing session is still open to race the reclaim this page performs. A locked document's session is therefore never reclaimed into a new version — not because the session is silently dropped, but because it was never there to begin with by the time the document locks.

```rule
id: legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open
ears: event
uses: [legal-document.f.locked, legal-document.f.editor-file]
cases: [same-time]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-document.reclaim-as-version.x.sending-for-signature-is-refused-while-a-session-is-open]
proofs: []
sources:
  - pm:answers.md "the send itself is refused while anybody has the document open for editing, so the two can never race"
```

**This rule's enforcement belongs to sending for signature, not to this page.** `Legal Intake |
Signing` is itself a not-written row on [legal-document/00-about.md](00-about.md)'s own actions
table; the refusal this rule states is owed there, under that row's `ours: no-code-yet`, and that
page's row now names it so the gap is not lost between the two. So that no Word edit is
lost to the send, Signing asks SharePoint to `sync` the document just before it decides, so any text
typed since the last timer run is pulled in first, and then applies the live-session test above; if
that sync fails, the send is refused with the reason rather than let through
([dec.2026-11-02.an-editor-session-closes-on-idle](../../decisions/dec.2026-11-02.an-editor-session-closes-on-idle.md)).

## 3. Examples

```example
id: legal-document.reclaim-as-version.x.an-edited-session-closes-on-the-same-version
rules: [legal-document.reclaim-as-version.r.a-session-close-makes-no-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA's newest version is v3, and Ana adds a sentence to it in Word
  - nobody touches the file for the next 30 seconds
when: the editor timer's sync finds the file idle
then:
  - the session is closed: the document's editor-file carries a reclaimed time later than its opened time, and the band showing who has it open disappears
  - no version is saved: Ana's sentence lands on v3's live doc as the session closes, exactly as if she had typed it on the page
  - the Activity thread gets one line, "edited Northwind NDA in Word", by Ana, who is also the document's last editor
  - read back: the version menu, opened after a reload, still ends at v3, and v3 shows Ana's sentence
proof: none
```

```example
id: legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version
rules: [legal-document.reclaim-as-version.r.a-session-close-makes-no-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana opens the Northwind NDA in Word and closes it without typing anything
when: the editor timer's sync finds the file idle for 30 seconds
then:
  - the session is closed: the document's editor-file carries a reclaimed time later than its opened time
  - no version is added — a close never adds one
  - read back: the document can now be sent for signature
proof: none
```

```example
id: legal-document.reclaim-as-version.x.idle-session-becomes-a-version
rules: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana and Roger both have the Northwind NDA open in Word, inside RQ-1052's folder
  - neither has typed anything for the idle length the connector watches for
when: the idle timeout fires
then:
  - under the removed rule, a new version was saved, named "Edited in Word", carrying both Ana's and Roger's names
  - since the 2026-11-05 ruling no version is made; legal-document.reclaim-as-version.x.an-edited-session-closes-on-the-same-version is the behaviour now
proof: none
```

```example
id: legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it
rules: [legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it]
case: who-may
states: []
given:
  - Ana opens the Northwind NDA in Word from Clavia and adds a sentence; Word saves it at 10:02
  - nobody touches the file for the idle length
when: the editor timer's sync finds the file idle
then:
  - under the removed rule, v4 "Edited in Word" was saved, by Ana, with Ana as its only editor, and the Activity read "added v4 of Northwind NDA: Edited in Word", by Ana
  - since the 2026-11-05 ruling no version is made, and how the session's edits stamp the document's last editor is the developers' mechanics
proof: none
```

```example
id: legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval
rules: [legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval]
case: outside
states: []
given:
  - v3 of the Northwind NDA has an approval waiting on Roger's manager
  - Ana opens v3 in Word and edits it; the idle timeout closes the session
when: the session closes
then:
  - under the removed rule, the reclaim saved v4 and left the approval waiting on v3 exactly as it was
  - since the 2026-11-05 ruling no version is made at all, so nothing can disturb the approval; the re-ask hangs on uploads alone
proof: none
```

```example
id: legal-document.reclaim-as-version.x.sending-for-signature-is-refused-while-a-session-is-open
rules: [legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open]
case: same-time
states: []
given:
  - Ana has the Northwind NDA open in Word, mid-edit
when: Roger tries to send the same document for signature while her session is still open
then:
  - the send is refused, with a reason naming Ana and the open session
  - Ana's session continues; nothing about it is closed or saved
  - the document never reaches legal-document.s.out-for-signature with a session still open on it
  - today the editor session runs, and the refusal is saved in a Signing draft that is not deployed yet
proof: none
```

```example
id: legal-document.reclaim-as-version.x.v2s-file-closes-after-v3-came
rules: [legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version]
case: changed-while-open
states: [legal-document.s.live]
given:
  - the Northwind NDA had v1 and v2, both added after every version became editable; Ana opened v2 in Word
  - while she was in Word, Roger uploaded v3
when: Ana changes "one year" to "two years" in her v2 file and stops; 30 seconds pass
then:
  - the session closes, and no version is made
  - read back: Ana reloads the request page and v2 reads "two years"; v3 reads as Roger uploaded it
proof: none
```

```example
id: legal-document.reclaim-as-version.x.v1-in-word-stops-v3-going-out
rules: [legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send]
case: locked
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable; Ana has v1 open in Word
when: Roger sends v3 for signature, which runs the signing action (legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open names the refusal)
then:
  - whether the send is refused while Ana's v1 session is open is q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send; under the recommended option it goes through, v3 alone is locked, and Ana keeps editing v1 in Word
  - had Ana had v3 open in Word, the send would be refused and no version locked
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.reclaim-as-version~legal-document.l.request | legal-document.l.request | keep | the request is unaffected: the close stamps a time on the one document's editor-file and writes nothing else | legal-document.reclaim-as-version.r.a-session-close-makes-no-version | decided | see legal-document.reclaim-as-version.r.a-session-close-makes-no-version |

## 5. People part way through
None: this action is itself what ends the only part-way state this feature has — an open editing
session — rather than putting anybody into one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.reclaim-as-version.k.same-time | same-time | q.legal-document-reclaim-while-locking |
| legal-document.reclaim-as-version.k.copy | copy | n/a: closing a session copies nothing; it stamps a time on the one row the session was on |
| legal-document.reclaim-as-version.k.outside | outside | n/a: the close writes no version since q.legal-document-a-word-session-makes-no-version, so there is nothing outside it to disturb; the pending-approval rule it once carried is removed above |
| legal-document.reclaim-as-version.k.who-may | who-may | n/a: no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control |
| legal-document.reclaim-as-version.k.time | time | n/a: it takes effect the moment the connector or the timer fires; nothing about the stamp itself depends on when that is |
| legal-document.reclaim-as-version.k.part-done | part-done | q.legal-document-editor-idle-is-30-seconds |

## 7. Screen text that must match
None: this action is started by a timer and a connector webhook, not a screen control, so no
screen text describes it directly. `legal-document.open-in-editor.t.menu-item` is where the
document row's own "Editing in Word since …" band is described, and that band is what this action
clears.

## 8. Open questions

```question
id: q.legal-document-reclaim-as-version-a-session-on-another-version-and-a-send
blocks: [legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send]
ask: A send for signature is refused while the document is open in Word. Each version now opens as its own Word file, and since 2026-11-09 a send locks only the version sent. If somebody has v1 open in Word and another person sends v3 for signature, is the send refused?
options: [refused only while a Word session is open on the version being sent; a session on another version does not stop it, since that version stays editable (recommended) | refused while a Word session is open on any version of the document, as the book said while the send locked every version]
recommended: refused only while a Word session is open on the version being sent; a session on another version does not stop it, since that version stays editable
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-reclaim-idle-minutes
blocks: [legal-document.reclaim-as-version.k.part-done, timer.editor-idle]
ask: The 2026-10-30 spec's own number for the idle timeout is 10 minutes with no change reaching Clavia from the open file. Is that the number to build, or should it be something else — and should it be the same for both SharePoint and Google Docs, or different per editor?
options: [10 minutes, the same for both editors, as the spec already says (recommended); a different number — name it; configurable per workspace in Settings › Connectors, with 10 minutes as the shipped default]
recommended: 10 minutes, the same for both editors, as the spec already says
default_if_no_answer: 10 minutes, the same for both editors, as the spec already says
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: superseded. First answered 10 minutes, the same for both editors — pm:answers.md "10 minutes, the same for both SharePoint and Google Docs, as the 2026-10-30 spec already says" — and re-answered by the PM on 2026-11-05 as 30 seconds, q.legal-document-editor-idle-is-30-seconds. See that question for the answer actually carried into the rule
```

```question
id: q.legal-document-a-word-session-makes-no-version
blocks: [legal-document.reclaim-as-version.r.a-session-close-makes-no-version]
ask: The 2026-10-30 spec's 9.9 line, adopted on 31 Oct, has a session close save the file as a new version "Edited in Word" or "Edited in Google Docs" — one Word session, one new version. Should the close make a version, or should the edits land on the same version, as in-app typing does?
options: [the spec's line: the close saves the session's text as a new version named for the editor, with the editors' names; the same version: the close stamps the reclaimed time and saves nothing, the edits being already on the newest version's live doc through the sync, and versions come from uploads alone]
recommended: the spec's line: the close saves the session's text as a new version named for the editor, with the editors' names
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the same version — her words, shown the spec 9.9 line and the one-session-one-version explanation: pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version" and pm:answers.md "the edits land on the same version, the newest version's live doc, exactly as in-app typing does". Not the spec's line: she re-ruled one line of her own adoption, and it overrides the version half of dec.2026-11-02.an-editor-session-closes-on-idle (the developers' delegated two-way choice, hers to change). The deployed sync still saves the version, the gap f.2026-11-05-editor-sync-still-makes-a-version in prd-work/findings.md. She did not say what the Activity thread says at a close with changed text — the edits are already recorded per save, a session-closed line is the developers' call — or how approvals re-ask now that versions come from uploads alone: noted, not ruled. Carried by legal-document.reclaim-as-version.r.a-session-close-makes-no-version
```

```question
id: q.legal-document-editor-idle-is-30-seconds
blocks: [legal-document.reclaim-as-version.r.a-session-close-makes-no-version, legal-document.reclaim-as-version.k.part-done, timer.editor-idle]
ask: q.legal-document-reclaim-idle-minutes settled the idle at 10 minutes on 31 Oct, the spec's own number. Does that stand?
options: [10 minutes, the same for both editors, as answered on 31 Oct; a shorter idle — name it]
recommended: 10 minutes, the same for both editors, as answered on 31 Oct
default_if_no_answer: 10 minutes, the same for both editors, as answered on 31 Oct
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: 30 seconds, the same for both SharePoint and Google Docs — her words, two lines a moment apart: pm:request-2026-11-05-concurrent-editing.md "make the 10 minutes idle to 1 minute", then pm:request-2026-11-05-concurrent-editing.md "to 30 sec"; the final value is 30 seconds (pm:answers.md "30 seconds, the same for both SharePoint and Google Docs"). Supersedes her own 31 Oct answer. The cadence stays the developers' call, but a once-a-minute sync and a whole-minutes idle constant cannot honour 30 seconds today — f.2026-11-05-idle-is-still-10-minutes in prd-work/findings.md. Carried by legal-document.reclaim-as-version.r.a-session-close-makes-no-version
```

```question
id: q.legal-document-reclaim-and-pending-approval
blocks: [legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval, legal-document.reclaim-as-version.k.outside]
ask: the "approve" verb on legal-document's own actions table is itself not written yet, and dec.2026-10-30.intake-documents-back-in already owes it with its own one-way doors. Does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, once that approval action exists — or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload?
options: [the same rule as an upload: a reclaimed version replaces any approval waiting on the version before it, with no special case for where the version came from (recommended); a different rule: editing in Word does not disturb a pending approval, on the ground that small wording changes should not restart a sign-off every time; deferred to the approvals pass itself, since neither approve.md nor its mid-flight rules are written yet]
recommended: the same rule as an upload: a reclaimed version replaces any approval waiting on the version before it, with no special case for where the version came from
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: superseded. First deferred to the approvals pass itself — pm:answers.md "deferred to the approvals pass itself, since neither approve.md nor its mid-flight rules exist yet" — and then answered directly on 2026-10-31 by q.legal-document-approve-and-a-reclaimed-version, the question this one's own deferral minted. See that question for the answer actually carried into the rule
```

```question
id: q.legal-document-approve-and-a-reclaimed-version
blocks: [legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval, legal-document.reclaim-as-version.k.outside]
ask: q.legal-document-reclaim-and-pending-approval deferred this to the approvals pass itself, rather than answering it from the reclaim side. When that pass writes the "approve" verb on legal-document's own actions table, does reclaiming an edited file as a new version replace a pending approval the same way an uploaded version would, or does editing in Word deserve a different rule because the change came from inside the document rather than from a fresh upload?
options: [the same rule as an upload: a reclaimed version replaces any approval waiting on the version before it, with no special case for where the version came from (recommended); a different rule: editing in Word does not disturb a pending approval, on the ground that small wording changes should not restart a sign-off every time]
recommended: the same rule as an upload: a reclaimed version replaces any approval waiting on the version before it, with no special case for where the version came from
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever writes the approvals pass
status: answered
answer: the second option, not the recommended one — pm:answers.md "a different rule: editing in Word does not disturb a pending approval, on the ground that small wording changes should not restart a sign-off every time". Carried by legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval
```

```question
id: q.legal-document-reclaim-while-locking
blocks: [legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open, legal-document.reclaim-as-version.k.same-time]
ask: A document can be sent for signature while somebody still has it open for editing — legal-document.open-in-editor.r.a-locked-document-opens-read-only only covers opening it locked, not a session that was already open when the lock landed. If Ana is mid-edit in Word when Roger sends the document for signature, what happens to her open session?
options: [the session is closed with nothing saved, and Word's own "someone else changed this file" message is what Ana sees if she keeps typing (recommended); whatever she has typed is reclaimed as one last version before the lock takes effect, so nothing she wrote is lost silently; the send itself is refused while anybody has the document open for editing, so the two can never race]
recommended: the session is closed with nothing saved, and Word's own "someone else changed this file" message is what Ana sees if she keeps typing
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the send itself is refused — pm:answers.md "the send itself is refused while anybody has the document open for editing, so the two can never race". Not the recommended option. Carried by legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open, whose enforcement belongs to sending for signature rather than to this page
```

Vinay Khatri's own audit of the live build, dated 2026-11-01
(`prd-work/pm/request-2026-11-01-word-sharepoint-sync-audit.md`), raised the two below against
`legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version`.

```question
id: q.legal-document-reclaim-session-close-trigger
blocks: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version, legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open]
ask: This page already decided a session closes on 10-minute idle or the file being closed. The live code only sets `reclaimedAt` when the document's TEXT changed — a session where somebody only left a comment, or changed nothing at all, never closes, which blocks the already-written "refuse send-for-signature while a session is open" rule from shipping: there is no way to tell a truly-closed session from a comment-only or untouched one. What should actually close a session?
options: [fix the code to match the already-decided idle timeout: fire reclaimedAt on idle regardless of whether text changed (recommended); add SharePoint file-closed detection too; add a person-facing "I'm done" control; leave it for devs]
recommended: fix the code to match the already-decided idle timeout: fire reclaimedAt on idle regardless of whether text changed
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it for devs, pm:answers.md "leave it for devs". Not the recommended option. See dec.2026-11-01.session-close-trigger-is-the-developers-call
```

```question
id: q.legal-document-reclaim-session-state-is-the-timestamp
blocks: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version]
ask: This page's rule says reclaiming "clears the session off the document." The code only stamps `reclaimedAt` — there is no separate "live session" flag that gets cleared. Is `reclaimedAt` being set itself what "cleared" means, or should there be an explicit separate session-state field?
options: [reclaimedAt being set is what "cleared" means; no separate field is needed — a session is open exactly when reclaimedAt is empty (recommended); add an explicit separate session-state field]
recommended: reclaimedAt being set is what "cleared" means; no separate field is needed — a session is open exactly when reclaimedAt is empty
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "reclaimedAt being set is what". No separate field is added; a live session is exactly the absence of reclaimedAt
```
