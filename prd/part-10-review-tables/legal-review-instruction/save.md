---
id: legal-review-instruction.save
kind: action
thing: legal-review-instruction
verb: create
title: Save a standing instruction for a table, from its chat
feature: feat.review-table-chat-changes.scope.instructions
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: [legal-review-instruction.f.table, legal-review-instruction.f.number, legal-review-instruction.f.rule, legal-review-instruction.f.made-by, legal-review-instruction.f.made-on]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Save a standing instruction for a table, from its chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-instruction-save.md](../../answers/legal-review-instruction-save.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat, the owner, an Edit person or a Legal Admin writes a standing rule: "from now on",
"going forward" or "for this table", then the rule ("from now on, treat a 12-month cap as standard").
Clavia saves it as the table's next numbered instruction, says so, and asks on a card whether to re-run
the columns the rule affects (legal-review-reading.rerun-after-an-instruction). From then on every
reading follows the table's instructions (conv.review-reading.r.every-reading-follows-the-tables-instructions);
answers already in the table do not change until their column is read again
(legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards). Instructions live in the
chat only; the table screen has no control for them
(legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat). Saving happens at once,
with no card; only the re-run it causes asks first. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-instruction.save.r.owner-edit-and-legal-admin-only · Only the owner, Edit and Legal Admins change instructions
**If** a Review person asks the chat to save, change or remove an instruction, **then the system shall** save nothing and say legal-review-instruction.save.t.not-allowed; the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) have their instruction saved, changed or removed, and the server refuses one from anyone else.

```rule
id: legal-review-instruction.save.r.owner-edit-and-legal-admin-only
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.r.the-server-checks-every-action, conv.review-table-chat.r.someone-asks-something-role-doesnt-allow, legal-review-instruction.save.t.not-allowed]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.save.x.lena-asks-for-an-instruction, legal-review-instruction.save.x.matt-saves-the-cap-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can change its instructions."
```

View has no chat (conv.review-table-chat.r.view-no-chat); on an archived table Clavia says it must be
restored first (conv.review-table-chat.x.archived-restore-it-to-change-it). This rule holds for
legal-review-instruction.change and legal-review-instruction.remove too.

#### legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects · Saved at once, then the re-run card for the columns it affects
**When** the owner, an Edit person or a Legal Admin writes "from now on", "going forward" or "for this table" and a rule, **the system shall** save the rule at once as the table's next instruction, keeping who asked for it and when, say legal-review-instruction.save.t.saved, and then show the card "Re-run the columns this affects?" naming only the columns the rule affects (a date rule: the Date columns; a currency rule: the Currency columns; a rule about our side: every column); a rule that affects no column of the table yet is saved with the message alone, and no card shows.

```rule
id: legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects
ears: event
uses: [legal-review-instruction.f.rule, legal-review-instruction.f.number, legal-review-instruction.f.made-by, legal-review-instruction.f.made-on, legal-review-column.f.answer-type, legal-review-reading.rerun-after-an-instruction, kind.review-table-card.rerun-the-columns-this-affects, kind.review-chat-change.instructions, legal-review-instruction.save.t.saved]
cases: [lands-where, numeric-range]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.save.x.matt-saves-the-cap-rule, legal-review-instruction.save.x.a-date-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it."
  - pm:request-2026-11-30-review-tables.md "Clavia picks only the columns the rule affects (a date rule: Date columns; a currency rule: Currency columns; a rule about our side: every column)."
  - pm:request-2026-11-30-review-tables.md "At once; the re-run they cause asks first"
  - pm:request-2026-11-30-review-tables.md "Show who and when (Rec.)"
```

Who saved it gives that person no right of their own over it
(legal-review-instruction.r.the-maker-has-no-rights-of-their-own). A rule that affects no column of the
table is saved with the message alone and no card, since there is nothing to re-run: the PM's answer to
q.legal-review-instruction-a-rule-that-affects-no-column (group 3).

#### legal-review-instruction.save.r.a-rule-it-cannot-follow · A rule about who may do what, or about verifying
**If** the rule would change who may do what, or make Clavia verify answers (legal-review-instruction.r.what-an-instruction-can-change), **then the system shall** save nothing and say legal-review-instruction.save.t.cant-save-that.

```rule
id: legal-review-instruction.save.r.a-rule-it-cannot-follow
ears: unwanted
uses: [legal-review-instruction.r.what-an-instruction-can-change, conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes, legal-review-table.share, legal-review-answer.verify, legal-review-instruction.save.t.cant-save-that]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.save.x.verify-them-yourself, legal-review-instruction.save.x.matt-saves-the-cap-rule]
sources:
  - pm:request-2026-11-30-review-tables.md "It can't change who may do what, or make Clavia verify."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

Its words are ours, after the request's own line on what an instruction can't do: the PM's answer to
q.legal-review-instruction-a-rule-it-cannot-follow (group 1).

## 3. Examples

```example
id: legal-review-instruction.save.x.matt-saves-the-cap-rule
rules: [legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects, legal-review-instruction.save.r.owner-edit-and-legal-admin-only, legal-review-instruction.save.r.a-rule-it-cannot-follow]
case: happy path
states: []
given:
  - Supplier renewals has no instructions, and the columns Liability cap, Cap amount and Renewal date; Matt has Edit
