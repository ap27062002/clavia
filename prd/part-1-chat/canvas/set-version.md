---
id: canvas.set-version
kind: action
thing: canvas
verb: domain
title: Read an older version in the canvas
feature: feat.chat-canvas.scope.version
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.canvas.version-pick]
started_by: [chat-thread.ask]
touches: [canvas.l.playbook]
writes_fields: [canvas.f.vi]
writes_history: []
edits_kinds: []
status: draft
old_ids: [canvas.set-version.r.an-older-version-is-read-only-and-says-so -> canvas.set-version.r.an-older-version-is-read-only]
---

# Read an older version in the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-set-version.md](../../answers/canvas-set-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Points the canvas at one version of the thing it is showing, or back at the latest. One control on
the canvas does it — a version pick, from the version switcher in the header or from the name menu's
Versions on the full page — and one thing that is not a control does it too: a turn in a playbook's
own conversation puts the canvas back to the latest when it changes a clause.

Since 2026-10-31 the canvas follows the enterprise chat's version menus. The banner an older version
used to put up is gone, and with it Back to latest and Restore this version: an older version is
read-only and says nothing more, and the way back to the latest is to pick it from the same list.
The switcher is no longer the owner's alone. Anyone the playbook is shared with may open any of its
versions, read-only (f.playbook-older-versions-open-to-non-owners).

Only a playbook has versions, so in practice this is a playbook canvas's action. What a version of a
playbook is, and what restoring one does to its clauses, is part-2-playbooks and is not written.

## 2. Rules

#### canvas.set-version.r.an-older-version-is-read-only · Reading a version that is not the owner's latest makes the canvas read-only, and nothing more
**When** a person picks a version of the open playbook — from the version switcher in the header, or, for the owner on the full page, from the name menu's Versions — **the system shall** record it as the version being read, except that the owner's pick of the newest records the latest instead; and **while** the canvas reads anything other than the owner's latest, **the system shall** mark what the canvas draws read-only and **shall** show no banner, no way back and no restore beside it. The one thing that mark puts on the screen is the version being read, as v\<n\> in the header, the number the Playbooks list's Version column shows for that playbook.

```rule
id: canvas.set-version.r.an-older-version-is-read-only
ears: complex
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: decided
decision: dec.2026-11-29.a-read-only-playbook-shows-its-version
questions: []
examples: [canvas.set-version.x.an-older-version-is-read-only]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "setVersion(owner && i === last ? null : i)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "data-readonly={String(!latest)}"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "says nothing more, as there"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const readOnlyVersion = latest ? null : viewedVersionNumber({ index: current, versions, fallback: row ? listedVersionNumber(row) : 1 })"
```

**The latest is written as "no version" rather than as the last position, but only for the owner.**
The owner's pick of the newest records nothing at all, which is what makes a later open land on the
latest without knowing how many versions there are. Anyone else's pick of the newest is recorded as
its position, because for them no version is editable and "no version" means the published one.

**Where the switcher is drawn.** In the header, beside a conversation, and on the full page for
anyone who is not the owner, and only once there are two versions to switch between
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2 && !open.published && (!full || !owner)"`).
The owner on the full page reaches the same list from the name menu instead. Never on the link page,
which is one version.

#### canvas.set-version.r.an-unreadable-version-is-not-opened · A version whose saved text cannot be read is not opened, and the person is told
**If** a person picks a version whose saved text cannot be read, **then the system shall** leave the canvas on the version it was reading and **shall** say "Couldn't open this version".

```rule
id: canvas.set-version.r.an-unreadable-version-is-not-opened
ears: unwanted
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.an-unreadable-version-is-not-opened]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (versions[i]?.snap.unreadable) return void toast(OPEN_VERSION_FAILED)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Couldn't open this version"
```

Picking the version already on screen does nothing and says nothing
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (i === current) return"`).

#### canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it · Back to latest, and a restore that succeeded, used to put the canvas back to the latest
**When** somebody chose Back to latest in the banner, or a restore of the version being read finished without failing, **the system shall** put the canvas back to reading the latest. (This is the superseded behaviour; see below.)

```rule
id: canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it
ears: event
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: removed
decision: none
questions: []
examples: [canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "says nothing more, as there"
```

**This is not what the canvas does now.** The playbook parity pass of 2026-10-31
(pm:request-2026-10-31-playbook-chargepoint-parity.md "Versioning correctly or not.") took the banner away, and Back to latest and
Restore this version went with it. The latest is reached by picking it from the version list, which
is canvas.set-version.r.an-older-version-is-read-only. Whether a restore should come back at all is
the PM's (f.playbook-restore-has-no-equivalent).

#### canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen · A restore that failed used to leave the canvas on the version it was reading
**If** a restore of the version being read failed, **then the system shall** leave the canvas reading that same older version, and say only that the version could not be restored. (This is the superseded behaviour; see below.)

```rule
id: canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen
ears: unwanted
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: removed
decision: none
questions: []
examples: [canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "says nothing more, as there"
```

**There is no restore on the canvas any more**, so it cannot fail there. The control went on
2026-10-31 with the banner; see canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it.

#### canvas.set-version.r.with-nothing-open-it-changes-nothing · With no canvas open, setting a version does nothing
**If** a version is set while nothing is open in the canvas, **then the system shall** leave the canvas exactly as it is, writing no version and opening nothing, so a turn that reports a new version into a conversation whose canvas has been closed changes nothing on the screen.

```rule
id: canvas.set-version.r.with-nothing-open-it-changes-nothing
ears: unwanted
uses: [canvas.f.vi]
cases: []
states: [canvas.s.closed]
status: unknown
decision: none
questions: [q.chat-ask-no-screen-reaches-the-chat-store-flows]
examples: [canvas.set-version.x.with-nothing-open-it-changes-nothing]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s))"
```

No caller reaches this guard today. The playbook viewer is on the screen only while a playbook is
open, and a turn in a playbook's conversation finds no editor to write through when the canvas is
closed, so it says so and sets no version
(`fe:clavia/chat/chatStore.ts "if (!editor || !pb) return land({ text: PB_CLOSED }, 420)"`). The
guard is kept because the store is the frame's, and it holds whoever calls it.

#### canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version · A request canvas has no versions, and setting one on it is read by nothing
**The system shall** keep the version being read on whatever is in the canvas without asking what kind it is, while only a playbook canvas reads the field — a request canvas has no version list, is drawn with its read-only mark off whatever the field says, and so can carry a version that nothing anywhere shows.

```rule
id: canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version
ears: ubiquitous
uses: [canvas.f.vi, canvas.f.kind]
cases: []
states: [canvas.s.older-version]
status: unknown
decision: none
questions: [q.canvas-open-request-no-screen-reaches-it]
examples: [canvas.set-version.x.only-a-playbook-canvas-ever-reads-a-version]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts "setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s))"
  - fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "its name, Submit, full screen and close"
  - fe:clavia/artifact/ArtifactViewer.tsx "<RequestDraftArtifactLazy key={key} draftId={artifact.props.draftId} />"
```

It does not arise today, because the only ways in are the version pick on a playbook canvas and one
turn in a playbook's own conversation. Its test needs a request canvas, and no conversation makes one
since LB-99, so it waits on q.canvas-open-request-no-screen-reaches-it. What a playbook canvas does
with the field is canvas.set-version.r.an-older-version-is-read-only. It is written because the field is declared on the canvas and
not on the playbook half of it, so nothing in the shape itself keeps the two apart.

#### canvas.set-version.r.the-chat-puts-it-back-to-the-latest · A turn in a playbook's conversation puts the canvas back to the latest, where its change is
**When** a turn in a playbook's own conversation works out a clause change, **the system shall** write the change through the playbook editor open in the canvas beside it, mark the changed clause, and put the canvas back to reading the latest — so a person who was reading an older version sees the change on the screen, and the turn makes no version and says the change is saved and not yet published.

