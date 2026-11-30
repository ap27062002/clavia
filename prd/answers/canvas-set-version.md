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
- **Started from:** "one version: v<n>, its own title, the day and time it was taken or Latest on the newest, and who wrote it" on The canvas (the version menu under screen.canvas.version-history, and the owner's name menu's Versions on the full page; newest first, with the one on screen marked); "Versions, opening the list of versions, newest first" on Playbook header and title menu (the title menu, once there is a version. Decided: anyone who may see the playbook may open each older version (obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version, dec.2026-11-02.playbook-versions-and-history), and Restore on it is for the owner and every editor (dec.2026-11-02.playbook-new-controls-place). Today the item is the owner's alone and others switch with screen.canvas.version-history, a gap); the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.canvas.version-pick`.
- **Its own rules:** 7 (1 decided, 2 removed, 2 today, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-1-chat/canvas/set-version.md](../part-1-chat/canvas/set-version.md))

## 2. Rules it follows

#### canvas.set-version.r.an-older-version-is-read-only · Reading a version that is not the owner's latest makes the canvas read-only, and nothing more
**When** a person picks a version of the open playbook — from the version switcher in the header, or, for the owner on the full page, from the name menu's Versions — **the system shall** record it as the version being read, except that the owner's pick of the newest records the latest instead; and **while** the canvas reads anything other than the owner's latest, **the system shall** mark what the canvas draws read-only and **shall** show no banner, no way back and no restore beside it. The one thing that mark puts on the screen is the version being read, as v\<n\> in the header, the number the Playbooks list's Version column shows for that playbook.
- Status: decided.
- Example canvas.set-version.x.an-older-version-is-read-only: Given playbook PB-1 is in the canvas beside its conversation and has five versions, the fifth being the latest; Priya owns it; Sam may see PB-1 but does not own it. When Priya picks version 3 from the version switcher, and then picks version 5; later Sam opens PB-1 and picks version 2. Then on version 3 Priya's canvas is read-only, and there is no banner, no Back to latest and no Restore this version; on version 5 the canvas is editable again, and nothing records that a version was chosen at all; Sam's canvas opens on the published version, and on version 2 it is read-only too; nothing Sam is shown is ever editable; read back: the version tag on PB-1's header reads v3 while version 3 is on screen, and v5 after; the list marks v5 Latest.

#### canvas.set-version.r.an-unreadable-version-is-not-opened · A version whose saved text cannot be read is not opened, and the person is told
**If** a person picks a version whose saved text cannot be read, **then the system shall** leave the canvas on the version it was reading and **shall** say "Couldn't open this version".
- Status: today.
- Example canvas.set-version.x.an-unreadable-version-is-not-opened: Given playbook PB-1 is in the canvas, showing its latest version, and the saved text of its version 2 cannot be read. When Priya picks version 2 from the version switcher. Then a message says "Couldn't open this version"; the canvas stays on the latest, editable; read back: the version tag still reads the latest's number.

#### canvas.set-version.r.back-to-latest-and-a-restore-both-clear-it · Back to latest, and a restore that succeeded, used to put the canvas back to the latest
**When** somebody chose Back to latest in the banner, or a restore of the version being read finished without failing, **the system shall** put the canvas back to reading the latest. (This is the superseded behaviour; see below.)
- Status: removed.
- Example canvas.set-version.x.back-to-latest-and-a-restore-both-clear-it: Given playbook PB-1 is in the canvas, read-only, showing version 3 of five. When Priya looks for Back to latest or Restore this version. Then neither is on the screen any more; to go back to the latest she picks v5 from the version list.

#### canvas.set-version.r.a-restore-that-fails-leaves-the-older-version-on-screen · A restore that failed used to leave the canvas on the version it was reading
**If** a restore of the version being read failed, **then the system shall** leave the canvas reading that same older version, and say only that the version could not be restored. (This is the superseded behaviour; see below.)
- Status: removed.
- Example canvas.set-version.x.a-restore-that-fails-leaves-the-older-version-on-screen: Given playbook PB-1 is in the canvas, read-only, showing version 3 of five. When Priya looks for a way to restore version 3. Then the canvas offers none, so no restore can fail on it.

