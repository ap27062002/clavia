---
id: book.answer-chat-thread-compose-an-ask
kind: generated
title: What happens when someone does this: Write an ask with its context, improve it, and keep it as a prompt
status: generated
---

# What happens when: Write an ask with its context, improve it, and keep it as a prompt

Action `chat-thread.compose-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/compose-an-ask.md](../part-1-chat/chat-thread/compose-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** nothing names it.
- **Where the code starts it:** `screen.composer.add`, `screen.composer.tag`, `screen.composer.improve`, `screen.composer.prompts`.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-29 (chg.2026-11-29.split-compose-an-ask). It held 13 main rules, and one ticket may
reach at most 10 (check R39). Each of its four triggers now has its own action, and every rule, example,
case row, part-way row and screen text row moved to one of them:

- chat-thread.attach-context (screen.composer.add): the chip, the Repository picker, and the two rules about the bar and its menus as a whole.
- chat-thread.tag-in-an-ask (screen.composer.tag): the @ menu and the tag.
- chat-thread.improve-an-ask (screen.composer.improve): Improve Prompt and the five-part rewrite.
- chat-thread.use-the-prompt-library (screen.composer.prompts): using, keeping, editing, sharing and deleting a prompt, and the save offer.

What the page said before it was split:

Everything a person does in the ask box before they send: attaching files and sources from any origin, tagging people and resources at the cursor, having a half-written question rewritten into the five-part shape, and reaching the prompt library to reuse, keep, share or delete a prompt. It comes whole from the PM's PRD of 2026-11-28 (pm:request-2026-11-28-chat-composer-and-prompts.md), carried under dec.2026-10-27.pm-is-the-reference.

**Nothing here is stored, and nothing here calls a model.** The PRD says so in its own words: the rewrites are rule-based and all the data is mock. So no rule on this page names a stored field, a shape or a record, and every list a picker shows is written out rather than read. What a saved prompt would actually hold is q.chat-composer-what-a-saved-prompt-is-stored-as, and until it is answered no slice of this can be built past its screens.

**The PM handed it over unsigned-off.** Her last line of the overview is that the final product decisions are still the PM team's to make. The rules below are `decided` because the PRD is the reference for what is wanted, not because the team has agreed the product — ten questions on feat.chat-composer carry what it leaves open, four of them one-way.

(from [part-1-chat/chat-thread/compose-an-ask.md](../part-1-chat/chat-thread/compose-an-ask.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
