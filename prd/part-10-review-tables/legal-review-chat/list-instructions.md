---
id: legal-review-chat.list-instructions
kind: action
thing: legal-review-chat
verb: domain
title: List a table's instructions, numbered
feature: feat.review-table-chat-changes.scope.instructions
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-instruction]
ours: no-code-yet
status: draft
old_ids: []
---

# List a table's instructions, numbered

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-list-instructions.md](../../answers/legal-review-chat-list-instructions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks what instructions the table has (row 7 of kind.review-table-message). Clavia lists
them numbered, in the order they are kept (legal-review-instruction.f.number), and says they can be changed or
removed; with none, it says how to add one. Saving, changing and removing an instruction are
legal-review-instruction.save, .change and .remove. The reply is part-1's message (chat-thread.ask); this page writes
nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.list-instructions.r.lists-them-numbered · The instructions are listed numbered, or none is said
**When** a person asks what instructions the table has, **the system shall** reply with legal-review-chat.list-instructions.t.n-instructions, each instruction by its number and its words (legal-review-instruction.f.number, .f.rule), with who saved it and when (.f.made-by, .f.made-on); **when** it has none, **the system shall** reply with legal-review-chat.list-instructions.t.no-instructions-yet.

```rule
id: legal-review-chat.list-instructions.r.lists-them-numbered
ears: event
uses: [legal-review-instruction.f.number, legal-review-instruction.f.rule, legal-review-instruction.f.table, legal-review-instruction.f.made-by, legal-review-instruction.f.made-on]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.list-instructions.x.two-instructions, legal-review-chat.list-instructions.x.none-yet]
sources:
  - pm:request-2026-11-30-review-tables.md "This table has 2 instructions: 1. … 2. … Tell me to change or remove any of them."
  - pm:request-2026-11-30-review-tables.md "This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it."
  - pm:request-2026-11-30-review-tables.md "Show who and when (Rec.)"
```

#### legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list · Everyone with a chat may list the instructions
**When** a person with a chat who may not change instructions (a Review person) asks what instructions the table has, **the system shall** list them as for anyone, without the words Tell me to change or remove any of them.; a request from them to change one gets conv.review-table-chat.x.not-allowed-by-role.

```rule
id: legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list
ears: event
uses: [legal-review-table.c.may-use-the-chat, legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.list-instructions.x.lena-asks-the-instructions, legal-review-chat.list-instructions.x.two-instructions]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

## 3. Examples

```example
id: legal-review-chat.list-instructions.x.two-instructions
rules: [legal-review-chat.list-instructions.r.lists-them-numbered, legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list]
case: happy path
states: []
given:
  - Supplier renewals has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review.
when: Matt Rivera (Edit) asks "what instructions does this table have?"
then:
  - Clavia replies This table has 2 instructions: 1. Write dates as 30 Jun 2027. 2. Treat a 12-month cap as standard; mark anything lower Needs review. Tell me to change or remove any of them.
proof: none
```

```example
id: legal-review-chat.list-instructions.x.none-yet
rules: [legal-review-chat.list-instructions.r.lists-them-numbered]
case: empty-input
states: []
given:
  - DPA review has no instructions
when: Grace Coleman asks "any instructions on this table?"
then:
  - Clavia replies This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it.
proof: none
```

```example
id: legal-review-chat.list-instructions.x.lena-asks-the-instructions
rules: [legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals, which has 2 instructions
when: Lena asks "what instructions does this table have?", then "remove instruction 2"
then:
  - she gets the numbered list, without Tell me to change or remove any of them.
  - the removal gets Only people who can edit this table can change its instructions. Grace Coleman or someone with Edit can.
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.list-instructions.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.list-instructions.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.list-instructions.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.list-instructions.k.who-may | who-may | legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list |
| legal-review-chat.list-instructions.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.list-instructions.k.time | time | n/a: the list is the instructions as they stand |
| legal-review-chat.list-instructions.k.empty-input | empty-input | legal-review-chat.list-instructions.r.lists-them-numbered |
| legal-review-chat.list-instructions.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.list-instructions.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.list-instructions.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.list-instructions.k.read-cap | read-cap | n/a: every instruction of the one table is listed; the request sets no limit on how many a table has (they are numbered 1, 2, 3 and counted again after a remove, legal-review-instruction.f.number) |
| legal-review-chat.list-instructions.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.list-instructions.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.list-instructions.t.n-instructions | screen.bot-turn | This table has 2 instructions: 1. … 2. … Tell me to change or remove any of them. | each instruction by its number and words, with who saved it and when (the words for that are ours); change and remove are typed in the chat (legal-review-instruction.change, legal-review-instruction.remove), as the table screen has no control for them | legal-review-chat.list-instructions.r.lists-them-numbered | n/a: no code yet |
| legal-review-chat.list-instructions.t.no-instructions-yet | screen.bot-turn | This table has no instructions yet. Tell me “from now on…” and every column added afterwards will follow it. | a message that begins from now on saves one (legal-review-instruction.save) | legal-review-chat.list-instructions.r.lists-them-numbered | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-who-may-list-instructions
blocks: [legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list]
ask: B9.2 says only the owner, Edit and Legal Admins may change instructions. May a Review person ask to list them?
options: [yes: everyone with a chat may list them; the list leaves out Tell me to change or remove any of them. for a Review person (recommended) | yes, with the same words for everyone | no: a Review person gets the not-allowed line]
recommended: yes: everyone with a chat may list them; the list leaves out Tell me to change or remove any of them. for a Review person
default_if_no_answer: yes: everyone with a chat may list them; the list leaves out Tell me to change or remove any of them. for a Review person
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: yes: everyone with a chat may list them; the list leaves out Tell me to change or remove any of them. for a Review person, carried into legal-review-chat.list-instructions.r.everyone-with-a-chat-may-list
```
