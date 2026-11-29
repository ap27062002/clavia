---
id: chat-thread.compose-an-ask
kind: action
thing: chat-thread
verb: domain
title: Write an ask with its context, improve it, and keep it as a prompt
feature: feat.chat-composer.scope.one-bar
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.add, screen.composer.tag, screen.composer.improve, screen.composer.prompts]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: removed
old_ids: []
---

# Write an ask with its context, improve it, and keep it as a prompt

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-compose-an-ask.md](../../answers/chat-thread-compose-an-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules
None: every rule moved to the four actions above, one per trigger.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed.

## 5. People part way through
None: the page is removed. Its one row moved to chat-thread.use-the-prompt-library.

## 6. Other cases
Its case rows moved to the four actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its three rows moved to chat-thread.use-the-prompt-library.

## 8. Open questions
None of its own: every question it waited on is on [feature-chat-composer.md](../feature-chat-composer.md).
