---
id: legal-review-instruction.remove
kind: action
thing: legal-review-instruction
verb: delete
title: Remove one of a table's instructions, from its chat
feature: feat.review-table-chat-changes.scope.instructions
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Remove one of a table's instructions, from its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-instruction-remove.md](../../answers/legal-review-instruction-remove.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat, one instruction is removed by its number
("remove instruction 2") or by its words ("stop following the date rule"). Clavia removes it at once,
with no card and no Undo, and says that answers already in the table do not change: readings from then
on no longer follow it. Who may is legal-review-instruction.save.r.owner-edit-and-legal-admin-only. Nothing
of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-instruction.remove.r.answers-already-in-the-table-dont-change · Removed at once; answers already in the table stay
**When** the owner, an Edit person or a Legal Admin writes "remove instruction <N>" or names an instruction by its words ("stop following the date rule"), **the system shall** remove that instruction at once, with no confirm card, leave every answer already in the table as it is, have later readings no longer follow it, number the instructions after it again so the list always reads 1, 2, 3 (the old instruction 3 becomes instruction 2), and say legal-review-instruction.remove.t.removed.

```rule
id: legal-review-instruction.remove.r.answers-already-in-the-table-dont-change
ears: event
uses: [legal-review-instruction.f.rule, legal-review-instruction.f.number, legal-review-table.c.may-change-columns, conv.review-reading.r.every-reading-follows-the-tables-instructions, legal-review-instruction.remove.t.removed]
cases: [confirm-first, changed-while-open]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.remove.x.grace-removes-the-date-rule, legal-review-instruction.save.x.lena-asks-for-an-instruction]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Remove:** "
  - pm:request-2026-11-30-review-tables.md "Removed the instruction **<rule>**. Answers already in the table don’t change."
  - pm:request-2026-11-30-review-tables.md "At once; the re-run they cause asks first"
  - pm:request-2026-11-30-review-tables.md "Renumbered to 2 (Rec.)"
```

A Review person is refused as legal-review-instruction.save.r.owner-edit-and-legal-admin-only says. After a
remove the other instructions are numbered again, 1, 2, 3: the PM's answer to
q.legal-review-instruction-numbers-after-a-remove (Hitansh Chandra, 2026-11-30).

#### legal-review-instruction.remove.r.an-instruction-it-cannot-find · An instruction the table does not have
**If** the number or the words name no instruction of the table, **then the system shall** remove nothing and say legal-review-instruction.remove.t.couldnt-find.

```rule
id: legal-review-instruction.remove.r.an-instruction-it-cannot-find
ears: unwanted
uses: [legal-review-instruction.f.number, legal-review-instruction.remove.t.couldnt-find, legal-review-chat.list-instructions]
cases: [bad-input, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.remove.x.no-such-rule, legal-review-instruction.remove.x.grace-removes-the-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
```

The way the message names, asking for the list, is legal-review-chat.list-instructions.

## 3. Examples

```example
id: legal-review-instruction.remove.x.grace-removes-the-date-rule
rules: [legal-review-instruction.remove.r.answers-already-in-the-table-dont-change, legal-review-instruction.remove.r.an-instruction-it-cannot-find]
case: happy path
states: []
given:
  - Supplier renewals has three instructions; instruction 2 reads write dates as 30/06/2027, and Renewal date's 54 answers were read with it
when: Grace writes "stop following the date rule"
then:
  - Clavia says "Removed the instruction write dates as 30/06/2027. Answers already in the table don’t change." with no card and no Undo
  - the 54 Renewal date answers still read 30/06/2027
  - read back: Grace asks "what instructions does this table have?"; the date rule is not listed, the old instruction 3 is now instruction 2, and the next re-run of Renewal date writes dates as 30 Jun 2027
proof: none
```

```example
id: legal-review-instruction.remove.x.no-such-rule
rules: [legal-review-instruction.remove.r.an-instruction-it-cannot-find]
case: bad-input
states: []
given:
  - the table has one instruction, about liability caps
when: Matt writes "remove the currency rule"
then:
  - nothing is removed
  - Clavia says "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
proof: none
```

## 4. Ripple
None: no record stores an instruction's id. A template saved earlier keeps its own copy of the rule
(legal-review-template.r.what-a-template-keeps).

## 5. People part way through
None: an instruction holds nobody part way through anything. A reading already running goes on with the
instructions it started with (legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-instruction.remove.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.remove.k.copy | copy | n/a: a remove copies nothing |
| legal-review-instruction.remove.k.outside | outside | n/a: the remove changes only the table and sends nothing out |
| legal-review-instruction.remove.k.who-may | who-may | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.remove.k.server-check | server-check | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.remove.k.locked | locked | conv.review-table-chat.r.archived-owner-legal-admins-clavia-still |
| legal-review-instruction.remove.k.time | time | n/a: the instruction is removed at once, with no Undo |
| legal-review-instruction.remove.k.empty-input | empty-input | n/a: "remove an instruction" naming none is not a remove; Clavia asks which, from the list (legal-review-chat.list-instructions) |
| legal-review-instruction.remove.k.bad-input | bad-input | legal-review-instruction.remove.r.an-instruction-it-cannot-find |
| legal-review-instruction.remove.k.deleted-link | deleted-link | legal-review-instruction.remove.r.an-instruction-it-cannot-find |
| legal-review-instruction.remove.k.changed-while-open | changed-while-open | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change |
| legal-review-instruction.remove.k.confirm-first | confirm-first | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change |
| legal-review-instruction.remove.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.remove.k.read-cap | read-cap | n/a: the remove reads one table's instructions, a short numbered list |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-instruction.remove.t.removed | screen.bot-turn | Removed the instruction <rule>. Answers already in the table don’t change. | the instruction is gone at once, with no Undo; answers read with it keep it until their column is read again | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | yes |
| legal-review-instruction.remove.t.couldnt-find | screen.bot-turn | I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered. | nothing is removed; the list it points to is the chat's numbered list (legal-review-chat.list-instructions) | legal-review-instruction.remove.r.an-instruction-it-cannot-find | yes |

## 8. Open questions
None of its own: the numbers after a remove (q.legal-review-instruction-numbers-after-a-remove, on the instruction's
page) are answered: the list is numbered again.
