---
id: book.answer-canvas-lay-out-the-chat-and-the-panel
kind: generated
title: What happens when someone does this: Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes
status: generated
---

# What happens when: Lay out the chat and the panel: the chat narrows, the panel expands to the full width or closes

Action `canvas.lay-out-the-chat-and-the-panel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/lay-out-the-chat-and-the-panel.md](../part-1-chat/canvas/lay-out-the-chat-and-the-panel.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Close" on The panel beside the chat, the target (ours: not built yet. the panel's header, on every kind); "Expand, or the way back once the panel is full width" on The panel beside the chat, the target (ours: not built yet. the panel's header, on every kind).
- **Where the code starts it:** `screen.output-panel.expand`, `screen.output-panel.close`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

When an output opens, the chat sits on the left and the panel on the right. The panel opens at its widest, 70 per cent of the space the two share beside the rail, and the chat has 30. Dragging the line between them stops at 70/30 one way and at 50/50 the other. Expand gives the panel the whole width with the chat hidden, and Close gives the chat its width back. Below 960 pixels the panel is a full-screen sheet. The same split holds wherever a chat sits left and what it opened sits right: a template in Edit with Chat, Describe, Upload or Extract, a playbook beside its chat, and a request (dec.2026-12-03.the-chat-and-its-panel-split-30-70-to-50-50).

(from [part-1-chat/canvas/lay-out-the-chat-and-the-panel.md](../part-1-chat/canvas/lay-out-the-chat-and-the-panel.md))

## 2. Rules it follows

#### canvas.lay-out-the-chat-and-the-panel.r.the-chat-narrows-and-the-panel-takes-the-rest · When a panel opens the chat narrows to 30 per cent, a drag keeps the split between 30/70 and 50/50, and the panel can take the whole window or close
**When** a panel opens beside a conversation, **the system shall** give the panel 70 per cent of the space the two share beside the rail and the chat the other 30; **shall** let the person drag the line between them no further than that one way and no further than 50 per cent each the other way; and **shall** let the person expand the panel to the full width with the chat hidden, or close it and give the chat the space back.
- Status: decided; open: q.canvas-the-rail-and-full-width-as-outputs-open.
- Example canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor: Given a lawyer sends an NDA and the NDA playbook from the composer, in a window 1440 pixels wide. When the reply comes back and its redline card is pressed. Then the document editor opens on the right, one of the six and the one seven of the eleven jobs end in; the chat narrows to 30 per cent of the space beside the rail, and the editor takes the other 70; dragging the line towards the editor stops when each side has 50 per cent; dragging it back stops at 30 for the chat and 70 for the editor; pressing Expand hides the chat and gives the editor the whole window; pressing Close gives the chat its width back; read back: the conversation is unchanged either way, and the card still reopens the same editor.

#### canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen · On a narrow window the rail hides and the panel becomes a full-screen sheet
**While** the window is narrower than 960 pixels, **the system shall** hide the rail and show the panel as a full-screen sheet, with the conversation's cards below the page rather than beside it, so a panel is never squeezed into a column too narrow to work in.
- Status: decided; open: q.canvas-a-narrow-window-stacks-the-change-column.
- Example canvas.lay-out-the-chat-and-the-panel.x.a-narrow-window-takes-the-whole-screen: Given the same conversation, in a window 820 pixels wide. When the redline card is pressed. Then the rail hides and the editor fills the screen as a sheet; the conversation's cards sit below the page rather than beside it, so the thread is still reachable by scrolling; read back: widening the window past 960 puts the rail back and the editor beside the chat again, with nothing lost.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: n/a, it reads no stored thing; it lays out what is open.
- **empty-input**: n/a, Expand and Close take no input; they act on the panel that is open.
- **input-while-busy**: n/a, Expand and Close act at once, with no call to wait for.
- **outside**: n/a, it acts inside the app and sends nothing out.
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-narrow-window-stacks-the-change-column](../part-1-chat/canvas/00-about.md) (two-way door, open): canvas.lay-out-the-chat-and-the-panel.r.below-960-pixels-the-panel-takes-the-screen puts the cards below the page on a narrow window. In the shared Chat prototype the change column then takes 44 per cent of the height under the page, and Expand is hidden. Is that the layout? If no answer: as the shared Chat prototype does.
- [q.canvas-the-rail-and-full-width-as-outputs-open](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the rail folds while a panel is open and opens again when it closes. Expand reads "Expand editor", and "Show chat beside editor" once the panel is full width. Opening another output while the panel is full width keeps it full width. Is that what happens? If no answer: as the shared Chat prototype does.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
