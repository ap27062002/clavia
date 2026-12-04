---
id: book.answer-canvas-set-width
kind: generated
title: What happens when someone does this: Resize the canvas
status: generated
---

# What happens when: Resize the canvas

Action `canvas.set-width`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/set-width.md](../part-1-chat/canvas/set-width.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Resize artifact panel (the aria-label); it shows no words" on The canvas (the split line between the conversation and the canvas); "no words: the divider between the chat and the table" on The review table (ours: between the chat and the table; ← and → move it when it has focus).
- **Where the code starts it:** `screen.canvas.resize`, `screen.review-table.divider`.
- **Its own rules:** 7 (3 decided, 1 removed, 3 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Drags the line between the conversation and the canvas, so one is read wider and the other
narrower. The line follows the pointer while the drag lasts; the width is kept once it ends, and
then applies to every canvas afterwards until it is dragged again or the page is reloaded.

**Beside a review table the line is the table's divider** (screen.review-table.divider, part-10), whose
width stays with the person
(canvas.set-width.r.a-review-tables-width-is-kept-for-the-person). Nothing of it is built.

(from [part-1-chat/canvas/set-width.md](../part-1-chat/canvas/set-width.md))

## 2. Rules it follows

#### canvas.set-width.r.the-width-is-kept-when-the-drag-ends · The line follows the pointer, and the width is kept when the drag ends
**When** somebody drags the line between the conversation and the canvas, **the system shall** move it with the pointer as they drag, and **shall** keep the width it ended at once they let go — so nothing is kept from a drag in progress, and letting go anywhere on the screen ends it.
- Status: today.
- Example canvas.set-width.x.the-width-is-kept-when-the-drag-ends: Given Priya has playbook PB-1 beside conversation C1, on a 1600-pixel window, at the layout's own 70%. When Priya drags the line left and lets go with the pointer over the conversation. Then the line follows her pointer the whole way, with both sides redrawing as it moves; the width it ended at is kept, and PB-1 stays at it; read back: a canvas she opens in another conversation afterwards opens at that same width.

#### canvas.set-width.r.neither-side-may-be-squeezed-away · The split stays between 30/70 and 50/50: the canvas 50 to 70 per cent, the conversation 50 to 30
**When** the line is dragged past either limit, **the system shall** hold it at the limit rather than following the pointer, keeping the canvas between 50 and 70 per cent of the space it shares with the conversation beside the rail, so the conversation keeps between 50 and 30 per cent and a drag cannot hide either side; **and while** the window is resized after a drag, **the system shall** hold the dragged width inside the same two limits.
- Status: decided.
- Example canvas.set-width.x.neither-side-may-be-squeezed-away: Given Priya has a canvas open beside a conversation on a 1600-pixel window. When Priya drags the line as far right as the pointer will go, and then as far left. Then dragging right stops with the canvas and the conversation 50 per cent each of the space beside the rail; dragging left stops with the canvas at 70 per cent and the conversation at 30; neither side is ever hidden by a drag, however far the pointer goes past the line; read back: when she then makes the window narrower, still wider than 1000 pixels, the split stays between 30/70 and 50/50.

#### canvas.set-width.r.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen · The line cannot be dragged with nothing open, or while the canvas is full screen
**While** nothing is open in the canvas, or the canvas is full screen, **the system shall** leave the line on the screen but take no pointer on it, so there is nothing to drag and no width is written.
- Status: today.
- Example canvas.set-width.x.the-line-takes-no-pointer-with-nothing-open-or-while-full-screen: Given Priya has a conversation open with no canvas beside it. When Priya presses where the line would be, and then opens a canvas, puts it full screen and tries again. Then neither press starts a drag and no width is written; the width kept from an earlier drag is untouched; read back: putting the canvas back beside the conversation shows it at the width of that earlier drag.

#### canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it · The line can be tabbed to and cannot be moved from the keyboard
**If** the line is reached by the keyboard, **then the system shall** take the focus, announce itself as a separator that resizes the canvas, and answer no key at all — so a person who does not use a pointer is told there is a resize and given no way to do it. (This is the superseded behaviour; see below.)
- Status: removed; answered: q.canvas-the-resize-line-answers-no-key.
- Example canvas.set-width.x.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it: Given Priya has a canvas open beside a conversation and is working without a pointer. When Priya tabs to the line and presses the left and right arrows, Home, End, Page Up and Page Down. Then the line takes the focus and is announced as a separator for resizing the canvas; not one of the keys moves it, and no width is written; the canvas stays at whatever width the last pointer drag left it at, which may be a width Priya never chose.

#### canvas.set-width.r.the-keyboard-moves-the-line · The arrow keys move the line, and Home and End take it to each limit
**When** the line between the conversation and the canvas has the focus and an arrow key is pressed, **the system shall** move the line by one step in that direction, and **when** Home or End is pressed, **the system shall** take it to that end's limit — so the resize the separator announces can be done from the keyboard alone, within the same two limits a drag is held to.
- Status: decided.
- Example canvas.set-width.x.the-keyboard-moves-the-line: Given Priya has a canvas open beside a conversation and is working without a pointer. When Priya tabs to the line, presses the left arrow twice, and then presses End. Then each arrow press moves the line one step to the left, so the canvas is read wider by two steps; End takes the line to that end's limit in one press, and the limit is the same one a drag stops at; no key takes either side below its limit, so neither the conversation nor the canvas can be hidden from the keyboard.

#### canvas.set-width.r.each-tab-keeps-its-own-width · A drag in one tab leaves every other tab's width alone
**When** the line is dragged in one tab of the app, **the system shall** keep the width that drag ends at in that tab only, so a second tab of the app keeps the width it had, and within one tab the last drag to end is the width kept.
- Status: today.
- Example canvas.set-width.x.each-tab-keeps-its-own-width: Given Priya has the app open in two tabs, each with a canvas beside a conversation at the layout's own 70%. When Priya drags the line narrower in the first tab and lets go. Then the first tab keeps the narrower width; the second tab is not told and its canvas does not move; read back: switching to the second tab shows its canvas still at 70%.

#### canvas.set-width.r.a-review-tables-width-is-kept-for-the-person · Beside a review table, the width the person leaves is theirs the next time
**While** a review table is open beside its chat, **when** the person ends a drag of the divider or moves it with ← or →, **the system shall** keep that width as the person's own and open the next review table beside its chat at it, until they move the divider again.
- Status: decided; open: q.canvas-set-width-where-a-review-tables-width-is-kept.
- Example canvas.set-width.x.grace-keeps-her-width: Given Grace has NDA review open beside its chat at the layout's own width. When Grace tabs to the divider, presses ← three times, and then reloads the page. Then the table gets wider and the chat narrower with each press; read back: after the reload she opens Supplier renewals from its card, and it opens beside its chat at the width she left.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: n/a, the width belongs to the frame, not to the record in it. The frame's second writer — a turn in the conversation putting the version back to the latest, canvas.set-version.r.the-chat-puts-it-back-to-the-latest — redraws the content at the same width, and nothing that changes the playbook or the draft under the open frame touches the width at all.
- **copy**: n/a, a canvas is never copied. The width is carried to the next canvas anyway, which is canvas.r.the-width-and-the-hidden-clause-list-outlive-it and is not a copy of anything.
- **input-while-busy**: n/a, the drag writes one browser store and calls nothing, so it has no call of its own to be busy during. A playbook-editor save in flight in the panel neither blocks the drag nor is touched by it, because the width lives outside the record being saved.
- **outside**: [canvas.set-width.x.the-width-is-kept-when-the-drag-ends](../part-1-chat/canvas/set-width.md). Given Priya has playbook PB-1 beside conversation C1, on a 1600-pixel window, at the layout's own 70%. When Priya drags the line left and lets go with the pointer over the conversation. Then the line follows her pointer the whole way, with both sides redrawing as it moves; the width it ended at is kept, and PB-1 stays at it; read back: a canvas she opens in another conversation afterwards opens at that same width.
- **same-time**: [canvas.set-width.r.each-tab-keeps-its-own-width](../part-1-chat/canvas/set-width.md) · A drag in one tab leaves every other tab's width alone (today).
- **time**: n/a, the width is kept the moment the drag ends, and nothing about it is timed.
- **who-may**: [canvas.set-width.r.the-keyboard-moves-the-line](../part-1-chat/canvas/set-width.md) · The arrow keys move the line, and Home and End take it to each limit (decided).

## 8. Where the screen says something else

- screen.canvas.resize shows: Resize artifact panel, announced as a separator the person can focus. What really happens: the name is true of what the line is for and false of what the person focusing it can do: the line answers a pointer only, so a person who reached it by the keyboard is told there is a resize and has no key that performs it. Under canvas.set-width.r.the-keyboard-moves-the-line the words stay exactly as they are and the keys catch up with them, so this row's mismatch closes by the behaviour changing and not by any wording (rule [canvas.set-width.r.the-keyboard-moves-the-line](../part-1-chat/canvas/set-width.md)).

## 9. Rules on other pages that decide part of this

- [canvas.set-version.r.the-chat-puts-it-back-to-the-latest](../part-1-chat/canvas/set-version.md) · A turn in a playbook's conversation puts the canvas back to the latest, where its change is (today; answered: q.canvas-playbook-panel-and-the-chat-read-two-stores).
- [canvas.r.the-width-and-the-hidden-clause-list-outlive-it](../part-1-chat/canvas/00-about.md) · Closing a canvas puts back what is open and nothing else (today).

## 10. Open questions on the way

- [q.canvas-playbook-panel-and-the-chat-read-two-stores](../part-1-chat/canvas/00-about.md) (two-way door, answered): On a playbook conversation the canvas is wired to the real records — every clause edit is saved to the stored clause table, and publish, archive and restore call real runs — while the turn in the conversation beside it changes the prototype's seeded playbook store and then puts the canvas back to the latest version. The two halves of one screen read two different databases, and the half that says it made a version is the half that cannot have. This is filed for the developers; what the book needs is which side the product is. Which store is the playbook conversation meant to change? If no answer: the live records: the turn calls the same playbook runs the panel does, so a change asked for in the conversation is a change the panel can show.
- [q.canvas-set-width-where-a-review-tables-width-is-kept](../part-1-chat/canvas/set-width.md) (two-way door, open): The Review tables request says the divider's width is kept for the person. Today a width lives in the tab and is lost on a reload. Where is a review table's width kept? If no answer: with the person, so it survives a reload and follows them to another computer.
- [q.canvas-the-resize-line-answers-no-key](../part-1-chat/canvas/set-width.md) (two-way door, answered): The line between the conversation and the canvas is given a focus stop and is announced as a separator for resizing the canvas, and the only handler on it answers a pointer going down. So a person working without a pointer is told the canvas can be resized and has no way to resize it. What should the keyboard do with it? If no answer: the arrow keys move the line by a step and Home and End take it to each limit, which is what the separator role it already claims promises.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
