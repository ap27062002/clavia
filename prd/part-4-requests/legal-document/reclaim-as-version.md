---
id: legal-document.reclaim-as-version
kind: action
thing: legal-document
verb: domain
title: Reclaim an editor session as a new version
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.editor-connector, timer.editor-idle]
started_from: [timer.editor-idle]
started_by: []
touches: [legal-document.l.request, legal-document.l.last-edited-by]
writes_fields: [legal-document.f.editor-file, legal-document.f.versions, legal-document.f.last-edited]
writes_history: [kind.legal-activity-ev.version]
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Reclaim an editor session as a new version

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-reclaim-as-version.md](../../answers/legal-document-reclaim-as-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When editing stops — 10 minutes pass with no change reaching Clavia from the file, the same for both
editors — Clavia pulls the file's current contents in as a new version, named "Edited in Word" or
"Edited in Google Docs", with the editors' names, and closes the live session on
`legal-document.f.editor-file`. The version is credited to the person who opened the file in Clavia,
and the document's last editor (`legal-document.f.last-edited`) becomes that person, at the moment the
editor last saved the file.

Built for Word: `Legal Document | Editor Sync` runs every minute and calls `Legal Document |
SharePoint` `sync`, which saves the version through `Legal Document | Add` with `fromEditor` set
(LB-331). Google Docs has no open yet (legal-document.open-in-editor), so there is no Google session
to bring back.

## 2. Rules

#### legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · An idle editing session is closed, and saved as a new version when its text changed
**When** an editor file has had no change reach Clavia for 10 minutes, the same for SharePoint and Google Docs, **the system shall** close the session by stamping its reclaimed time, whether or not its text changed; **and when** its text did change, **the system shall** also save its contents as a new version named for the editor it came from, carrying every editor's name who had the session open, so the document's version list always reflects what the outside file last held.

```rule
id: legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version
ears: event
uses: [legal-document.f.editor-file, legal-document.f.versions]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.an-editor-session-closes-on-idle
questions: []
examples: [legal-document.reclaim-as-version.x.idle-session-becomes-a-version, legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
  - pm:answers.md "10 minutes, the same for both SharePoint and Google Docs, as the 2026-10-30 spec already says"
  - pm:answers.md "leave it for devs"
  - pm:answers.md "reclaimedAt being set is what"
```

**What closes a session.** The developers chose the idle timeout alone
([dec.2026-11-02.an-editor-session-closes-on-idle](../../decisions/dec.2026-11-02.an-editor-session-closes-on-idle.md)):
`Legal Document | Editor Sync`, a scheduled automation, runs every minute (every 5 until 2026-11-03, dec.2026-11-03.word-comments-come-back-at-the-next-sync) and calls
`Legal Document | SharePoint` `sync` for each document with a live session; a sync that finds the file
idle for 10 minutes stamps `editorFile.reclaimedAt`. A session is live exactly while `openedAt` is later
than `reclaimedAt` (or `reclaimedAt` is empty) and the file is not gone; Signing, Editor Sync and
SharePoint `sync` all use this one test. Each open re-stamps `openedAt`, a second person's too. The
timer also syncs a closed session's file while the document is not locked: text typed in Word after
the close is saved as a version and re-stamps `openedAt`, so the session is live again until its next
idle close. SharePoint's own file-closed signal is not read.

#### legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it · The version from the editor names the person who opened the file, who becomes the document's last editor
**When** an editor session's text is saved as a new version, **the system shall** credit the version to the person who last opened the file in Clavia during that session (when nobody opened it since the last close, the last person who ever did), list everyone who opened it during the session on the version, name that person on the request's Activity line, and set the document's last editor to that person, at the moment the editor last saved the file.

```rule
id: legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it
ears: event
uses: [legal-document.f.editor-file, legal-document.f.versions, legal-document.f.last-edited]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it]
proofs: []
sources:
  - pm:answers.md "the platform user, as the id already suggests, written by the save-version automation whenever a person saves one"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_13.json "a version taken back from Word: the timer that brings it runs as nobody, so its author is who opened the file in Clavia"
```

**Who that is.** The timer that saves the version runs as no person, so the version cannot take its
author from the run. Clavia knows who opened the file (`editorFile.openedBy`, written only by Open in
Word); SharePoint's own "modified by" is not read. The latest opener is the developers' reading for a
session two people shared (a two-way door); every opener is still listed on the version.

#### legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval · Reclaiming a new version leaves any approval waiting on the one before it exactly as it is
**When** a reclaimed version is saved and the document's last version had an approval waiting on it, **the system shall not** replace, reset or otherwise touch that approval — an in-place Word edit is not treated as a fresh upload, on the ground that small wording changes should not restart a sign-off every time.

```rule
id: legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval]
proofs: []
sources:
  - pm:answers.md "a different rule: editing in Word does not disturb a pending approval, on the ground that small wording changes should not restart a sign-off every time"
```

**What this leaves unsettled, on purpose.** The approval was raised against a version number — the
one before the reclaim — and the reclaim still advances the document to a new version the same way
an idle session or a closed tab always does. Whether the waiting approval's own version pointer
should move forward with it, or stay put naming a version that is no longer the document's current
one, is a narrower question this answer does not reach; it belongs to the approvals pass itself,
once that page exists to decide what its own pointer means.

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
id: legal-document.reclaim-as-version.x.idle-session-becomes-a-version
rules: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana and Roger both have the Northwind NDA open in Word, inside RQ-1052's folder
  - neither has typed anything for the idle length the connector watches for
when: the idle timeout fires
then:
  - a new version is saved, named "Edited in Word", carrying both Ana's and Roger's names
  - the document's editor-file is cleared, so the band showing who has it open disappears
  - approvals and comparisons on this new version work exactly as they would on an uploaded one
proof: none
```

```example
id: legal-document.reclaim-as-version.x.an-untouched-session-closes-without-a-version
rules: [legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana opens the Northwind NDA in Word and closes it without typing anything
when: the editor timer's sync finds the file idle for 10 minutes
then:
  - the session is closed: the document's editor-file carries a reclaimed time later than its opened time
  - no new version is added, since the text did not change
  - read back: the document can now be sent for signature
proof: none
```

```example
id: legal-document.reclaim-as-version.x.a-word-version-names-who-opened-it
rules: [legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it]
case: who-may
states: []
given:
  - Ana opens the Northwind NDA in Word from Clavia and adds a sentence; Word saves it at 10:02
  - nobody touches the file for the next 10 minutes
when: the editor timer's sync finds the file idle
then:
  - v4 "Edited in Word" is saved, by Ana, with Ana as its only editor
  - the request's Activity reads "added v4 of Northwind NDA: Edited in Word", by Ana
  - read back: the document's last editor is Ana, at 10:02
proof: none
```

```example
id: legal-document.reclaim-as-version.x.reclaiming-does-not-disturb-a-pending-approval
rules: [legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval]
case: outside
states: []
given:
  - v3 of the Northwind NDA has an approval waiting on Roger's manager
  - Ana opens v3 in Word and edits it; the idle timeout reclaims it as v4
when: v4 is saved
then:
  - the approval waiting on v3 is left exactly as it is — not replaced, not reset
  - Roger's manager is not asked again just because v4 now exists
  - today the reclaim runs, but the approve action does not exist yet, so there is no waiting approval for it to leave alone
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

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.reclaim-as-version~legal-document.l.request | legal-document.l.request | keep | the request is unaffected; only the one document gains a version, or only its session closes | legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version | decided | see legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version |
| legal-document.reclaim-as-version~legal-document.l.last-edited-by | legal-document.l.last-edited-by | keep | the document's last editor now points at the person who opened the file; the platform user itself is not changed | legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it | decided | see legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it |

## 5. People part way through
None: this action is itself what ends the only part-way state this feature has — an open editing
session — rather than putting anybody into one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.reclaim-as-version.k.same-time | same-time | q.legal-document-reclaim-while-locking |
| legal-document.reclaim-as-version.k.copy | copy | n/a: reclaiming never copies a document; it adds one version to the one row the session was on |
| legal-document.reclaim-as-version.k.outside | outside | legal-document.reclaim-as-version.r.reclaiming-does-not-disturb-a-pending-approval |
| legal-document.reclaim-as-version.k.who-may | who-may | n/a: no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control |
| legal-document.reclaim-as-version.k.time | time | n/a: it takes effect the moment the connector or the timer fires; nothing about the save itself depends on when that is |
| legal-document.reclaim-as-version.k.part-done | part-done | q.legal-document-reclaim-idle-minutes |

## 7. Screen text that must match
None: this action is started by a timer and a connector webhook, not a screen control, so no
screen text describes it directly. `legal-document.open-in-editor.t.menu-item` is where the
document row's own "Editing in Word since …" band is described, and that band is what this action
clears.

## 8. Open questions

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
answer: 10 minutes, the same for both editors — pm:answers.md "10 minutes, the same for both SharePoint and Google Docs, as the 2026-10-30 spec already says". Carried by legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version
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
