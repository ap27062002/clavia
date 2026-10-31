---
id: canvas.set-version
kind: action
thing: canvas
verb: domain
title: Read an older version in the canvas
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.canvas.version-pick, screen.canvas.back-to-latest, screen.playbook-artifact.restore-this-version]
started_by: [chat-thread.ask]
touches: [canvas.l.playbook]
writes_fields: [canvas.f.vi]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Read an older version in the canvas

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-set-version.md](../../answers/canvas-set-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Points the canvas at one version of the thing it is showing, or back at the latest. Three controls
on the canvas do it — a version pick (the version menu beside a conversation, or the name menu's
Versions on the full page), Back to latest in the banner an older version puts up, and a restore —
and one thing that is not a control does it too: a turn in a playbook's own conversation puts the
canvas back to the latest when it changes a clause. All three controls are the owner's: anyone else
is shown the published version and has no version pick.

Only a playbook has versions, so in practice this is a playbook canvas's action. What a version of a
playbook is, and what restoring one does to its clauses, is part-2-playbooks and is not written.

## 2. Rules

#### canvas.set-version.r.an-older-version-is-read-only-and-says-so · Reading a version that is not the latest makes the canvas read-only and puts a banner over it
**When** the owner picks a version of the open playbook, from the version menu beside a conversation or from the name menu's Versions on the full page, **the system shall** record it as the version being read unless it is the last one in the list, in which case it shall record the latest instead; and **while** a version that is not the latest is being read, **the system shall** mark what the canvas draws read-only and show a banner naming that version, when it was made and who by, with a way back to the latest and a way to restore it.

```rule
id: canvas.set-version.r.an-older-version-is-read-only-and-says-so
ears: complex
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.an-older-version-is-read-only-and-says-so]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:514 "onPick={(i) => setVersion(i === versions.length - 1 ? null : i)}"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:345 "setVersion(i === versions.length - 1 ? null : i)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:504 "data-readonly={String(!latest)}"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:491 "Viewing <b>v{versions[current]?.number"
```

**The latest is written as "no version" rather than as the last position**, which is the one thing
about this field worth knowing: picking the newest version from the menu records nothing at all, and
that is what makes a later open or a later restore land on the latest without having to know how many
versions there are.

#### canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it · Back to latest, and a restore that succeeds, both put the canvas back to the latest
**When** somebody chooses Back to latest in the banner, or a restore of the version being read finishes without failing, **the system shall** put the canvas back to reading the latest, so what is drawn is editable again and the banner goes.

```rule
id: canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it
ears: event
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:494 "onClick={() => setVersion(null)}"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:291 "setVersion(null)"
```

A restore clears it for a reason the canvas can see even though the restore is part-2's: the restore
rewrites what the latest version holds, so the version the person was reading and the latest are the
same text afterwards, and leaving the canvas pointed at an old position would show that text as
read-only. **Back to latest and a restore are not the same promise, though**, which is why this rule
says a restore that finishes without failing: Back to latest cannot fail, and a restore can — see the
next rule.

A restore also does not always start. It is refused before it writes anything while another restore
is still running, and when the version being read carries no number at all
(`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:283 "if (working || number == null) return"`). Neither
refusal touches the version the canvas is reading, and neither says anything on screen.

#### canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen · A restore that fails leaves the canvas on the version it was reading, and says only that it failed
**If** a restore of the version being read fails, **then the system shall** leave the canvas reading that same older version, with its banner and its read-only mark exactly as they were, and **shall** say only that the version could not be restored — so the person is told the restore failed and is not told which version they are now looking at, or that what is on the screen cannot be edited because of it.

```rule
id: canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen
ears: unwanted
uses: [canvas.f.vi]
cases: []
states: [canvas.s.older-version]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:291 "setVersion(null)"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:300 "} catch (failure) {"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx:301 "This version could not be restored."
```

The order in the code is what makes this a rule rather than a detail: the canvas is put back to the
latest **after** the write has returned, so every way the write can fail leaves the canvas where it
was. The message that follows names the restore and not the version, and the banner behind it still
says a version that is no longer the one being restored — so the one thing on screen that says which
version is being read was right before the attempt and is right after it, while the person has every
reason to think it changed.

#### canvas.set-version.r.with-nothing-open-it-changes-nothing · With no canvas open, setting a version does nothing
**If** a version is set while nothing is open in the canvas, **then the system shall** leave the canvas exactly as it is, writing no version and opening nothing, so a turn that reports a new version into a conversation whose canvas has been closed changes nothing on the screen.

```rule
id: canvas.set-version.r.with-nothing-open-it-changes-nothing
ears: unwanted
uses: [canvas.f.vi]
cases: []
states: [canvas.s.closed]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.with-nothing-open-it-changes-nothing]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts:51 "setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s))"
```

No caller reaches this guard today. The playbook viewer is on the screen only while a playbook is
open, and a turn in a playbook's conversation finds no editor to write through when the canvas is
closed, so it says so and sets no version
(`fe:clavia/chat/chatStore.ts:82 "if (!editor || !pb) return land({ text: PB_CLOSED }, 420)"`). The
guard is kept because the store is the frame's, and it holds whoever calls it.

#### canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version · A request canvas has no versions, and setting one on it is read by nothing
**The system shall** keep the version being read on whatever is in the canvas without asking what kind it is, while only a playbook canvas reads the field — a request canvas has no version list, is drawn with its read-only mark off whatever the field says, and so can carry a version that nothing anywhere shows.

```rule
id: canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version
ears: ubiquitous
uses: [canvas.f.vi, canvas.f.kind]
cases: []
states: [canvas.s.older-version]
status: today
decision: none
questions: []
examples: [canvas.set-version.x.only-a-playbook-canvas-ever-reads-a-version]
proofs: []
sources:
  - fe:clavia/artifact/artifactStore.ts:51 "setVersion: (vi) => set((s) => (s.open ? { open: { ...s.open, vi } } : s))"
  - fe:clavia/artifact/viewers/RequestDraftArtifact.tsx:7 "its name, Submit, full screen and close"
  - fe:clavia/artifact/ArtifactViewer.tsx:15 "<RequestDraftArtifactLazy key={key} draftId={artifact.props.draftId} />"
```

It does not arise today, because the only ways in are three controls on a playbook canvas and one
turn in a playbook's own conversation. It is written because the field is declared on the canvas and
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
  - fe:clavia/chat/chatStore.ts:93 "editor.change(spec.change)"
  - fe:clavia/chat/chatStore.ts:94 "useArtifactStore.getState().setFlash(spec.clauseId)"
  - fe:clavia/chat/chatStore.ts:96 "useArtifactStore.getState().setVersion(null)"
  - fe:clavia/playbooks/usePlaybookEditor.ts:2 "written back to OBJ_lb_playbook_clause"
  - fe:clavia/playbooks/playbookChat.ts:223 "Reviews keep using the published version until you press Publish."
  - pm:answers.md:65 "a change asked for in the chat is the change the panel shows"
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
id: canvas.set-version.x.an-older-version-is-read-only-and-says-so
rules: [canvas.set-version.r.an-older-version-is-read-only-and-says-so]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas and has five versions, the fifth being the latest
when: Priya picks version 3 from the version menu, and then picks version 5
then:
  - on version 3 the canvas is read-only, with a banner naming v3, when it was made and who by, and offering Back to latest and Restore this version
  - on version 5 the banner is gone and the canvas is editable again, and nothing records that a version was chosen at all
  - read back: the version tag on PB-1's header reads v3 while version 3 is on screen, and v5 after
proof: none
```

```example
id: canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it
rules: [canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas, read-only, showing version 3 of five
when: Priya presses Back to latest, and on a second visit presses Restore this version instead
then:
  - either way the canvas ends up reading the latest, editable, with no banner
  - after the restore the latest holds version 3's text, so what is on the screen looks the same but is no longer read-only
  - read back: the version tag on PB-1's header reads v5, the latest, and opening the version menu again marks v5 as the one on screen
proof: none
```

```example
id: canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen
rules: [canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen]
case: outside
states: [canvas.s.older-version]
given:
  - playbook PB-1 is in the canvas, read-only, showing version 3 of five
when: Priya presses Restore this version and the restore fails
then:
  - a message says the version could not be restored
  - the canvas is still reading version 3, with its banner and still read-only
  - nothing says which version is on the screen now, so the message and the banner have to be read together to work it out
  - pressing it again while the first attempt is still running does nothing at all, and says nothing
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
| canvas.set-version~canvas.l.playbook | canvas.l.playbook | keep | nothing happens to the playbook: the canvas records a position in its version list and the panel reads that version. A restore does change the playbook, and that is a part-2-playbooks action with its own page; what this action contributes to it is putting the canvas back to the latest afterwards | canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it | today | see canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it |

## 5. People part way through
None: the canvas has no part-way state and reaches none, so reading an older version starts and ends
nobody's wait. What a restore does to anyone part way through a review of the playbook is
part-2-playbooks', which is not written.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.set-version.k.same-time | same-time | canvas.set-version.r.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.copy | copy | n/a: a canvas is never copied |
| canvas.set-version.k.outside | outside | canvas.set-version.x.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.who-may | who-may | canvas.r.who-may |
| canvas.set-version.k.time | time | n/a: the canvas changes version at once. The display pace a chat turn plays out at delays the turn, not this: by the time the turn calls it, the pause is over |
| canvas.set-version.k.changed-while-open | changed-while-open | canvas.set-version.r.the-chat-puts-it-back-to-the-latest |
| canvas.set-version.k.input-while-busy | input-while-busy | n/a: a restore is the one real call this part reaches, and the press that starts it is guarded both ways — the button reads Restoring… and is disabled while the call runs (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:497 "disabled={working}"`), and the handler returns at once on a second press even if the button is reached another way (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:283 "if (working \|\| number == null) return"`), with unsaved clause edits written first so the reload cannot seed them away (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:289 "await flush()"`). **What is not guarded is the version picker beside it**, which this action's other two starts use: it is not disabled while a restore runs, so a person may move the canvas to a third version and have the returning call take it off them and put the canvas back to the latest — canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it is the write that does it, and nothing tells them it was theirs that was overruled |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| canvas.set-version.t.banner | screen.canvas.version-pick | Viewing v\<number\> · \<when\> · \<who by\> | true, and the read-only mark it goes with reaches only what the canvas draws. Picking the newest version from the menu records nothing rather than recording its position, which nothing on screen says and nothing on screen needs to | canvas.set-version.r.an-older-version-is-read-only-and-says-so | yes |
| canvas.set-version.t.back-to-latest | screen.canvas.back-to-latest | Back to latest | true | canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it | yes |
| canvas.set-version.t.restore-failed | screen.playbook-artifact.restore-this-version | This version could not be restored. | true of the restore and silent about the canvas: the canvas is still reading the older version, still read-only, with the banner that names it still up. The message says what failed and not what the person is now looking at, and the control is also refused silently while another attempt is still running | canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen | no |
| canvas.set-version.t.chat-says-a-new-version | screen.canvas.version-pick | the version tag on the header, which reads v\<number\> of the version being read | after a turn in a playbook's conversation changes a clause, the tag goes back to the latest, and the turn says the change is saved and not yet published rather than naming a new version. The tag and the turn agree, because the turn makes no version | canvas.set-version.r.the-chat-puts-it-back-to-the-latest | yes |

## 8. Open questions
None of its own, and the one that reached this page is answered.
q.canvas-playbook-panel-and-the-chat-read-two-stores was settled on 2026-10-29: the conversation and
the panel work on the same records, and which store carries them is the data layer's part. LB-169
landed it, and the last rule on this page now says what the code does.
