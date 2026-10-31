---
id: book.answer-canvas-set-version
kind: generated
title: What happens when someone does this: Read an older version in the canvas
status: generated
---

# What happens when: Read an older version in the canvas

Action `canvas.set-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/set-version.md](../part-1-chat/canvas/set-version.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Back to latest" on The canvas (the banner across a playbook canvas while an older version is shown); "one version, by its number" on The canvas (the version menu); "Restore this version, and Restoring… while it runs" on screen.playbook-artifact.restore-this-version (other part: part-2-playbooks. The banner across a playbook canvas while an older version is shown, beside screen.canvas.back-to-latest. **The inventory's own id**, kept letter for letter. It does two things, and only one of them is this part's: it puts the older version back through the playbook automation the inventory names, which is part-2 and not written, and it clears the canvas's version so the panel reads the latest again. Only the second half is named in the action cell); the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.canvas.version-pick`, `screen.canvas.back-to-latest`, `screen.playbook-artifact.restore-this-version`.
- **Its own rules:** 6 (6 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Points the canvas at one version of the thing it is showing, or back at the latest. Three controls
on the canvas do it — a version pick (the version menu beside a conversation, or the name menu's
Versions on the full page), Back to latest in the banner an older version puts up, and a restore —
and one thing that is not a control does it too: a turn in a playbook's own conversation puts the
canvas back to the latest when it changes a clause. All three controls are the owner's: anyone else
is shown the published version and has no version pick.

Only a playbook has versions, so in practice this is a playbook canvas's action. What a version of a
playbook is, and what restoring one does to its clauses, is part-2-playbooks and is not written.

(from [part-1-chat/canvas/set-version.md](../part-1-chat/canvas/set-version.md))

## 2. Rules it follows

#### canvas.set-version.r.an-older-version-is-read-only-and-says-so · Reading a version that is not the latest makes the canvas read-only and puts a banner over it
**When** the owner picks a version of the open playbook, from the version menu beside a conversation or from the name menu's Versions on the full page, **the system shall** record it as the version being read unless it is the last one in the list, in which case it shall record the latest instead; and **while** a version that is not the latest is being read, **the system shall** mark what the canvas draws read-only and show a banner naming that version, when it was made and who by, with a way back to the latest and a way to restore it.
- Status: today.
- Example canvas.set-version.x.an-older-version-is-read-only-and-says-so: Given playbook PB-1 is in the canvas and has five versions, the fifth being the latest. When Priya picks version 3 from the version menu, and then picks version 5. Then on version 3 the canvas is read-only, with a banner naming v3, when it was made and who by, and offering Back to latest and Restore this version; on version 5 the banner is gone and the canvas is editable again, and nothing records that a version was chosen at all; read back: the version tag on PB-1's header reads v3 while version 3 is on screen, and v5 after.

#### canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it · Back to latest, and a restore that succeeds, both put the canvas back to the latest
**When** somebody chooses Back to latest in the banner, or a restore of the version being read finishes without failing, **the system shall** put the canvas back to reading the latest, so what is drawn is editable again and the banner goes.
- Status: today.
- Example canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it: Given playbook PB-1 is in the canvas, read-only, showing version 3 of five. When Priya presses Back to latest, and on a second visit presses Restore this version instead. Then either way the canvas ends up reading the latest, editable, with no banner; after the restore the latest holds version 3's text, so what is on the screen looks the same but is no longer read-only; read back: the version tag on PB-1's header reads v5, the latest, and opening the version menu again marks v5 as the one on screen.

#### canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen · A restore that fails leaves the canvas on the version it was reading, and says only that it failed
**If** a restore of the version being read fails, **then the system shall** leave the canvas reading that same older version, with its banner and its read-only mark exactly as they were, and **shall** say only that the version could not be restored — so the person is told the restore failed and is not told which version they are now looking at, or that what is on the screen cannot be edited because of it.
- Status: today.
- Example canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen: Given playbook PB-1 is in the canvas, read-only, showing version 3 of five. When Priya presses Restore this version and the restore fails. Then a message says the version could not be restored; the canvas is still reading version 3, with its banner and still read-only; nothing says which version is on the screen now, so the message and the banner have to be read together to work it out; pressing it again while the first attempt is still running does nothing at all, and says nothing.

#### canvas.set-version.r.with-nothing-open-it-changes-nothing · With no canvas open, setting a version does nothing
**If** a version is set while nothing is open in the canvas, **then the system shall** leave the canvas exactly as it is, writing no version and opening nothing, so a turn that reports a new version into a conversation whose canvas has been closed changes nothing on the screen.
- Status: today.
- Example canvas.set-version.x.with-nothing-open-it-changes-nothing: Given Priya is in playbook PB-1's own conversation and has closed the canvas. When Priya asks the conversation to change a clause. Then the turn says the playbook is not open beside the chat yet, so there is nothing for it to change; no canvas opens and no version is set; nothing on the screen changes except the turn's own words.

#### canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version · A request canvas has no versions, and setting one on it is read by nothing
**The system shall** keep the version being read on whatever is in the canvas without asking what kind it is, while only a playbook canvas reads the field — a request canvas has no version list, is drawn with its read-only mark off whatever the field says, and so can carry a version that nothing anywhere shows.
- Status: today.
- Example canvas.set-version.x.only-a-playbook-canvas-ever-reads-a-version: Given Ana has request draft D1 in the canvas beside its conversation. When a version is set on the canvas while D1 is the thing open. Then the value is recorded on the open canvas; nothing on the screen changes: the request panel has no version list and is drawn editable whatever the value is; opening a playbook afterwards puts the value back to the latest, so it never reaches a canvas that would read it; read back: D1's header still shows no version tag, and its fields can still be typed into.

#### canvas.set-version.r.the-chat-puts-it-back-to-the-latest · A turn in a playbook's conversation puts the canvas back to the latest, where its change is
**When** a turn in a playbook's own conversation works out a clause change, **the system shall** write the change through the playbook editor open in the canvas beside it, mark the changed clause, and put the canvas back to reading the latest — so a person who was reading an older version sees the change on the screen, and the turn makes no version and says the change is saved and not yet published.
- Status: today; open: q.canvas-playbook-panel-and-the-chat-read-two-stores.
- Example canvas.set-version.x.the-chat-puts-it-back-to-the-latest: Given playbook PB-1 is in the canvas beside its own conversation, read-only, showing version 3 of five. When Priya asks the conversation to tighten a clause. Then the canvas goes back to reading the latest and is editable again, with the changed clause marked; the turn says the change is saved in the playbook and that reviews keep using the published version until Publish is pressed; no version is made: the version tag still reads v5; read back: closing PB-1 and opening it again from the Playbooks list shows the tightened clause, because it was written to the stored clause rows.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → n/a: the playbook table `OBJ_lb_playbook`, which belongs to part-2-playbooks and has no page this run; see the Not written list on part-0-front/features.md): **keep**. Nothing happens to the playbook: the canvas records a position in its version list and the panel reads that version. A restore does change the playbook, and that is a part-2-playbooks action with its own page; what this action contributes to it is putting the canvas back to the latest afterwards.
  - Rule [canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it](../part-1-chat/canvas/set-version.md) · Back to latest, and a restore that succeeds, both put the canvas back to the latest (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of the six writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; open: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- **copy**: n/a, a canvas is never copied.
- **input-while-busy**: n/a, a restore is the one real call this part reaches, and the press that starts it is guarded both ways — the button reads Restoring… and is disabled while the call runs (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:497 "disabled={working}"`), and the handler returns at once on a second press even if the button is reached another way (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:283 "if (working || number == null) return"`), with unsaved clause edits written first so the reload cannot seed them away (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:289 "await flush()"`). **What is not guarded is the version picker beside it**, which this action's other two starts use: it is not disabled while a restore runs, so a person may move the canvas to a third version and have the returning call take it off them and put the canvas back to the latest — canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it is the write that does it, and nothing tells them it was theirs that was overruled.
- **outside**: [canvas.set-version.x.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md). Given playbook PB-1 is in the canvas beside its own conversation, read-only, showing version 3 of five. When Priya asks the conversation to tighten a clause. Then the canvas goes back to reading the latest and is editable again, with the changed clause marked; the turn says the change is saved in the playbook and that reviews keep using the published version until Publish is pressed; no version is made: the version tag still reads v5; read back: closing PB-1 and opening it again from the Playbooks list shows the tightened clause, because it was written to the stored clause rows.
- **same-time**: [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; open: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- **time**: n/a, the canvas changes version at once. The display pace a chat turn plays out at delays the turn, not this: by the time the turn calls it, the pause is over.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

- screen.playbook-artifact.restore-this-version shows: This version could not be restored.. What really happens: true of the restore and silent about the canvas: the canvas is still reading the older version, still read-only, with the banner that names it still up. The message says what failed and not what the person is now looking at, and the control is also refused silently while another attempt is still running (rule [canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen](../part-1-chat/canvas/set-version.md)).

## 9. Rules on other pages that decide part of this

- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 10. Open questions on the way

- [q.canvas-playbook-panel-and-the-chat-read-two-stores](../part-1-chat/canvas/00-about.md) (two-way door, answered): On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? If no answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
