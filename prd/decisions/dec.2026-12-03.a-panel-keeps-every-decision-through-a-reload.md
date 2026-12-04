---
id: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
kind: decision
title: A panel beside the chat keeps every decision the person made, through a reload
status: agreed
---

# A panel beside the chat keeps every decision the person made, through a reload

## 1. Question
In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page. What does a reload keep?

## 2. Choice

```decision
id: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
question: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page. What does a reload keep?
options: [every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it | nothing is saved, and a reload starts the panel again, as the shared Chat prototype does]
chosen: every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it" (answering q.canvas-what-a-reload-keeps).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.canvas-what-a-reload-keeps]
changes: [kind.panel-surface.document-editor, kind.panel-surface.table, kind.panel-surface.deck, kind.panel-surface.email, kind.panel-surface.calendar, kind.panel-surface.actionables-inbox, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, canvas.settle-a-change.k.changed-while-open, canvas.settle-every-change.k.changed-while-open, chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat, chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox]
may_change_if: the cost of stored state per surface is found to delay the six panels past what the phase can carry
```

## 3. Why
This is the decision the other five panel surfaces rest on, which is why it was asked first: all six
were unbuildable while nobody knew what they save.

**The prototype's way was the cheaper one and was not chosen.** The prototype keeps nothing, and that is
not a design: it is what a page with no backend does. Apoorva Ankit was shown the cost of the other
reading on the card — each of the six surfaces needs stored state of its own before it can be built —
and chose it anyway.

**What it buys is the thing the prototype cannot show.** A lawyer who has settled nine changes out of
twelve and then reloads keeps the nine. Under the prototype's way those nine are gone with no warning,
and the work is done twice. A panel that forgets is worse than no panel, because the lawyer has already
trusted it.

**What it costs the devs, plainly.** Every decision a person makes in a panel is now stored data, so each
surface owes a shape: accept and reject state per change, which proposals were applied, a table's columns
and filter, the done ticks on the inbox. None of that exists today. The six tickets that wait on this
question are not unblocked into easy work; they are unblocked into real backend work, and the slices
should say so.

**What it does not settle.** Who may open the stored record, how long it lives and whether deleting the
conversation erases it is dec.2026-12-03.an-output-lives-and-dies-with-its-conversation, answered the
same day. This decision says the work is kept; that one says where and for how long.

**Two of the six panels left the phase.** On 2026-12-04 Apoorva Ankit took the renewal calendar and the
actionables inbox out of this phase (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase).
This decision stands for the four that remain, and the calendar's filter and the inbox's done ticks are state
for a later phase rather than work owed now.
