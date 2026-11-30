---
id: book.answer-chat-thread-tag-in-an-ask
kind: generated
title: What happens when someone does this: Tag a person or a resource at the cursor in an ask
status: generated
---

# What happens when: Tag a person or a resource at the cursor in an ask

Action `chat-thread.tag-in-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/tag-in-an-ask.md](../part-1-chat/chat-thread/tag-in-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add context (the tooltip) in the box where Clavia's agent answers, drawn as the chat input prototype's context mark, and Tag drawn as an @ in every other box; the control has no label, and until Atlas LB-1562 it was an @ with the tooltip Tag everywhere (pm:answers.md "the + reads Add files and the @ control reads Add context")" on The ask box (second in the control row; typing @ in the box opens the same menu at the cursor).
- **Where the code starts it:** `screen.composer.tag`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Typing @, or pressing Tag, to tag a person in the thread or a resource at the cursor as the ask is written.

Its single rule and that rule's example left chat-thread.compose-an-ask in the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), whole but for their ids. The source is the PM's PRD of 2026-11-28.

(from [part-1-chat/chat-thread/tag-in-an-ask.md](../part-1-chat/chat-thread/tag-in-an-ask.md))

## 2. Rules it follows

#### chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.
- Status: decided; answered: q.chat-composer-skills-left-out-against-the-skill-chip.
- Example chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed: Given Grace is typing in a thread that Priya and Tom are on. When she types @pri and picks Priya from the menu. Then the menu opened at the cursor, downward, with Priya and Tom above the resource headings; pri was mirrored as the search line at the top while she typed; no Agent, Skill or Project was listed anywhere in it; choosing Priya replaced the @pri she typed with a tag, leaving the rest of the line alone.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, tagging makes no record, so there is nothing to copy.
- **deleted-link**: n/a, a tag holds no id this action reads again; what the send does with it is the send's.
- **empty-input**: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out](../part-1-chat/chat-thread/tag-in-an-ask.md) · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it (decided; answered: q.chat-composer-skills-left-out-against-the-skill-chip).
- **outside**: n/a, a tag stays in the person's own box, and nothing goes out of the workspace by tagging.
- **same-time**: n/a, a tag is stored nowhere, so two people cannot write over each other's.
- **time**: n/a, nothing in tagging turns on a date or a timer.
- **who-may**: n/a, anybody who may write in the box may tag, as who_may names; the tag is part of their own unsent message.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-skills-left-out-against-the-skill-chip](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The PRD leaves Agents and Skills out of the @ menu and the source window, because each has its own way in. But the ask already carries a picked skill as its own chip whose id is sent with the message, and the agent really reads it (chat-thread.ask.r.a-picked-skill-is-loaded, feat.chat-ask.scope.pills-are-only-words). So one page says a skill is not offered here and another says a skill is the one chip that is not decoration. Which stands? If no answer: the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
