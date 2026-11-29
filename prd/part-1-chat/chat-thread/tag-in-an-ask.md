---
id: chat-thread.tag-in-an-ask
kind: action
thing: chat-thread
verb: domain
title: Tag a person or a resource at the cursor in an ask
feature: feat.chat-composer.scope.inline-tagging
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.tag]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: [chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out -> chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.compose-an-ask.x.a-tag-replaces-what-was-typed -> chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed]
---

# Tag a person or a resource at the cursor in an ask

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-tag-in-an-ask.md](../../answers/chat-thread-tag-in-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Typing @, or pressing Tag, to tag a person in the thread or a resource at the cursor as the ask is written.

Its single rule and that rule's example left chat-thread.compose-an-ask in the split of 2026-11-29 (chg.2026-11-29.split-compose-an-ask), whole but for their ids. The source is the PM's PRD of 2026-11-28.

## 2. Rules

#### chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.

```rule
id: chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-composer-skills-left-out-against-the-skill-chip]
examples: [chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed]
proofs: []
sources:
  - pm:request-2026-11-28-chat-composer-and-prompts.md "Typing @ opens a menu at the cursor, opening downward and kept on screen."
  - pm:request-2026-11-28-chat-composer-and-prompts.md "People in the current thread come first, then two items per resource kind under headings. Agents and Skills are left out."
```

**Leaving Skills out collides with what the ask already does.** chat-thread.ask.r.a-picked-skill-is-loaded carries a skill as its own chip whose id travels with the message, and feat.chat-ask.scope.pills-are-only-words names it as the one chip that is not decoration. So one page says a skill is not offered here and another says a skill is the only thing here that is really read. Which stands is q.chat-composer-skills-left-out-against-the-skill-chip, and it is written as a collision rather than smoothed over.

## 3. Examples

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

## 4. Ripple
None: this action holds no link and writes no record, so nothing can ripple. A ripple can only
exist once there is a store, which is q.chat-composer-what-a-saved-prompt-is-stored-as.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.tag-in-an-ask~chat-turn.s.running | chat-turn.s.running | keep | a reply still running is untouched. Tagging at the cursor happens in the box below it and reaches no turn, so the reply goes on drawing into its own position while the person tags in the next ask | n/a: nothing this action does reaches a turn | decided | pm:request-2026-11-28-chat-composer-and-prompts.md "Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send." |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.tag-in-an-ask.k.same-time | same-time | n/a: a tag is stored nowhere, so two people cannot write over each other's |
| chat-thread.tag-in-an-ask.k.copy | copy | n/a: tagging makes no record, so there is nothing to copy |
| chat-thread.tag-in-an-ask.k.outside | outside | n/a: a tag stays in the person's own box, and nothing goes out of the workspace by tagging |
| chat-thread.tag-in-an-ask.k.who-may | who-may | n/a: anybody who may write in the box may tag, as who_may names; the tag is part of their own unsent message |
| chat-thread.tag-in-an-ask.k.time | time | n/a: nothing in tagging turns on a date or a timer |
| chat-thread.tag-in-an-ask.k.empty-input | empty-input | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out |
| chat-thread.tag-in-an-ask.k.deleted-link | deleted-link | n/a: a tag holds no id this action reads again; what the send does with it is the send's |


## 7. Screen text that must match
None: the words on its controls are the screens page's rows.

## 8. Open questions
The question this page waits on is on [feature-chat-composer.md](../feature-chat-composer.md): Skills left out of the @ menu against the skill chip the ask already carries.
