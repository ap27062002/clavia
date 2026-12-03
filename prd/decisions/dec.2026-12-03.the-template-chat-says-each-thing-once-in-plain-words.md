---
id: dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words
kind: decision
title: The template chat says each thing once, in plain words
status: agreed
---

# The template chat says each thing once, in plain words

## 1. Question
In a QA Describe chat Clavia wrote "Nothing I read settles this" four times, said the count line twice, and named a field by its key (dispute_resolution_courts). Fix these one by one, or as rules of every type and flow?

## 2. Choice

```decision
id: dec.2026-12-03.the-template-chat-says-each-thing-once-in-plain-words
question: In a QA Describe chat Clavia wrote "Nothing I read settles this" four times, said the count line twice, and named a field by its key (dispute_resolution_courts). Fix these one by one, or as rules of every type and flow?
options: [A question with no source gets a line saying what its answer changes, with no Recommended; a field is named as the app shows it, never by its key, and no tool is named; the count line is said once; at most four questions on a card, the rest in the next round | Keep the earlier wording]
chosen: A question with no source gets a line saying what its answer changes, with no Recommended; a field is named as the app shows it, never by its key, and no tool is named; the count line is said once; at most four questions on a card, the rest in the next round
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03: pm:request-2026-12-03-templates-chat-flow-no-plan.md "We should do this exhaustively right and not case by case? Similarly for all your suggestiins, to improve the overall experience?"; the plain reading: pm:request-2026-12-03-templates-chat-flow-no-plan.md "a question with no source gets a line saying what its answer changes (never"; pm:request-2026-12-03-templates-chat-flow-no-plan.md "a field is named as the app shows it (never by its key)"; on four questions: pm:request-2026-12-03-templates-chat-flow-no-plan.md "If more than 4 our needed we can do that in the next round". Asked on cards after the second review: on a total limit, pm:request-2026-12-03-templates-chat-flow-no-plan.md "No total limit (Recommended)" (pm:request-2026-12-03-templates-chat-flow-no-plan.md "Up to 4 on a card at once. If more are needed, Clavia asks them in the next round, as many rounds as needed."); on the count line when more come, pm:request-2026-12-03-templates-chat-flow-no-plan.md "Four of six… (Recommended)" (pm:request-2026-12-03-templates-chat-flow-no-plan.md "If an answer changes how many are left, the next round's count line gives the new number.").
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: []
changes: [conv.template-drafting.r.fields-are-named-as-shown, conv.template-drafting.r.never-drafts-until-the-ask-is-clear, conv.template-drafting.r.says-how-many-questions-first, conv.template-drafting.r.the-basis-is-written-above-the-card, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.start-describing.t.counts-before-questions]
may_change_if: people find the line saying what an answer changes no help
```

## 3. Why
Each line above the card now says something useful: its source when there is one, and otherwise what the answer changes in the draft. The count line is said once, before the basis lines, and a later round shows only its own count line, basis lines and card. Fields are named as the Fields panel shows them. Four questions at once with more rounds when needed is unchanged (chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear): he confirmed on a card that there is no total limit, and that a round with more to come says so ("Four of six questions before I draft it. Two more come next."), with the next round giving the new number when an answer changes it. A suggestion that goes against an answer was already forbidden (conv.template-drafting.r.suggestions-it-never-makes); this change only removes the example that offered one.
