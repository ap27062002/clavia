---
id: chg.2026-11-29.improve-an-ask
kind: change
title: Improve Prompt, and Cmd+J, rewrite a half-written ask into the five-part shape
slice: slice.chat-thread-improve-an-ask
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Improve Prompt, and Cmd+J, rewrite a half-written ask into the five-part shape

## 1. Why
The PM's PRD of 2026-11-28 asks for Improve Prompt on the chat box. The book already carries every row of
chat-thread.improve-an-ask, decided, moved there whole by chg.2026-11-29.split-compose-an-ask; none of it is
built (gap missing-action:chat-thread.improve-an-ask). Every row below keeps the book's own words unchanged; the code must follow it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.01 |
| chat-thread.improve-an-ask | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.01, t.02, t.03 |
| chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.01, d.02, d.04, d.05; decided: dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it: when the box already reads in the five-part shape, whoever wrote it, so a rewrite that was edited, pasted back or kept after a send is never wrapped twice |
| chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.03; decided: dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask: it keeps the person's own words, line breaks and lists as the legal task, never says the opposite of a source or skill picked in the box, and keeps its kind's instructions whatever the length, and it changes only the words in the box, so every chip above the box (a tag, a source, a skill, a file) stays as it was |
| chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.01, d.02, d.05, t.06 |
| chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.03 |
| chat-thread.improve-an-ask.k.time | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.01 |
| chat-thread.improve-an-ask.k.input-while-busy | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.04 |
| chat-thread.improve-an-ask.k.empty-input | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.06, d.01 |
| chat-thread.improve-an-ask.k.call-fails | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.03 |
| chat-thread.improve-an-ask.k.same-time | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.07 |
| chat-thread.improve-an-ask.k.copy | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.07 |
| chat-thread.improve-an-ask.k.outside | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.03 |
| chat-thread.improve-an-ask.k.who-may | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.08 |
| chat-thread.improve-an-ask.k.deleted-link | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.07 |
| chat-thread.improve-an-ask~chat-turn.s.running | changed | part-1-chat/chat-thread/improve-an-ask.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, t.09 |
| screen.composer.improve | changed | screens/part-1-chat.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.01, d.02, h.01 |
| feat.chat-composer.step.improve | changed | part-1-chat/feature-chat-composer.md | target text kept; the code must follow it; why: missing-action:chat-thread.improve-an-ask, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.improve-an-ask
why: build the Improve Prompt action the book already holds, decided; the code has no control, no Cmd+J and no rewrite
decisions: [dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask, dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws, dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it, dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish]
added: []
changed: [chat-thread, chat-thread.improve-an-ask, chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why, chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose, chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first, chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts, chat-thread.improve-an-ask.k.time, chat-thread.improve-an-ask.k.input-while-busy, chat-thread.improve-an-ask.k.empty-input, chat-thread.improve-an-ask.k.call-fails, chat-thread.improve-an-ask.k.same-time, chat-thread.improve-an-ask.k.copy, chat-thread.improve-an-ask.k.outside, chat-thread.improve-an-ask.k.who-may, chat-thread.improve-an-ask.k.deleted-link, chat-thread.improve-an-ask~chat-turn.s.running, screen.composer.improve, feat.chat-composer.step.improve]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 10. Actions

| verb | action | source |
|---|---|---|
| improve | chat-thread.improve-an-ask | pm:request-2026-11-28-chat-composer-and-prompts.md "Shortcuts: Cmd+J runs it. Cmd+Z straight afterwards restores the original text." |

### part-1-chat/chat-thread/improve-an-ask.md, 1. What it does

chat-thread.improve-an-ask: Pressing Improve Prompt, or Cmd+J, to have a half-written question rewritten into the five-part shape, and what the control says when it can do nothing. The page's front matter, rules and rows below are kept as the book has them.

### part-1-chat/chat-thread/improve-an-ask.md, 2. Rules

#### chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, that is the box still holds both the context sentence and the output sentence that a rewrite of its kind writes, whoever wrote or edited the words around them, so a rewrite that was edited, pasted back or kept after a send, **then the system shall** shake the icon, say the prompt is already as clear as Clavia can make it, and never wrap it twice. **When** the box holds a hand-written ask that has neither sentence, however long it is, and whatever lines, lists or labels it has, **the system shall** rewrite it as usual; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.

#### chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose · A rewrite is context, legal task, audience, instructions and output format, written as prose with no headers
**When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header. **When** Improve Prompt rewrites a prompt, **the system shall** keep the person's own words, line breaks and lists as the legal task, never say the opposite of a source or skill picked in the box, keep its kind's instructions whatever the length, and change only the words in the box: a tag, a source, a skill or a file the person picked is a chip above the box, not words in it, so every chip stays as it was and letters typed after an @ that were never picked stay as words.

### part-1-chat/chat-thread/improve-an-ask.md, 3. Examples

```example
id: chat-thread.improve-an-ask.x.an-empty-box-is-told-to-write-first
rules: [chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why]
case: none
states: []
given:
  - the box is empty, and Improve Prompt is drawn the same as always
when: Grace presses Improve Prompt, then types a rough question and presses Cmd+J, then presses Cmd+J again, then Cmd+Z
then:
  - the first press shakes the icon and says to write the question first; the control was never greyed
  - the Cmd+J shows the working state, runs a line under the box and leaves the box read-only until the result cross-fades in with the cursor back at the start
  - the second Cmd+J shakes and says the prompt is already as clear as Clavia can make it
  - the Cmd+Z puts back exactly what she had typed
proof: none
```

```example
id: chat-thread.improve-an-ask.x.a-rough-line-becomes-five-parts
rules: [chat-thread.improve-an-ask.r.a-rewrite-is-five-parts-as-prose]
case: none
states: []
given:
  - Grace has typed: check the acme msa for anything bad about termination
when: she runs Improve Prompt
then:
  - the result reads as prose and carries all five parts in order: what the matter is, the legal task, who it is for, how to do it, and what to hand back
  - none of the five is named on screen as a header
proof: none
```

### part-1-chat/chat-thread/improve-an-ask.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.improve-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches, so the reply goes on drawing into its own position | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

### part-1-chat/chat-thread/improve-an-ask.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| chat-thread.improve-an-ask.k.time | time | n/a: nothing here is timed; the crossfade and the working states are drawing, not deadlines |
| chat-thread.improve-an-ask.k.input-while-busy | input-while-busy | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.improve-an-ask.k.empty-input | empty-input | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| chat-thread.improve-an-ask.k.call-fails | call-fails | n/a: nothing is called — the rewrites are rule-based and every list is mock, so there is no call to fail; it becomes a real case with q.chat-composer-cost-in-numbers |
| chat-thread.improve-an-ask.k.same-time | same-time | n/a: a rewrite changes only one person's own box and stores nothing, so two people cannot collide |
| chat-thread.improve-an-ask.k.copy | copy | n/a: a rewrite makes no record, so there is nothing to copy |
| chat-thread.improve-an-ask.k.outside | outside | n/a: the rewrite is rule-based and nothing is sent out of the app to make it |
| chat-thread.improve-an-ask.k.who-may | who-may | n/a: anybody who may write in the box may improve what they wrote, as who_may names |
| chat-thread.improve-an-ask.k.deleted-link | deleted-link | n/a: a rewrite reads only the words in the box and no other stored thing |

### part-1-chat/feature-chat-composer.md, 3. How a user does it

| id | step | screen control | action |
|---|---|---|---|
| feat.chat-composer.step.improve | press Improve Prompt, or Cmd+J | n/a: no screen id yet; the composer bar is not in the screens inventory | chat-thread.improve-an-ask |

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.improve | Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same | third in the control row, and on the docked line once a conversation has started | chat-thread.improve-an-ask | anyone who may chat | pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled." |

The rows are written in full on their pages; this note names them.
