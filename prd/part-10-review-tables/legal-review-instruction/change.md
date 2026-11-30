---
id: legal-review-instruction.change
kind: action
thing: legal-review-instruction
verb: update
title: Change one of a table's instructions, from its chat
feature: feat.review-table-chat-changes.scope.instructions
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: [legal-review-instruction.f.rule]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Change one of a table's instructions, from its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-instruction-change.md](../../answers/legal-review-instruction-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat, one instruction is changed by its number
("change instruction 2 to …") or by its words ("change the date rule to …"). Clavia saves the new rule
in its place, keeping its number and who first saved it, says so, and shows the card that offers to
re-run the columns the rule affects (legal-review-reading.rerun-after-an-instruction). The numbers are
the ones the chat lists (legal-review-chat.list-instructions). Who may is
legal-review-instruction.save.r.owner-edit-and-legal-admin-only. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-instruction.change.r.change-by-number-or-by-words · Change by number or by its words
**When** the owner, an Edit person or a Legal Admin writes "change instruction <N> to <rule>", or names an instruction by its words ("change the date rule to …"), **the system shall** replace that instruction's rule with the new one, keep its number and who saved it and when, say legal-review-instruction.change.t.changed, and then show the re-run card for the columns the new rule affects.

```rule
id: legal-review-instruction.change.r.change-by-number-or-by-words
ears: event
uses: [legal-review-instruction.f.rule, legal-review-instruction.f.number, legal-review-instruction.f.made-by, legal-review-instruction.f.made-on, legal-review-table.c.may-change-columns, legal-review-reading.rerun-after-an-instruction, legal-review-instruction.change.t.changed]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.change.x.grace-changes-the-cap-rule, legal-review-instruction.save.x.lena-asks-for-an-instruction]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Change:** "
  - pm:request-2026-11-30-review-tables.md "Changed instruction 2 to **<rule>**."
  - pm:request-2026-11-30-review-tables.md "+ the re-run card."
  - pm:request-2026-11-30-review-tables.md "Renumbered to 2 (Rec.)"
```

The new rule is held to what an instruction can change, as a saved one is
(legal-review-instruction.save.r.a-rule-it-cannot-follow). A Review person is refused as
legal-review-instruction.save.r.owner-edit-and-legal-admin-only says.

#### legal-review-instruction.change.r.an-instruction-it-cannot-find · An instruction the table does not have
**If** no instruction of the table has that number or those words, **then the system shall** leave the instructions as they are, using a remove's words for it (legal-review-instruction.remove.t.couldnt-find): I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.

```rule
id: legal-review-instruction.change.r.an-instruction-it-cannot-find
ears: unwanted
uses: [legal-review-instruction.f.number, legal-review-instruction.remove.t.couldnt-find, legal-review-chat.list-instructions]
cases: [bad-input, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.change.x.instruction-5, legal-review-instruction.change.x.grace-changes-the-cap-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

## 3. Examples

```example
id: legal-review-instruction.change.x.grace-changes-the-cap-rule
rules: [legal-review-instruction.change.r.change-by-number-or-by-words, legal-review-instruction.change.r.an-instruction-it-cannot-find]
case: happy path
states: []
given:
  - instruction 1 of Supplier renewals, saved by Matt, reads treat a 12-month cap as standard
when: Grace, the owner, writes "change instruction 1 to treat an 18-month cap as standard"
then:
  - Clavia says "Changed instruction 1 to treat an 18-month cap as standard." and shows the card to re-run Liability cap and Cap amount
  - read back: Grace asks "what instructions does this table have?"; instruction 1 reads the new rule, still saved by Matt
proof: none
```

```example
id: legal-review-instruction.change.x.instruction-5
rules: [legal-review-instruction.change.r.an-instruction-it-cannot-find]
case: bad-input
states: []
given:
  - the table has two instructions
when: Grace writes "change instruction 5 to write amounts in euros"
then:
  - nothing changes
  - Clavia says "I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered."
proof: none
```

## 4. Ripple
None: a changed instruction changes no link of another record.

## 5. People part way through
None: an instruction holds nobody part way through anything. A reading already running goes on with the
rule it started with (legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-instruction.change.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.change.k.copy | copy | n/a: a change copies nothing; a template saved earlier keeps the rule as it was |
| legal-review-instruction.change.k.outside | outside | n/a: the change saves inside the app and nothing is sent to anyone |
| legal-review-instruction.change.k.who-may | who-may | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.change.k.server-check | server-check | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.change.k.locked | locked | conv.review-table-chat.r.archived-owner-legal-admins-clavia-still |
| legal-review-instruction.change.k.time | time | n/a: the change is saved at once |
| legal-review-instruction.change.k.empty-input | empty-input | n/a: "change instruction 2" with no new rule is not a change; Clavia asks what it should say (conv.review-table-chat.r.every-choice-uses-the-existing-question-card) |
| legal-review-instruction.change.k.bad-input | bad-input | legal-review-instruction.change.r.an-instruction-it-cannot-find |
| legal-review-instruction.change.k.deleted-link | deleted-link | legal-review-instruction.change.r.an-instruction-it-cannot-find |
| legal-review-instruction.change.k.changed-while-open | changed-while-open | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change |
| legal-review-instruction.change.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.change.k.read-cap | read-cap | n/a: the change reads one table's instructions and columns, at most 100 columns (legal-review-table.r.at-most-100-columns) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-instruction.change.t.changed | screen.bot-turn | Changed instruction 2 to <rule>. + the re-run card | the rule is replaced in place; answers already in the table change only if the person re-runs the columns on the card | legal-review-instruction.change.r.change-by-number-or-by-words | yes |

## 8. Open questions

```question
id: q.legal-review-instruction-change-one-it-cannot-find
blocks: [legal-review-instruction.change.r.an-instruction-it-cannot-find]
ask: A change names an instruction the table does not have. Does Clavia use the same words as for a remove?
options: [yes: I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered. (recommended) | Clavia saves the words as a new instruction instead]
recommended: yes: I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.
default_if_no_answer: yes: I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: yes: I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered., carried into legal-review-instruction.change.r.an-instruction-it-cannot-find
```
