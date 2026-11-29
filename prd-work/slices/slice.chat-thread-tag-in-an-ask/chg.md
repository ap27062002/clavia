---
id: chg.2026-11-29.tag-in-an-ask
kind: change
title: Typing @, or pressing Tag, tags a person in the thread or a resource at the cursor
slice: slice.chat-thread-tag-in-an-ask
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Typing @, or pressing Tag, tags a person in the thread or a resource at the cursor

## 1. Why
The gap row missing-action:chat-thread.tag-in-an-ask (LB-1436, parent LB-1434): the book carries the @ tag menu, decided, since chg.2026-11-29.split-compose-an-ask moved it whole into its own action page, and none of it is built. Every row this slice builds keeps the book's own words; the code must follow them. Two screen rows, screen.composer.token-menu and screen.composer.token-pick, still say @ opens an agent picker, which the decided tag rule (no Agents in the @ menu) and today's code (@ opens nothing) both contradict; their @ halves are reworded to point at the tag action, and their / halves are kept word for word.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread | changed | part-1-chat/chat-thread/00-about.md | target text kept (its actions table names chat-thread.tag-in-an-ask); the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.02 |
| chat-thread.tag-in-an-ask | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.01, t.02 |
| chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, d.02, d.03, d.04, d.05, d.06, d.07; decided: dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today: every kind the source picker names, in its tab order, the two most lately changed of each that match what was typed and that the person may see, a heading left out while its kind has nothing to show, a heading filled only from a real read of that kind and never from sample data, so only Playbooks fill until each other kind has a read |
| chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.02, t.03, t.06, t.07 |
| chat-thread.tag-in-an-ask.k.same-time | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.11 |
| chat-thread.tag-in-an-ask.k.copy | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.11 |
| chat-thread.tag-in-an-ask.k.outside | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.11 |
| chat-thread.tag-in-an-ask.k.who-may | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.12 |
| chat-thread.tag-in-an-ask.k.time | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.11 |
| chat-thread.tag-in-an-ask.k.empty-input | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, d.08 |
| chat-thread.tag-in-an-ask.k.deleted-link | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.11 |
| chat-thread.tag-in-an-ask~chat-turn.s.running | changed | part-1-chat/chat-thread/tag-in-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.13 |
| screen.composer.tag | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, d.01; decided: dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources: wherever the composer draws its bar, Tag is drawn in it, since the bar is the same everywhere; a box with a conversation lists its people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; which people the bar is drawn for is left to q.chat-composer-who-may-use-the-bar-controls |
| feat.chat-composer.step.tag | changed | part-1-chat/feature-chat-composer.md | target text kept; the code must follow it; why: missing-action:chat-thread.tag-in-an-ask, t.02 |
| screen.composer.token-menu | changed | screens/part-1-chat.md | the @ half now opens the tag menu at the cursor (chat-thread.tag-in-an-ask), not an agent picker, as the decided tag rule already says; the / half is kept word for word; why: d.09 |
| screen.composer.token-pick | changed | screens/part-1-chat.md | the @ half now names a person or a resource and replaces the @ text with a tag (chat-thread.tag-in-an-ask), no Assistant and no agent chip; the / half is kept word for word; what a tag becomes on send is decided in decide-cases (o.02); why: d.10 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.tag-in-an-ask
why: the @ tag menu is in the book, decided, and none of it is built; this slice builds the code to match, and brings the two token screen rows' @ halves into line with the decided tag rule
decisions: [dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy, dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources, dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today]
added: []
changed: [chat-thread, chat-thread.tag-in-an-ask, chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed, chat-thread.tag-in-an-ask.k.same-time, chat-thread.tag-in-an-ask.k.copy, chat-thread.tag-in-an-ask.k.outside, chat-thread.tag-in-an-ask.k.who-may, chat-thread.tag-in-an-ask.k.time, chat-thread.tag-in-an-ask.k.empty-input, chat-thread.tag-in-an-ask.k.deleted-link, chat-thread.tag-in-an-ask~chat-turn.s.running, screen.composer.tag, feat.chat-composer.step.tag, screen.composer.token-menu, screen.composer.token-pick]
removed: []
```

The thing chat-thread keeps its page unchanged; its actions table already names chat-thread.tag-in-an-ask. The action chat-thread.tag-in-an-ask keeps its page and front matter unchanged (who_may actor.lawyer and actor.legal-admin, started_from screen.composer.tag, touches, writes_fields and writes_history empty).

### part-1-chat/chat-thread/tag-in-an-ask.md, 2. Rules

#### chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, the kinds those the source picker names in its tab order (Web, Playbooks, Templates, Review tables, Artifacts), the two of each the most lately changed that match what was typed and that the person may see, and a heading left out while its kind has nothing to show; a heading **shall** fill only from a read of that kind's own live records, never from sample or seed data, so today only Playbooks (and the people) fill, and Web, Templates, Review tables and Artifacts stay out until each has a real read; with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.

### part-1-chat/chat-thread/attach-context.md, 2. Rules

Carried word for word from slice.chat-thread-attach-context, whose decision dec.2026-11-29.a-docked-menu-sits-just-above-its-line changed it. This slice changes nothing in it; the @ menu at the cursor and the docked Tag menu open under it, so this slice's proof rows are judged against the same sentence.

#### chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward; **where** it opens from the docked line at the foot of a conversation, the place that fits **shall** be with its foot just above that line, over the box, so the control that opened it stays in sight; the @ menu opened by typing @ in a docked box opens at the cursor, as in any box, pinned to fit and scrolling inside itself where the room is short. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory, and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.

### part-1-chat/chat-thread/improve-an-ask.md, 2. Rules

Carried word for word from slice.chat-thread-improve-an-ask, whose decision dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it changed it. This slice changes nothing in it; proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used proves it beside this slice's running-reply row, so it is judged against the same sentence.

#### chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, that is the box still holds both the context sentence and the output sentence that a rewrite of its kind writes, whoever wrote or edited the words around them, so a rewrite that was edited, pasted back or kept after a send, **then the system shall** shake the icon, say the prompt is already as clear as Clavia can make it, and never wrap it twice. **When** the box holds a hand-written ask that has neither sentence, however long it is, and whatever lines, lists or labels it has, **the system shall** rewrite it as usual; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.

### part-1-chat/chat-thread/tag-in-an-ask.md, 3. Examples

```example
id: chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed
rules: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out]
case: none
states: []
given:
  - Grace is typing in a thread that Priya and Tom are on