```rule
id: canvas.set-version.r.the-chat-puts-it-back-to-the-latest
ears: event
uses: [canvas.f.vi]
cases: [same-time]
states: [canvas.s.older-version, canvas.s.beside]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-playbook-panel-and-the-chat-read-two-stores]
examples: [canvas.set-version.x.the-chat-puts-it-back-to-the-latest]
proofs: []
sources:
  - fe:clavia/chat/chatStore.ts "editor.change(spec.change)"
  - fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setFlash(spec.clauseId)"
  - fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)"
  - fe:clavia/playbooks/usePlaybookEditor.ts "with every edit written back through"
  - fe:clavia/playbooks/playbookChat.ts "Reviews keep using the published version until you press Publish."
  - pm:answers.md "a change asked for in the chat is the change the panel shows"
```

**This is the one start of this action that is not a control.** It writes no version: a version is
a stored row only the publish automation makes, so the turn's change is unpublished work until
somebody presses Publish. It was a `conflict` until the PM
settled on 2026-10-29 that a conversation and the panel beside it must work on one set of records
(canvas.r.the-chat-and-the-panel-must-work-on-the-same-records), and the defect behind it closed on
2026-10-30: LB-169 rewired the turn to write through the live playbook editor, so a change asked for
in the conversation is now a change to the records the panel reads — the history of the two-stores
split is canvas.r.the-playbook-panel-is-live-and-the-chat-beside-it-is-not. Putting the canvas back
to the latest is exactly right when a change has just been written to the latest version, which is
now what happens.

## 3. Examples

```example
id: canvas.set-version.x.an-older-version-is-read-only
rules: [canvas.set-version.r.an-older-version-is-read-only]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas beside its conversation and has five versions, the fifth being the latest; Priya owns it
  - Sam may see PB-1 but does not own it
when: Priya picks version 3 from the version switcher, and then picks version 5; later Sam opens PB-1 and picks version 2
then:
  - on version 3 Priya's canvas is read-only, and there is no banner, no Back to latest and no Restore this version
  - on version 5 the canvas is editable again, and nothing records that a version was chosen at all
  - Sam's canvas opens on the published version, and on version 2 it is read-only too; nothing Sam is shown is ever editable
  - read back: the version tag on PB-1's header reads v3 while version 3 is on screen, and v5 after; the list marks v5 Latest
proof: none
```

```example
id: canvas.set-version.x.an-unreadable-version-is-not-opened
rules: [canvas.set-version.r.an-unreadable-version-is-not-opened]
case: n/a: an input refusal, not one of the six cases
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas, showing its latest version, and the saved text of its version 2 cannot be read
when: Priya picks version 2 from the version switcher
then:
  - a message says "Couldn't open this version"
  - the canvas stays on the latest, editable
  - read back: the version tag still reads the latest's number
proof: none
```

```example
id: canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it
rules: [canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas, read-only, showing version 3 of five
when: Priya looks for Back to latest or Restore this version
then:
  - neither is on the screen any more; to go back to the latest she picks v5 from the version list
proof: none
```

```example
id: canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen
rules: [canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas, read-only, showing version 3 of five
when: Priya looks for a way to restore version 3
then:
  - the canvas offers none, so no restore can fail on it
proof: none
```

```example
id: canvas.set-version.x.with-nothing-open-it-changes-nothing
rules: [canvas.set-version.r.with-nothing-open-it-changes-nothing]
case: outside
states: [canvas.s.closed]
given:
  - Priya is in playbook PB-1's own conversation and has closed the canvas
when: Priya asks the conversation to change a clause
then:
  - the turn says the playbook is not open beside the chat yet, so there is nothing for it to change
  - no canvas opens and no version is set
  - nothing on the screen changes except the turn's own words
proof: none
```

