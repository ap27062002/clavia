---
id: legal-review-chat.offer-suggestions
kind: action
thing: legal-review-chat
verb: domain
title: Offer up to three suggestions under Clavia's latest reply
feature: feat.review-table-chat.scope.suggestions
who_may: [actor.clavia]
started_from: []
started_by: [legal-review-chat.answer-from-the-table, legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order, legal-review-chat.answer-one-document, legal-review-chat.answer-review-questions, legal-review-chat.summarise-and-compare, legal-review-chat.say-who-is-not-in-the-table, legal-review-chat.draft, legal-review-chat.sum-up-after-reading]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-column, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Offer up to three suggestions under Clavia's latest reply

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-offer-suggestions.md](../../answers/legal-review-chat-offer-suggestions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
After an answer beside a table, Clavia offers up to 3 suggestions under its latest message (part-1's chat-turn.f.suggest):
questions the table cannot answer yet, each of which would add a column, or follow-ups on the answer just given.
Pressing one sends it as if typed (part-1's chat-turn.press-a-suggestion); one that adds a column adds it at once
(legal-review-column.add-from-chat). After a reply that cites unverified answers, Start review is one of them. A
Review person gets only suggestions about their own rows. In a shared chat everyone sees the suggestions, and a press
is answered with the role of the person who pressed. No person starts it; the reply pages do. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message · Up to 3 suggestions, under the latest message only, gone once anything else is asked
**When** Clavia has answered beside a table, **the system shall** offer up to 3 suggestions under that message, and only under the latest message; they go once anything else is asked.

```rule
id: legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message
ears: event
uses: [chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.after-which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- After an answer, up to **3 suggestions** under the latest message only; they go away once anything else is asked."
```

#### legal-review-chat.offer-suggestions.r.questions-table-cant-answer-yet-would · Suggestions are new columns or follow-ups, never a column it has or the person's words
**The system shall** make each suggestion a question the table cannot answer yet (one that would add a column), or a follow-up on the answer just given ("Draft a notice to the 4 due first", "Filter to the 4"); never a column the table already has, by name or prompt (kind.review-column-topic), and never the person's own words back (conv.review-table-chat.r.never-person-own-words-back-suggestion).

```rule
id: legal-review-chat.offer-suggestions.r.questions-table-cant-answer-yet-would
ears: ubiquitous
uses: [chat-turn.f.suggest, legal-review-column.f.name, legal-review-column.f.prompt]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.after-which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- They are questions the table can't answer yet (each would add a column), or follow-ups on the answer just given ("
  - pm:request-2026-11-30-review-tables.md "). Never a column the table already has (by name or prompt), never the person's own words back."
```

#### legal-review-chat.offer-suggestions.r.clicking-sends-if-typed-suggestion-adds · Pressing a suggestion sends it as if typed; one that adds a column adds it at once
**When** a person presses a suggestion (chat-turn.press-a-suggestion), **the system shall** send its words as if typed, and a suggestion that adds a column adds it at once, with Undo and no offer card (legal-review-column.add-from-chat, kind.review-chat-change.adds).

```rule
id: legal-review-chat.offer-suggestions.r.clicking-sends-if-typed-suggestion-adds
ears: event
uses: [chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.press-what-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clicking one sends it as if typed; a suggestion that adds a column adds it at once (B6.11)."
```

#### legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start · After a reply that cites unverified answers, Start review is one
**When** the reply cites answers that are not verified, **the system shall** make Start review one of the suggestions, which opens review mode on those answers (screen.review-table.review-mode).

```rule
id: legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start
ears: event
uses: [chat-turn.f.suggest, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.after-which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- After a reply that cites unverified answers: **Start review** is one of them."
```

#### legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows · A Review person gets suggestions about their own rows, never one that adds a column
**While** the asker has Review on the table, **the system shall** offer them only suggestions about the rows assigned to them, and never one that adds a column.

```rule
id: legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows
ears: state
uses: [legal-review-row.c.is-assigned-to-them, legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.lenas-suggestions, legal-review-chat.offer-suggestions.x.after-which-renew-before-june]
sources:
  - pm:request-2026-11-30-review-tables.md "- For a Review person: only suggestions about their own rows; never one that adds a column."
```

#### legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role · Everyone in the chat sees the suggestions; a press is answered with the presser's role
**While** several people share a table's chat, **the system shall** show the suggestions under the latest message to everyone in the chat, not only to the person who asked; **when** one of them presses a suggestion, it is sent as the presser's own message, read with their own context (legal-review-chat.r.the-open-table-is-each-persons-own) and answered with the presser's role (conv.review-table-chat.r.beside-table-clavia-acts-asker-role), so a suggestion their role does not allow does nothing and is answered with conv.review-table-chat.r.someone-asks-something-role-doesnt-allow.

```rule
id: legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role
ears: state
uses: [chat-turn.f.suggest, legal-review-chat.r.the-open-table-is-each-persons-own, conv.review-table-chat.r.beside-table-clavia-acts-asker-role, conv.review-table-chat.r.someone-asks-something-role-doesnt-allow]
cases: [same-time, who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.offer-suggestions.x.lena-presses-matts-suggestion]
sources:
  - pm:request-2026-11-30-review-tables.md "Everyone"
  - pm:request-2026-11-30-review-tables.md "everyone in the chat sees them, and a press is answered with the presser's role"
```

The suggestions are still made for the person who asked (a Review asker's are about their rows,
legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows); others see the same ones. This is the
PM's answer to q.legal-review-chat-whose-suggestions; it fits group 12's answer, as a press is the presser's latest
message, read with their own context.

## 3. Examples

```example
id: legal-review-chat.offer-suggestions.x.after-which-renew-before-june
rules: [legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message, legal-review-chat.offer-suggestions.r.questions-table-cant-answer-yet-would, legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start, legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Supplier renewals has Renewal date, Notice deadline and Liability cap; Matt Rivera (Edit) asked which renew before June; 9 of the 14 cited are not verified
when: Clavia answers, then Matt asks another question
then:
  - under the answer: Start review, Draft a notice to the 4 due first, What law governs them?; no suggestion is Liability cap or which renew before June
  - once Matt asks again, those suggestions go; the new answer has its own
proof: none
```

```example
id: legal-review-chat.offer-suggestions.x.press-what-governing-law
rules: [legal-review-chat.offer-suggestions.r.clicking-sends-if-typed-suggestion-adds]
case: happy path
states: []
given:
  - the suggestion What law governs them? would add a Governing law column
when: Matt presses it
then:
  - it posts as Matt's message, and Governing law is added and read at once with Undo; no offer card shows
proof: none
```

```example
id: legal-review-chat.offer-suggestions.x.lenas-suggestions
rules: [legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows]
case: who-may
states: []
given:
  - Lena Ortiz (Review) asked which of her rows renew before June
when: Clavia answers
then:
  - her suggestions are about her rows (for example Start review, Which of mine are flagged?); none would add a column
proof: none
```

```example
id: legal-review-chat.offer-suggestions.x.lena-presses-matts-suggestion
rules: [legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role]
case: who-may
states: []
given:
  - Matt Rivera (Edit) and Lena Ortiz (Review) share the chat of "Supplier renewals"; Matt asked which renew before June, and Clavia offered What is the governing law? (it would add a column) and Start review
when: Lena, reading the same chat, sees both suggestions and presses What is the governing law?
then:
  - Lena sees the same suggestions Matt sees
  - her press is sent as her message; no column is added, and Clavia answers in the role words for a Review person
  - read back: the table has no Governing law column
proof: none
```

## 4. Ripple
None: suggestions change no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.offer-suggestions.k.same-time | same-time | legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role |
| legal-review-chat.offer-suggestions.k.copy | copy | n/a: suggestions are part of a reply and are never copied |
| legal-review-chat.offer-suggestions.k.outside | outside | n/a: suggestions are drawn in the app's own chat; nothing is sent out |
| legal-review-chat.offer-suggestions.k.who-may | who-may | legal-review-chat.offer-suggestions.r.review-person-only-suggestions-own-rows |
| legal-review-chat.offer-suggestions.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.offer-suggestions.k.time | time | n/a: suggestions last until anything else is asked, not for a time |
| legal-review-chat.offer-suggestions.k.empty-input | empty-input | n/a: it has no input; with nothing to suggest, no suggestion shows |
| legal-review-chat.offer-suggestions.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.offer-suggestions.k.read-cap | read-cap | n/a: it reads the open table's column names and prompts, at most 100 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.offer-suggestions.t.start-review | screen.bot-turn.suggestion | Start review | offered after a reply that cites unverified answers; opens review mode (screen.review-table.review-mode) | legal-review-chat.offer-suggestions.r.after-reply-cites-unverified-answers-start | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-whose-suggestions
blocks: [legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message]
ask: In a shared table chat, Matt asks and gets 3 suggestions. Does Lena, reading the same chat, see Matt's suggestions, and may she press them?
options: [suggestions show only to the person who asked; others see the reply without them (recommended) | everyone in the chat sees them, and a press is answered with the presser's role]
recommended: suggestions show only to the person who asked; others see the reply without them
default_if_no_answer: suggestions show only to the person who asked; others see the reply without them
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Everyone": Hitansh Chandra, 2026-11-30, answering this question in chat; the second option: everyone in the chat sees them, and a press is answered with the presser's role, carried into legal-review-chat.offer-suggestions.r.everyone-in-the-chat-sees-them-a-press-uses-the-pressers-role (new), legal-review-chat.offer-suggestions.k.same-time
```
