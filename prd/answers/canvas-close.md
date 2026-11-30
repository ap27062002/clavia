---
id: book.answer-canvas-close
kind: generated
title: What happens when someone does this: Close the canvas
status: generated
---

# What happens when: Close the canvas

Action `canvas.close`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/close.md](../part-1-chat/canvas/close.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Back to Playbooks (the aria-label and the title)" on The canvas (top left of a playbook canvas, and only one opened from a list); "Close (the aria-label and the title)" on The canvas (the canvas header, on both kinds); "Escape" on The canvas (`event: auto`, keyboard. It answers only while a **playbook** canvas is drawn, and not while the caret is in a box or a menu is open. **A control the PM has decided to take away** (2026-10-29): Escape is to close nothing and to leave no full screen, and screen.canvas.close becomes the only way out, so that one key never does two different things (pm:answers.md "Escape closes nothing: the Close control is the only way out"). The action cell is what it reaches today; the settled answer is that it stops reaching anything); "no words: nobody presses it" on The canvas (`event: auto`. It runs when the page the canvas was opened for is left); "Close (the aria-label and the title)" on This chat is the owner's (beside Clone on the page that says This chat is the owner's, drawn only while a playbook is docked beside this chat); "Home, or Back when the list opened it" on Playbook link page (top left of the link page); "Close (the aria-label and the title)" on A request's document beside a chat (the panel's header; it opens again only when Clavia proposes or adds again or the chat is reopened).
- **Where the code starts it:** `screen.canvas.close`, `screen.canvas.back`, `screen.canvas.route-change`, `screen.canvas.escape`, `screen.playbook-chat-gate.close-canvas`.
- **Its own rules:** 5 (1 decided, 1 removed, 3 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** canvas.l.playbook → clear; canvas.l.request-draft → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Takes whatever is in the canvas out of it and puts full screen back off, so the conversation has the
whole of the main area again. It is done by the Close control on either kind, by the back arrow on a
playbook that was opened from a list, by Escape while a playbook is open, by the Close a playbook's
chat gate carries while a playbook is docked beside it (screen.playbook-chat-gate.close-canvas, on a
window 1000 pixels wide or less, where the gate keeps the main area and the side view steps aside —
canvas.r.on-a-narrow-window-it-covers-the-conversation), and — with nobody clicking anything at all —
by a move to any other page.

Nothing is asked and nothing is recorded. The one thing closing does **not** lose is a clause edit
that had not yet been saved: the live playbook editor flushes what is pending when it comes off the
screen (`fe:clavia/playbooks/usePlaybookEditor.ts "The unmount effect flushes."`,
`fe:clavia/playbooks/usePlaybookEditor.ts "if (dirtyRef.current) void flushRef.current()"`).
That is part-2-playbooks' behaviour, named here because it is what makes closing safe.

(from [part-1-chat/canvas/close.md](../part-1-chat/canvas/close.md))

## 2. Rules it follows

#### canvas.close.r.any-route-change-closes-it · Moving to any other page closes the canvas, with nobody closing it
**When** the page the router is on stops matching the page the canvas was opened for, **the system shall** close the canvas, so the canvas never follows a person off the page it belongs to; and this holds for every move, including one the canvas's own contents started.
- Status: today.
- Example canvas.close.x.any-route-change-closes-it: Given Priya is in conversation C1 with playbook PB-1 in the canvas beside it, opened from a card in C1; a later bot turn in C1 cards a contract. When Priya clicks the contract card. Then the app goes to the address on the card; the canvas closes, because the page is no longer the one it was opened for; C1 is off the screen too, so Priya has lost the conversation and the playbook beside it to read one contract; read back: pressing Back shows C1 again with no canvas beside it, until Priya presses PB-1's card again.

#### canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list · Closing a playbook opened from a list goes back to the Playbooks list
**When** a playbook that was opened full screen from a list or from its link is closed, by the Close control or by the back arrow, **the system shall** close the canvas and then navigate to the Playbooks list, so the way out of a canvas that took the window over is back to where it was opened from rather than to whatever is behind it.
- Status: decided.
- Example canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list: Given Priya opened playbook PB-1 from the Playbooks list, so it is full screen at `/playbooks/PB-1`. When Priya presses the back arrow in the header. Then the canvas closes; the app goes to the Playbooks list, not to whatever page Priya was on before the list; read back: the address is `/playbooks`, and reloading it shows the list with no playbook over it.

#### canvas.close.r.escape-closes-only-a-playbook · Escape closes a playbook canvas and does nothing to a request one
**While** a playbook is in the canvas, **when** Escape is pressed outside a text box, with no menu or question open and the Publish dialog not open, **the system shall** leave full screen if the canvas is full screen and was not opened from a list, and otherwise close the canvas; **while** a request is in the canvas, **the system shall** do nothing at all with the key, because the handler that answers it is part of the playbook half of the panel and is not on the screen. (This is the superseded behaviour; see below.)
- Status: removed; answered: q.canvas-escape-is-playbook-only.
- Example canvas.close.x.escape-closes-only-a-playbook: Given Priya has playbook PB-1 beside conversation C1, full screen, not opened from a list; Ana has request draft D1 beside conversation `rq-ses-D1`, beside the conversation. When each of them presses Escape, with no menu open and no box focused. Then Priya's canvas leaves full screen, and a second Escape closes it; Ana's canvas does not change at all, and nothing tells her why; had Priya been typing in a clause, the first Escape would have gone to the box and the canvas would not have moved; read back: after Priya's second Escape, C1 has the whole main area and no canvas, and Ana's D1 is still beside her conversation.

#### canvas.close.r.closing-records-nothing-and-asks-nothing · Closing writes no record and leaves no trace
**When** the canvas closes, however it was closed, **the system shall** clear what is open and put full screen off, and **shall not** ask, warn, log or record anything — so nothing afterwards can say that a canvas was open, what was in it, or who closed it.
- Status: today; answered: q.chat-is-not-stored.
- Example canvas.close.x.closing-records-nothing-and-asks-nothing: Given playbook PB-1 is in the canvas, full screen, with a clause typed into a moment ago. When Priya presses Close. Then the canvas is empty and full screen is off; no question was asked and no message shown; the clause text she typed is saved anyway, by the playbook editor's own flush as it comes off the screen; nothing anywhere records that PB-1 was ever in the canvas.

#### canvas.close.r.a-second-close-changes-nothing · A second close, or a close in another tab, changes nothing here
**When** a close comes while nothing is open in the canvas, **the system shall** write the same two empty values again and change nothing on the screen, and the close a page move makes **shall** run only when something is open; **and** a close in another tab of the app **shall** leave this tab's canvas as it is, because each tab keeps its own canvas in its own memory.
- Status: today.
- Example canvas.close.x.a-second-close-changes-nothing: Given Priya has playbook PB-1 open from the Playbooks list, full screen, in one tab; she has the same app open in a second tab, with PB-1 beside its conversation there. When Priya presses Close in the first tab. Then the first tab's canvas closes and the app goes to the Playbooks list; the move finds nothing open and closes nothing more; the second tab is not told and does not change; read back: switching to the second tab shows PB-1 still beside its conversation, at the version and width it had.

## 3. What happens to linked things

### Links this action changes

- **canvas.l.playbook** (canvas → obj-lb-playbook): **clear**. The handle is dropped: the canvas no longer points at the playbook. Nothing happens to the playbook itself, which is a record on the server and is not read, written or marked by the close.
  - Rule [canvas.close.r.closing-records-nothing-and-asks-nothing](../part-1-chat/canvas/close.md) · Closing writes no record and leaves no trace (its words are above).
- **canvas.l.request-draft** (canvas → n/a: a request draft, which is a row of `useDraftStore` in the browser's memory and not a stored record at all; the request it becomes is part-4-requests'): **clear**. The handle is dropped. The draft itself stays in the conversation's own store and goes on being filled in by the turns, so closing the canvas hides the request taking shape without stopping it.
  - Rule [canvas.close.r.closing-records-nothing-and-asks-nothing](../part-1-chat/canvas/close.md) · Closing writes no record and leaves no trace (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- canvas.l.playbook: Playbook (kind.canvas.playbook).
- canvas.l.request-draft: Request (kind.canvas.request).

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, the close reads nothing of the frame before it clears it, so it does the same thing whatever another writer did to the frame first. The frame does have a second writer while it is open — a turn in the conversation beside it puts the version back to the latest, which is canvas.set-version.r.the-chat-puts-it-back-to-the-latest — and a close after that closes the same canvas. Unsaved edits are not the exception they look like: the playbook editor behind the panel does write real records, and its unmount effect flushes a pending save when the close takes the panel away, so the last keystrokes are written rather than dropped (`fe:clavia/playbooks/usePlaybookEditor.ts "if (dirtyRef.current) void flushRef.current()"`).
- **copy**: n/a, a canvas is never copied, so no copy of one can be closed.
- **input-while-busy**: n/a, the close writes one browser store and calls nothing, so it has no call of its own to be busy during. The call that can be in flight is the playbook editor's, in the panel being closed: nothing blocks the close while one runs and nothing needs to, for the reason in the row above.
- **outside**: [canvas.close.x.a-canvas-opened-from-a-list-closes-back-to-the-list](../part-1-chat/canvas/close.md). Given Priya opened playbook PB-1 from the Playbooks list, so it is full screen at `/playbooks/PB-1`. When Priya presses the back arrow in the header. Then the canvas closes; the app goes to the Playbooks list, not to whatever page Priya was on before the list; read back: the address is `/playbooks`, and reloading it shows the list with no playbook over it.
- **same-time**: [canvas.close.r.a-second-close-changes-nothing](../part-1-chat/canvas/close.md) · A second close, or a close in another tab, changes nothing here (today).
- **time**: n/a, the canvas closes at once, and nothing about it is timed.
- **who-may**: [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).

## 8. Where the screen says something else

- screen.canvas.close shows: Close. What really happens: on a playbook opened from a list or from its link it closes the canvas **and** goes to the Playbooks list, which the label does not say; on every other canvas it closes and goes nowhere. One label, two outcomes (rule [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list](../part-1-chat/canvas/close.md)).
- screen.canvas.route-change shows: nothing: no label, no message and no warning — the canvas is simply not there any more. What really happens: the canvas closes on every move to another page, including the one a card in the conversation starts. Nothing says it is about to happen and nothing says it has (rule [canvas.close.r.any-route-change-closes-it](../part-1-chat/canvas/close.md)).
- screen.canvas.escape shows: nothing: the key has no label anywhere on screen. What really happens: Escape leaves full screen and then closes, on a playbook canvas only. A request canvas does not answer the key, and nothing says which of the two the person has. Under canvas.r.escape-answers-nothing the key is to do nothing on either, so there will be nothing to say and this row's mismatch goes by the behaviour going rather than by any words changing (rule [canvas.r.escape-answers-nothing](../part-1-chat/canvas/00-about.md)).

## 9. Rules on other pages that decide part of this

- [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- [canvas.r.who-may](../part-1-chat/canvas/00-about.md) · The frame opens for anyone, and the playbook viewer checks who is looking (today).
- [canvas.r.escape-answers-nothing](../part-1-chat/canvas/00-about.md) · Escape does nothing to the canvas, and Close is the only way out (decided).

## 10. Open questions on the way

- [q.chat-is-not-stored](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The master chat keeps nothing: reload the page and every conversation held in it is gone. Where should a conversation live, and in what shape? Two things turn on the answer and are worth holding apart while reading the options — whether a conversation survives a reload at all, and whether anybody other than the person who held it can ever reach one. Only the last three options buy the second. If no answer: wait.
- [q.canvas-escape-is-playbook-only](../part-1-chat/canvas/00-about.md) (two-way door, answered): Escape leaves full screen and then closes the canvas, but only while a playbook is open: the handler sits inside the playbook half of the panel, so a request canvas does not answer the key at all. Should Escape be a property of the canvas, whatever is in it? If no answer: Escape is the canvas's, so it leaves full screen and then closes whichever kind is open, and the handler moves to the frame.
- [q.canvas-playbook-panel-and-the-chat-read-two-stores](../part-1-chat/canvas/00-about.md) (two-way door, answered): On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? If no answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
