---
id: book.answer-canvas-set-expanded
kind: generated
title: What happens when someone does this: Put the canvas full screen, or beside the conversation again
status: generated
---

# What happens when: Put the canvas full screen, or beside the conversation again

Action `canvas.set-expanded`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/set-expanded.md](../part-1-chat/canvas/set-expanded.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Escape" on The canvas (`event: auto`, keyboard. It answers only while a **playbook** canvas is drawn, and not while the caret is in a box or a menu is open. **A control the PM has decided to take away** (2026-10-29): Escape is to close nothing and to leave no full screen, and screen.canvas.close becomes the only way out, so that one key never does two different things (pm:answers.md "Escape closes nothing: the Close control is the only way out"). The action cell is what it reaches today; the settled answer is that it stops reaching anything); "Full screen, or Exit full screen once it is (the aria-label and the title)" on The canvas (the canvas header, on both kinds, and not drawn at all on a playbook opened from a list); "Full screen, or Exit full screen once it is (the aria-label and the title)" on A request's document beside a chat (the panel's header).
- **Where the code starts it:** `screen.canvas.full-screen`, `screen.canvas.escape`.
- **Its own rules:** 5 (1 removed, 4 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Switches the canvas between sitting beside the conversation and covering it. One control does both,
on either kind of canvas, and its label and tooltip change with what it will do next. Escape does
the same one way only, and only on a playbook.

(from [part-1-chat/canvas/set-expanded.md](../part-1-chat/canvas/set-expanded.md))

## 2. Rules it follows

#### canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen · Full screen gives the canvas the whole view and the conversation none of it
**When** somebody asks for full screen, **the system shall** give the canvas the whole of the main area and the conversation no width at all, so the conversation is not on the screen while the canvas is full screen, and the resize separator between them takes no pointer.
- Status: today.
- Example canvas.set-expanded.x.full-screen-takes-the-conversation-off-the-screen: Given Ana has request draft D1 beside conversation `rq-ses-D1`, on a wide window. When Ana presses Full screen on the canvas. Then the canvas fills the main area and the conversation is given no width, so none of it is readable; the separator between them takes no pointer, so the canvas cannot be dragged narrower to get the conversation back; read back: the same control on D1's header now reads Exit full screen.

#### canvas.set-expanded.r.the-same-control-puts-it-back · The same control puts the canvas back beside the conversation
**When** somebody asks for full screen on a canvas that is already full screen, **the system shall** put it back beside the conversation, so one control is the whole of the switch and its label and tooltip say which of the two it will do next.
- Status: today.
- Example canvas.set-expanded.x.the-same-control-puts-it-back: Given Ana's request canvas is full screen, and the control now reads Exit full screen. When Ana presses it again. Then the canvas is beside the conversation again, at whatever width it had; the control reads Full screen again; read back: the conversation is readable on the left again, and the separator between the two takes a drag.

#### canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen · A playbook opened from a list has no way back to sitting beside anything
**While** a playbook was opened full screen from a list or from its link, **the system shall** show no full-screen control on it at all, offering Edit with Chat instead to its owner, so such a canvas can never be put beside the conversation; and the branch of the playbook's own toggle that would take Edit with Chat from the full-screen control cannot be reached, because nothing anywhere puts a canvas opened from a list out of full screen.
- Status: today; open: q.canvas-a-list-canvas-can-never-leave-full-screen.
- Example canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen: Given Priya opened playbook PB-1 from the Playbooks list, so it is full screen and marked as from a list. When Priya looks for a way to put PB-1 beside something, and then presses Escape. Then there is no full-screen control on the header at all; Priya owns PB-1, so the controls offered are the back arrow, the name with its menu (where the versions are), Edit with Chat, Publish and Close; Escape does nothing to the canvas (canvas.r.escape-answers-nothing); Close is the way out, and the list is behind it again; no sequence of actions puts PB-1 beside a conversation except Edit with Chat, which opens a different page.

#### canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook · Escape is the one other way out of full screen, and only on a playbook
**While** a playbook is in the canvas, full screen and not opened from a list, **when** Escape is pressed outside a text box, with no menu or question open and the Publish dialog not open, **the system shall** put the canvas back beside the conversation rather than closing it, so the first Escape gives the conversation back and only a second one closes the canvas. (This is the superseded behaviour; see below.)
- Status: removed; answered: q.canvas-escape-is-playbook-only.
- Example canvas.set-expanded.x.escape-leaves-full-screen-on-a-playbook: Given Priya has playbook PB-1 full screen beside conversation C1, opened from a card in C1 and not from a list. When Priya presses Escape once, with no menu open and nothing focused. Then the canvas is beside C1 again and C1 is readable; the canvas is still open on PB-1; a second Escape then closes it; read back: after the first Escape, the full-screen control on PB-1's header reads Full screen again.

#### canvas.set-expanded.r.each-press-flips-what-is-on-screen · Two presses in a row end where they started, and another tab keeps its own
**When** the full-screen control is pressed twice in a row, **the system shall** flip the layout once for each press, from what is on the screen at that press, so two presses end where they started; **and** a press in one tab of the app **shall** leave the canvas in any other tab as it is, because each tab keeps its own canvas in its own memory.
- Status: today.
- Example canvas.set-expanded.x.each-press-flips-what-is-on-screen: Given Ana has request draft D1 beside conversation `rq-ses-D1`, and the same app open in a second tab. When Ana presses Full screen twice in quick succession in the first tab. Then the first press puts the canvas full screen and the second puts it back beside the conversation; the second tab is not told and does not change; read back: the control on D1's header reads Full screen, and the second tab shows its canvas as it was.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, full screen is one boolean in the browser's own memory, written by this action and by the open and close beside it, every one of them this person's own control on this screen — so nothing can change it under the screen it is on. A turn in the conversation beside it writes the frame too, but only the version (canvas.set-version.r.the-chat-puts-it-back-to-the-latest), and it leaves this value alone. What another writer can change is the record the panel draws, which is answered on canvas.open-playbook.k.changed-while-open.
- **copy**: n/a, a canvas is never copied.
- **input-while-busy**: n/a, the layout write calls nothing, so it has no call of its own to be busy during. The playbook editor's real calls in the panel do not touch it either: the full-screen control is never disabled while a save runs, and it does not need to be, because the two write different stores and neither reads the other. Since 2026-10-31 there is no restore on the canvas to run beside it.
- **outside**: [canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen](../part-1-chat/canvas/set-expanded.md). Given Priya opened playbook PB-1 from the Playbooks list, so it is full screen and marked as from a list. When Priya looks for a way to put PB-1 beside something, and then presses Escape. Then there is no full-screen control on the header at all; Priya owns PB-1, so the controls offered are the back arrow, the name with its menu (where the versions are), Edit with Chat, Publish and Close; Escape does nothing to the canvas (canvas.r.escape-answers-nothing); Close is the way out, and the list is behind it again; no sequence of actions puts PB-1 beside a conversation except Edit with Chat, which opens a different page.
- **same-time**: [canvas.set-expanded.r.each-press-flips-what-is-on-screen](../part-1-chat/canvas/set-expanded.md) · Two presses in a row end where they started, and another tab keeps its own (today).
- **time**: n/a, the layout changes at once, and nothing about it is timed.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

- screen.canvas.full-screen shows: Full screen, and Exit full screen once it is. What really happens: true of both kinds while the canvas was not opened from a list. What neither label says is that full screen takes the conversation off the screen rather than scrolling it away, so there is nothing to read and nothing to scroll back to while it is on (rule [canvas.set-expanded.r.full-screen-takes-the-conversation-off-the-screen](../part-1-chat/canvas/set-expanded.md)).
- screen.canvas.full-screen shows: nothing: the control is not drawn on a playbook opened from a list. What really happens: true, and it is the only sign that such a canvas cannot be put beside anything. Edit with Chat is offered in its place, and that opens a different page rather than changing the layout (rule [canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen](../part-1-chat/canvas/set-expanded.md)).

## 9. Rules on other pages that decide part of this

- [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 10. Open questions on the way

- [q.canvas-a-list-canvas-can-never-leave-full-screen](../part-1-chat/canvas/set-expanded.md) (two-way door, open): A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". So this is theirs to settle, and until they do, a playbook that took the window over stays full screen and Edit with Chat in the header is the only way to its conversation. If no answer: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted.
- [q.canvas-escape-is-playbook-only](../part-1-chat/canvas/00-about.md) (two-way door, answered): Escape leaves full screen and then closes the canvas, but only while a playbook is open: the handler sits inside the playbook half of the panel, so a request canvas does not answer the key at all. Should Escape be a property of the canvas, whatever is in it? If no answer: Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame.
- [q.canvas-playbook-panel-and-the-chat-read-two-stores](../part-1-chat/canvas/00-about.md) (two-way door, answered): On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? If no answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