#### canvas.set-version.r.with-nothing-open-it-changes-nothing · With no canvas open, setting a version does nothing
**If** a version is set while nothing is open in the canvas, **then the system shall** leave the canvas exactly as it is, writing no version and opening nothing, so a turn that reports a new version into a conversation whose canvas has been closed changes nothing on the screen.
- Status: unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows.
- Example canvas.set-version.x.with-nothing-open-it-changes-nothing: Given Priya is in playbook PB-1's own conversation and has closed the canvas. When Priya asks the conversation to change a clause. Then the turn says the playbook is not open beside the chat yet, so there is nothing for it to change; no canvas opens and no version is set; nothing on the screen changes except the turn's own words.

#### canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version · A request canvas has no versions, and setting one on it is read by nothing
**The system shall** keep the version being read on whatever is in the canvas without asking what kind it is, while only a playbook canvas reads the field — a request canvas has no version list, is drawn with its read-only mark off whatever the field says, and so can carry a version that nothing anywhere shows.
- Status: unknown; open: q.canvas-open-request-no-screen-reaches-it.
- Example canvas.set-version.x.only-a-playbook-canvas-ever-reads-a-version: Given Ana has request draft D1 in the canvas beside its conversation. When a version is set on the canvas while D1 is the thing open. Then the value is recorded on the open canvas; nothing on the screen changes: the request panel has no version list and is drawn editable whatever the value is; opening a playbook afterwards puts the value back to the latest, so it never reaches a canvas that would read it; read back: D1's header still shows no version tag, and its fields can still be typed into.

#### canvas.set-version.r.the-chat-puts-it-back-to-the-latest · A turn in a playbook's conversation puts the canvas back to the latest, where its change is
**When** a turn in a playbook's own conversation works out a clause change, **the system shall** write the change through the playbook editor open in the canvas beside it, mark the changed clause, and put the canvas back to reading the latest — so a person who was reading an older version sees the change on the screen, and the turn makes no version and says the change is saved and not yet published.
- Status: today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores.
- Example canvas.set-version.x.the-chat-puts-it-back-to-the-latest: Given playbook PB-1 is in the canvas beside its own conversation, read-only, showing version 3 of five. When Priya asks the conversation to tighten a clause. Then the canvas goes back to reading the latest and is editable again, with the changed clause marked; the turn says the change is saved in the playbook and that reviews keep using the published version until Publish is pressed; no version is made: the version tag still reads v5; read back: closing PB-1 and opening it again from the Playbooks list shows the tightened clause, because it was written to the stored clause rows.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → obj-lb-playbook): **keep**. Nothing happens to the playbook: the canvas records a position in its version list and the panel reads that version, read-only. Since 2026-10-31 the canvas has no restore, so no start of this action changes the playbook.
  - Rule [canvas.set-version.r.an-older-version-is-read-only](../part-1-chat/canvas/set-version.md) · Reading a version that is not the owner's latest makes the canvas read-only, and nothing more (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- **copy**: n/a, a canvas is never copied.
- **input-while-busy**: n/a, a version pick calls nothing, so there is no call to be busy during. The versions come in with the playbook, and the pick only reads what is already loaded (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "The versions come in with the playbook"`). The restore that was this page's one real call went on 2026-10-31.
- **outside**: [canvas.set-version.x.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md). Given playbook PB-1 is in the canvas beside its own conversation, read-only, showing version 3 of five. When Priya asks the conversation to tighten a clause. Then the canvas goes back to reading the latest and is editable again, with the changed clause marked; the turn says the change is saved in the playbook and that reviews keep using the published version until Publish is pressed; no version is made: the version tag still reads v5; read back: closing PB-1 and opening it again from the Playbooks list shows the tightened clause, because it was written to the stored clause rows.
- **same-time**: [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- **time**: n/a, the canvas changes version at once. The display pace a chat turn plays out at delays the turn, not this: by the time the turn calls it, the pause is over.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 10. Open questions on the way

- [q.canvas-open-request-no-screen-reaches-it](../part-1-chat/canvas/open-request.md) (two-way door, open): These 4 rules say what a request canvas does: three when a conversation with an `rq-ses-` handle opens, and canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version, which is about a version set on a request canvas. Nothing hands out such a handle since LB-99, and this page says nothing can reach it today. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.canvas-playbook-panel-and-the-chat-read-two-stores](../part-1-chat/canvas/00-about.md) (two-way door, answered): On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? If no answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
