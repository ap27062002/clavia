---
id: chg.2026-11-29.chat-thread-attach-context
kind: change
title: The Add menu, the bar and its menus are built to the attach-context page as the book already has it
slice: slice.chat-thread-attach-context
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# The Add menu, the bar and its menus are built to the attach-context page as the book already has it

## 1. Why
scan-gaps confirmed three gap rows for this slice (ticket LB-1437, parent LB-1434): the action
chat-thread.attach-context is not built, and two of its decided rules differ from the code. The book
already holds every row below, put there by chg.2026-11-29.split-compose-an-ask and decided by the PM.
No row is added and no row's words change: each one keeps the book's text, and the code must follow it.
today.md says how the code on main differs from each.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.01 |
| chat-thread.attach-context | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.01, d.02 |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, d.11, d.12, d.13, d.14, d.15; decided: dec.2026-11-29.tag-moves-to-the-docked-line-with-add: Tag moves to the line underneath with Add, Improve Prompt and the library, so none of the six controls goes; decided: dec.2026-11-29.the-decided-bar-reaches-every-box: the decided bar and the Add menu's origins reach New Chat, a conversation and Build with AI, the boxes a lawyer or legal admin writes in; Dictate is drawn in no box until dictation is decided; whether a requester's box (Submit with AI, a request's Ask Clavia) draws Add, Tag and Improve Prompt waits on q.chat-composer-who-may-use-the-bar-controls, and the Projects ask box waits on q.chat-thread-attach-context-projects-box |
| chat-thread.attach-context.r.every-attachment-is-the-same-chip | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.04, d.04, d.05; decided: dec.2026-11-29.backspace-takes-off-the-chip-added-last: the one added last, whatever its kind, so Backspace undoes the newest addition |
| chat-thread.attach-context.r.a-group-heading-takes-the-whole-group | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.03 |
| chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, d.07, d.08, d.09, d.10, t.12, t.13; decided: dec.2026-11-29.a-docked-menu-sits-just-above-its-line: pin it so its foot sits just above the line it opened from, over the box, and scroll inside itself when it is taller than the room |
| chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, t.14, t.17, t.18 |
| chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.03, t.05, t.06 |
| chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.03 |
| chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, t.08, t.11, t.13 |
| chat-thread.attach-context.k.outside | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.16; the real SharePoint read is decided in decide-cases, o.03 |
| chat-thread.attach-context.k.outside-value | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.17; upload-on-pick is decided in decide-cases, o.02 |
| chat-thread.attach-context.k.deleted-link | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.04 |
| chat-thread.attach-context.k.read-cap | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.07; the figures are decided in decide-cases, o.04 |
| chat-thread.attach-context.k.wrong-file | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.06 |
| chat-thread.attach-context.k.same-time | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.21 |
| chat-thread.attach-context.k.copy | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.21 |
| chat-thread.attach-context.k.who-may | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.22 |
| chat-thread.attach-context.k.time | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.23 |
| chat-thread.attach-context.k.empty-input | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.03 |
| chat-thread.attach-context~chat-turn.s.running | changed | part-1-chat/chat-thread/attach-context.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.24 |
| screen.composer.add | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, d.18 |
| feat.chat-composer.step.attach | changed | part-1-chat/feature-chat-composer.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.01, t.02 |
| feat.chat-composer.step.pick-from-repository | changed | part-1-chat/feature-chat-composer.md | target text kept; the code must follow it; why: missing-action:chat-thread.attach-context, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.chat-thread-attach-context
why: target text kept; the code must follow it (gap rows missing-action:chat-thread.attach-context, rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves)
decisions: [dec.2026-11-29.a-docked-menu-sits-just-above-its-line, dec.2026-11-29.backspace-takes-off-the-chip-added-last, dec.2026-11-29.tag-moves-to-the-docked-line-with-add, dec.2026-11-29.the-decided-bar-reaches-every-box]
added: []
changed: [chat-thread, chat-thread.attach-context, chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.attach-context.r.every-attachment-is-the-same-chip, chat-thread.attach-context.r.a-group-heading-takes-the-whole-group, chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard, chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts, chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike, chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click, chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it, chat-thread.attach-context.k.outside, chat-thread.attach-context.k.outside-value, chat-thread.attach-context.k.deleted-link, chat-thread.attach-context.k.read-cap, chat-thread.attach-context.k.wrong-file, chat-thread.attach-context.k.same-time, chat-thread.attach-context.k.copy, chat-thread.attach-context.k.who-may, chat-thread.attach-context.k.time, chat-thread.attach-context.k.empty-input, chat-thread.attach-context~chat-turn.s.running, screen.composer.add, feat.chat-composer.step.attach, feat.chat-composer.step.pick-from-repository]
removed: []
```

chat-thread (part-1-chat/chat-thread/00-about.md) and the action chat-thread.attach-context itself keep
their pages as they stand; the rows below are the action's own, copied unchanged.

### part-1-chat/chat-thread/attach-context.md, 2. Rules

#### chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn in New Chat, a conversation or Build with AI, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. **Until** dictation is decided (feat.chat-composer.scope.dictation), **the system shall** draw Dictate in no box, and the gap runs to Send. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Tag, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text and Send, with the mic beside Send once dictation is drawn.

#### chat-thread.attach-context.r.every-attachment-is-the-same-chip · A file or source becomes the same chip whatever it came from, and Backspace at the start takes the last one off
**When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the box as the same chip, with nothing on it naming which origin it came from, **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the start of the box, **the system shall** remove the chip added last, whatever its kind: a pill (a skill, a tag or a source) or an attached file.

#### chat-thread.attach-context.r.a-group-heading-takes-the-whole-group · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.

#### chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward; **where** it opens from the docked line at the foot of a conversation, the place that fits **shall** be with its foot just above that line, over the box, so the control that opened it stays in sight; the @ menu opened by typing @ in a docked box opens at the cursor, as in any box, pinned to fit and scrolling inside itself where the room is short. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory, and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.

### part-1-chat/chat-thread/improve-an-ask.md, 2. Rules

Carried word for word from slice.chat-thread-improve-an-ask, whose decision dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it changed it. This slice changes nothing in it; proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used proves it beside this slice's running-reply row, so it is judged against the same sentence.

#### chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, that is the box still holds both the context sentence and the output sentence that a rewrite of its kind writes, whoever wrote or edited the words around them, so a rewrite that was edited, pasted back or kept after a send, **then the system shall** shake the icon, say the prompt is already as clear as Clavia can make it, and never wrap it twice. **When** the box holds a hand-written ask that has neither sentence, however long it is, and whatever lines, lists or labels it has, **the system shall** rewrite it as usual; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.

### part-1-chat/chat-thread/attach-context.md, 3. Examples

```example
id: chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts
rules: [chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves]
case: none
states: []
given:
  - Grace is on the home screen with an empty box
when: she types a long question that wraps to three lines, then sends it and looks at the box again
then:
  - while she types, Add, Tag and Improve Prompt stay where they were and Send stays at the far right
  - hovering Improve Prompt tints it, and the tint stays while its menu is open
  - after the send, the box keeps the text area, the mic and Send, and Add, Improve Prompt and Prompts have moved to a line underneath
proof: none
```

```example
id: chat-thread.attach-context.x.a-drive-file-and-a-repository-paper-look-alike
rules: [chat-thread.attach-context.r.every-attachment-is-the-same-chip]
case: none
states: []
given:
  - Grace has the box open and nothing attached
when: she adds the Acme MSA from the Repository, then three files from Google Drive, then presses Backspace with the cursor at the start
then:
  - the MSA and the three Drive files are four chips of one shape, and none of them says where it came from
  - a toast names the count when the three arrive together
  - the Backspace takes off the last chip and leaves the other three
proof: none
```

```example
id: chat-thread.attach-context.x.a-counterpartys-whole-file-in-one-click
rules: [chat-thread.attach-context.r.a-group-heading-takes-the-whole-group]
case: none
states: []
given:
  - the Repository picker is open on the Counterparty tab, and Acme has nine documents
when: Grace clicks the Acme heading, then unticks one row, then searches for a word that matches nothing
then:
  - the first click selects all nine and the confirm names nine
  - after the untick the Acme heading shows a dash rather than a tick, and the confirm names eight
  - the search that matches nothing says so in words of its own, not the words an empty repository would get
proof: none
```

```example
id: chat-thread.attach-context.x.a-short-window-pins-the-menu-and-scrolls-it
rules: [chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard]
case: none
states: []
given:
  - Grace has a short browser window, and her system asks for reduced motion
when: she opens the Add menu near the bottom of the screen, then opens the Repository picker and walks it with the arrow keys
then:
  - the menu opened downward, pinned to a place that fits, and scrolled inside itself rather than flipping upward
  - the arrows moved the focus, the focused row stayed scrolled into view, Enter selected and Escape stepped back before anything closed
  - no key hints were drawn on screen, and counts sat right-aligned beside what they counted with no coloured badges
  - nothing animated: the rewrite she ran afterwards landed with its result plainly in the box rather than cross-fading
proof: none
```

### part-1-chat/chat-thread/attach-context.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.attach-context~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Attaching a chip happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person brings the next ask's papers in | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

### part-1-chat/chat-thread/attach-context.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.attach-context.k.outside | outside | n/a: no cloud picker really reads an account; each is styled as its service and shows a written-out list, and feat.chat-composer.scope.cloud-pickers-in-detail puts the real reads out of scope |
| chat-thread.attach-context.k.outside-value | outside-value | n/a: nothing leaves the box; an attachment is a chip in the person's own message until they send it |
| chat-thread.attach-context.k.deleted-link | deleted-link | n/a: a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's |
| chat-thread.attach-context.k.read-cap | read-cap | n/a: every list a picker shows is written out and short; a real cap arrives with q.chat-composer-load-in-numbers |
| chat-thread.attach-context.k.wrong-file | wrong-file | n/a: the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet |
| chat-thread.attach-context.k.same-time | same-time | n/a: nothing is stored, so two people cannot write over each other; the chips sit in one person's own box |
| chat-thread.attach-context.k.copy | copy | n/a: attaching makes no record, so there is nothing to copy |
| chat-thread.attach-context.k.who-may | who-may | n/a: anybody who may write in the box may attach, as who_may names; the chips are part of their own unsent message |
| chat-thread.attach-context.k.time | time | n/a: nothing here is timed; the toast and the menus are drawing, not deadlines |
| chat-thread.attach-context.k.empty-input | empty-input | chat-thread.attach-context.r.a-group-heading-takes-the-whole-group |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.add | Add (the tooltip; the control is a + with no label) | first in the box's control row | chat-thread.attach-context | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send." |

### part-1-chat/feature-chat-composer.md, 3. How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.chat-composer.step.attach | press Add and pick an origin | n/a: no screen id yet; the prototype's composer bar is not in the screens inventory | chat-thread.attach-context |
| feat.chat-composer.step.pick-from-repository | search, tick a group or a row, and confirm | n/a: no screen id yet; the Repository picker is not in the screens inventory | chat-thread.attach-context |