when: Matt writes "from now on, treat a 12-month cap as standard; mark anything lower Needs review"
then:
  - Clavia says "Saved as an instruction for this table: treat a 12-month cap as standard; mark anything lower Needs review. New columns, and columns read again, will follow it."
  - the card "Re-run the columns this affects?" names Liability cap and Cap amount, not Renewal date, with Re-run 2 columns and Not now
  - read back: Grace asks the chat "what instructions does this table have?"; it lists the rule as instruction 1
proof: none
```

```example
id: legal-review-instruction.save.x.a-date-rule
rules: [legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects]
case: happy path
states: []
given:
  - the table has the Date columns Renewal date and Notice deadline, and one instruction already
when: Grace writes "for this table, write dates as 30/06/2027"
then:
  - the rule is saved as instruction 2
  - the card names Renewal date and Notice deadline: "Renewal date and Notice deadline would be read again. Verified and edited answers that read differently will wait for you to accept or reject."
proof: none
```

```example
id: legal-review-instruction.save.x.lena-asks-for-an-instruction
rules: [legal-review-instruction.save.r.owner-edit-and-legal-admin-only, legal-review-instruction.change.r.change-by-number-or-by-words, legal-review-instruction.remove.r.answers-already-in-the-table-dont-change]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals
when: Lena writes "from now on, treat 60 days' notice as standard"
then:
  - nothing is saved and no card shows
  - Clavia says "Only people who can edit this table can change its instructions."
proof: none
```

```example
id: legal-review-instruction.save.x.verify-them-yourself
rules: [legal-review-instruction.save.r.a-rule-it-cannot-follow]
case: bad-input
states: []
given:
  - Grace owns Supplier renewals
when: Grace writes "from now on, verify every answer you are sure of"
then:
  - nothing is saved; Clavia says I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer.
proof: none
```

## 4. Ripple
None: a saved instruction changes no link of another record; it stores its table's id as it is made
(legal-review-instruction.l.table).

## 5. People part way through
None: an instruction holds nobody part way through anything. A reading already running goes on with the
instructions it started with; the next reading follows the new one
(legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-instruction.save.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.save.k.copy | copy | n/a: an instruction is copied only with its table (legal-review-table.duplicate) or into a template (legal-review-template.create) |
| legal-review-instruction.save.k.outside | outside | n/a: the instruction saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-instruction.save.k.who-may | who-may | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.save.k.server-check | server-check | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.save.k.locked | locked | conv.review-table-chat.r.archived-owner-legal-admins-clavia-still |
| legal-review-instruction.save.k.time | time | n/a: the instruction is saved at once and holds until it is changed or removed; nothing waits on a clock |
| legal-review-instruction.save.k.empty-input | empty-input | n/a: "from now on" with no rule after it is not a save; Clavia reads the message as another kind (kinds-review-table-message) |
| legal-review-instruction.save.k.bad-input | bad-input | legal-review-instruction.save.r.a-rule-it-cannot-follow |
| legal-review-instruction.save.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-instruction.save.k.read-cap | read-cap | n/a: the save reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns), to name the ones the rule affects |
| legal-review-instruction.save.k.numeric-range | numeric-range | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change |
| legal-review-instruction.save.k.lands-where | lands-where | n/a: an instruction goes on the table open beside the chat, the only place it can go (conv.review-table-chat.r.beside-table-clavia-acts-asker-role) |
| legal-review-instruction.save.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-instruction.save.k.lost-answer | lost-answer | chat-turn.r.a-failed-step-offers-try-again |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-instruction.save.t.saved | screen.bot-turn | Saved as an instruction for this table: <rule>. New columns, and columns read again, will follow it. | the rule is saved; answers already in the table stay as they are until their column is read again, which the card after it offers | legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects | yes |
| legal-review-instruction.save.t.cant-save-that | screen.bot-turn | I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer. | nothing is saved; roles are changed with Share, and answers are verified by a person | legal-review-instruction.save.r.a-rule-it-cannot-follow | yes |
| legal-review-instruction.save.t.not-allowed | screen.bot-turn | Only people who can edit this table can change its instructions. | nothing is saved, changed or removed | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | yes |

## 8. Open questions

```question
id: q.legal-review-instruction-a-rule-it-cannot-follow
blocks: [legal-review-instruction.save.r.a-rule-it-cannot-follow]
ask: Someone asks for an instruction that would change who may do what, or make Clavia verify ("from now on, verify the ones you are sure of"). What does Clavia say?
options: [it saves nothing and says: I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer (recommended) | it saves the parts it can follow and says which part it left out]
recommended: it saves nothing and says: I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer
default_if_no_answer: it saves nothing and says: I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: it saves nothing and says: I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer, carried into legal-review-instruction.save.r.a-rule-it-cannot-follow
```

```question
id: q.legal-review-instruction-a-rule-that-affects-no-column
blocks: [legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects]
ask: An instruction affects no column the table has yet (a currency rule in a table with no Currency column). Is the re-run card shown?
options: [no: the instruction is saved and the message alone shows, since there is nothing to re-run (recommended) | yes: the card shows and says no column would be read again]
recommended: no: the instruction is saved and the message alone shows, since there is nothing to re-run
default_if_no_answer: no: the instruction is saved and the message alone shows, since there is nothing to re-run
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: no: the instruction is saved and the message alone shows, since there is nothing to re-run, carried into legal-review-instruction.save.r.saves-and-offers-to-rerun-the-columns-it-affects
```