when: she types @pri and picks Priya from the menu
then:
  - the menu opened at the cursor, downward, with Priya and Tom above the resource headings
  - pri was mirrored as the search line at the top while she typed
  - no Agent, Skill or Project was listed anywhere in it
  - choosing Priya replaced the @pri she typed with a tag, leaving the rest of the line alone
proof: none
```

### part-1-chat/chat-thread/tag-in-an-ask.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.tag-in-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

### part-1-chat/chat-thread/tag-in-an-ask.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.tag-in-an-ask.k.same-time | same-time | n/a: a tag is stored nowhere, so two people cannot write over each other's |
| chat-thread.tag-in-an-ask.k.copy | copy | n/a: tagging makes no record, so there is nothing to copy |
| chat-thread.tag-in-an-ask.k.outside | outside | n/a: a tag stays in the person's own box, and nothing goes out of the workspace by tagging |
| chat-thread.tag-in-an-ask.k.who-may | who-may | n/a: anybody who may write in the box may tag, as who_may names; the tag is part of their own unsent message |
| chat-thread.tag-in-an-ask.k.time | time | n/a: nothing in tagging turns on a date or a timer |
| chat-thread.tag-in-an-ask.k.empty-input | empty-input | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out |
| chat-thread.tag-in-an-ask.k.deleted-link | deleted-link | n/a: a tag holds no id this action reads again; what the send does with it is the send's |
| chat-thread.tag-in-an-ask.k.which-boxes | other | dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources: wherever the composer draws its bar, Tag and the @ menu are in it; a box with a conversation (New Chat once saved, and a conversation's own box) lists that conversation's people, and a box with none (a new chat, Build with AI, a project page) lists only the resources; who the bar is drawn for is q.chat-composer-who-may-use-the-bar-controls |
| chat-thread.tag-in-an-ask.k.while-the-box-is-busy | other | dec.2026-11-29.tag-and-the-at-menu-wait-while-the-box-is-busy: while Improve Prompt runs or dictation records, Tag shakes and puts no @, a typed @ opens no menu and stays plain text, and nothing is picked; a new @ or a press of Tag works again once the improved words have landed or the dictation has stopped |
| chat-thread.tag-in-an-ask.k.which-resource-kinds | other | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out (dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today): the kinds are the source picker's, in its tab order, two of each, the most lately changed that match what was typed and that the person may see; a heading fills only from a real read of its kind, never from sample data, so today only Playbooks fill |

### part-1-chat/feature-chat-composer.md, 3. How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.chat-composer.step.tag | type @ and choose a person or a resource | n/a: no screen id yet; the @ menu is not in the screens inventory | chat-thread.tag-in-an-ask |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.tag | Tag (the tooltip; the control is an @ with no label) | second in the control row of every box the composer draws; typing @ in the box opens the same menu at the cursor | chat-thread.tag-in-an-ask | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen." |
| screen.composer.token-menu | @ for a tag, / for a skill, each at the start of a word | typed into the box | no action: opens the tag menu at the cursor for @, the same menu screen.composer.tag opens (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, the people in the thread and resources, never an agent), and the skill library for / (chat-thread.ask.r.slash-opens-the-skill-library, the 14 legal skills offered to people, narrowed as the person types). Neither is pressed: typing opens it | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "([@/])([^@/" |
| screen.composer.token-pick | a person's or a resource's own name on the @ menu, or a skill's own name on the / menu | the @ menu at the cursor, or the skill library under the box | no action: for @ this replaces the @ and what was typed after it with a tag (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out), and what a tag becomes on send is decided in decide-cases (o.02); for / this takes the trigger and what was typed after it back out of the words and adds one "/name" chip whose skill id rides with the message instead of joining those words (chat-thread.ask.r.a-picked-skill-is-loaded) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "tokChoose(x)" |