```example
id: canvas.set-version.x.only-a-playbook-canvas-ever-reads-a-version
rules: [canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version]
case: outside
states: [canvas.s.older-version]
given:
  - Ana has request draft D1 in the canvas beside its conversation
when: a version is set on the canvas while D1 is the thing open
then:
  - the value is recorded on the open canvas
  - nothing on the screen changes: the request panel has no version list and is drawn editable whatever the value is
  - opening a playbook afterwards puts the value back to the latest, so it never reaches a canvas that would read it
  - read back: D1's header still shows no version tag, and its fields can still be typed into
proof: none
```

```example
id: canvas.set-version.x.the-chat-puts-it-back-to-the-latest
rules: [canvas.set-version.r.the-chat-puts-it-back-to-the-latest]
case: same-time
states: [canvas.s.older-version, canvas.s.beside]
given:
  - playbook PB-1 is in the canvas beside its own conversation, read-only, showing version 3 of five
when: Priya asks the conversation to tighten a clause
then:
  - the canvas goes back to reading the latest and is editable again, with the changed clause marked
  - the turn says the change is saved in the playbook and that reviews keep using the published version until Publish is pressed
  - no version is made: the version tag still reads v5
  - read back: closing PB-1 and opening it again from the Playbooks list shows the tightened clause, because it was written to the stored clause rows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| canvas.set-version~canvas.l.playbook | canvas.l.playbook | keep | nothing happens to the playbook: the canvas records a position in its version list and the panel reads that version, read-only. Since 2026-10-31 the canvas has no restore, so no start of this action changes the playbook | canvas.set-version.r.an-older-version-is-read-only | today | see canvas.set-version.r.an-older-version-is-read-only |

## 5. People part way through
None: the canvas has no part-way state and reaches none, so reading an older version starts and ends
nobody's wait.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.set-version.k.same-time | same-time | canvas.set-version.r.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.copy | copy | n/a: a canvas is never copied |
| canvas.set-version.k.outside | outside | canvas.set-version.x.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.who-may | who-may | canvas.r.who-may |
| canvas.set-version.k.time | time | n/a: the canvas changes version at once. The display pace a chat turn plays out at delays the turn, not this: by the time the turn calls it, the pause is over |
| canvas.set-version.k.changed-while-open | changed-while-open | canvas.set-version.r.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.input-while-busy | input-while-busy | n/a: a version pick calls nothing, so there is no call to be busy during. The versions come in with the playbook, and the pick only reads what is already loaded (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "The versions come in with the playbook"`). The restore that was this page's one real call went on 2026-10-31 |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-version.t.version-row | screen.canvas.version-pick | v\<number\>, the version's own title, the day and time it was taken or Latest on the newest, and who wrote it | true. The list is newest first and the version on screen is marked. Nothing on an older version says it is read-only; the editor simply takes no typing | canvas.set-version.r.an-older-version-is-read-only | yes |
| canvas.set-version.t.open-failed | screen.canvas.version-pick | Couldn't open this version | true: the canvas stays on the version it was reading | canvas.set-version.r.an-unreadable-version-is-not-opened | yes |
| canvas.set-version.t.chat-says-a-new-version | screen.canvas.version-pick | the version tag on the header, which reads v\<number\> of the version being read | after a turn in a playbook's conversation changes a clause, the tag goes back to the latest, and the turn says the change is saved and not yet published rather than naming a new version. The tag and the turn agree, because the turn makes no version | canvas.set-version.r.the-chat-puts-it-back-to-the-latest | yes |

## 8. Open questions
None of its own, and the one that reached this page is answered.
q.canvas-playbook-panel-and-the-chat-read-two-stores was settled on 2026-10-29: the conversation and
the panel work on the same records, and which store carries them is the data layer's part. LB-169
landed it, and the last rule on this page now says what the code does.

Two doubts this page raises are the PM's and are in `prd-work/findings.md`: whether the restore
comes back (f.playbook-restore-has-no-equivalent), and whether anyone but the owner should open
older versions (f.playbook-older-versions-open-to-non-owners).
