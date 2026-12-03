---
id: legal-review-instruction
kind: thing
title: Review table instruction
part: part-10-review-tables
features: [feat.review-table-chat-changes, feat.review-table-columns]
stored_as: "planned: legal_review_instruction, one record per instruction of a table (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)"
parent: none
held_by: [legal-review-template]
runs: no
status: draft
old_ids: []
---

# Review table instruction

## 1. What it is
A standing rule for one review table, set in its chat ("from now on, treat a 12-month cap as standard"). Every
reading after it follows the table's instructions; answers already in the table don't change until their column is
read again. Instructions are saved, listed, changed and removed only in the chat, by number or by their words
(legal-review-instruction.save, legal-review-instruction.change, legal-review-instruction.remove;
legal-review-chat.list-instructions lists them); the table screen has no control for them
(legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat).

A review-table template holds no instructions: Save as template keeps only the table's columns, and a table made
from a template starts with none of the first table's instructions (dec.2026-11-30.a-review-template-holds-only-its-columns). A duplicated table keeps its own
copy of them (legal-review-table.duplicate.r.what-is-copied-and-what-is-not). Nothing of it is built.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-instruction.f.table | table | planned `instruction_table` | id | yes | no | legal-review-instruction.l.table | the table the rule stands for. Written once by legal-review-instruction.save, or by legal-review-table.duplicate and the table starts that copy a template's instructions | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |
| legal-review-instruction.f.number | number | planned `instruction_number` | number | yes | no | n/a: a place in the list, not an id | the instruction's number in the table's list, by which a person changes or removes it (instruction 2). Set by legal-review-instruction.save; after a remove the list is numbered again, so it always reads 1, 2, 3 (legal-review-instruction.remove.r.answers-already-in-the-table-dont-change) | pm:request-2026-11-30-review-tables.md "change instruction 2 to …" |
| legal-review-instruction.f.rule | rule | planned `instruction_rule` | text | yes | no | n/a: words, not an id | the rule in the words Clavia saved it in. Written by legal-review-instruction.save and legal-review-instruction.change. What it may say is legal-review-instruction.r.what-an-instruction-can-change. Not marked personal: it is a rule about how contracts are read | pm:request-2026-11-30-review-tables.md "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it." |
| legal-review-instruction.f.made-by | saved by | planned `instruction_made_by` | id | yes | yes | legal-review-instruction.l.made-by | who asked for the instruction. Written once by legal-review-instruction.save. Marked personal: it names a person. It gives that person no right of their own (legal-review-instruction.r.the-maker-has-no-rights-of-their-own). Read by legal-review-chat.list-instructions, which says who saved each instruction and when; a copy in a duplicate or a template keeps it | pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: " |
| legal-review-instruction.f.made-on | saved on | planned `instruction_made_on` | date | yes | no | n/a: a timestamp, not an id | when the instruction was saved. Written once by legal-review-instruction.save; legal-review-instruction.change leaves it. Read by legal-review-chat.list-instructions; a copy in a duplicate or a template keeps it | pm:request-2026-11-30-review-tables.md "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it." |

## 3. States
None: an instruction is either on the table or removed (legal-review-instruction.remove takes it off); it has no state between.

## 4. Part-way states
None: an instruction holds nobody part way through anything.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-instruction.l.table | legal-review-table | planned table id on the instruction | one | nothing | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | keep legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | n/a: tables are never merged | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| legal-review-instruction.l.made-by | n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records) | planned saver's user id | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | copy legal-review-chat.list-instructions.r.lists-them-numbered | pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: " |

No field of an instruction is JSON, and no inventory row names one, since no code makes one.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Change one of a table's instructions, from its chat](../../answers/legal-review-instruction-change.md), [Remove one of a table's instructions, from its chat](../../answers/legal-review-instruction-remove.md), [Save a standing instruction for a table, from its chat](../../answers/legal-review-instruction-save.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-table.archive (Archive a review table) | legal-review-instruction.l.table | keep | Nothing changes an archived table until it is restored | legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-instruction.l.table | cascade | What else goes with a deleted table | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.archive (Archive a review table) | legal-review-instruction.l.table | keep | every instruction stays, and none can be changed while the table is archived | legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-instruction.l.table | cascade | the table's instructions go at once and for good; a template saved from it never held them (dec.2026-11-30.a-review-template-holds-only-its-columns) | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-instruction.l.table | copy | each instruction becomes an instruction of the copy, with the same number and words, so "instruction 2" names the same rule in both | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | [open](../../answers/legal-review-table-duplicate.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.instructions`) | legal-review-instruction.change | [open](../../answers/legal-review-instruction-change.md) |
| the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.instruction`) | legal-review-instruction.change | [open](../../answers/legal-review-instruction-change.md) |
| the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.instructions`) | legal-review-instruction.remove | [open](../../answers/legal-review-instruction-remove.md) |
| the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.instruction`) | legal-review-instruction.remove | [open](../../answers/legal-review-instruction-remove.md) |
| the Instructions (save, change, remove): at once; the re-run they cause asks first kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.instructions`) | legal-review-instruction.save | [open](../../answers/legal-review-instruction-save.md) |
| the 7. Instructions: from now on…, list, change, remove kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.instruction`) | legal-review-instruction.save | [open](../../answers/legal-review-instruction-save.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may change instructions is legal-review-table.c.may-change-columns, on the table.

## 9. Always-true rules

#### legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat · Instructions live in the chat only
**The system shall** let people save, list, change and remove a table's instructions only in its chat, and shall show no control for them on the table screen.

```rule
id: legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat
ears: ubiquitous
uses: [legal-review-instruction.f.rule, legal-review-table.c.may-change-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.x.a-twelve-month-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "are set, listed, changed and removed only in the chat (B9.2). There is no control for them on the table screen."
  - pm:request-2026-11-30-review-tables.md "D9 Instructions through chat only; apply to columns added or re-run afterwards; Clavia offers to re-run affected columns; listed/changed/removed by chat."
```
#### legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards · Instructions apply to what is read afterwards
**The system shall** apply a table's instructions to every column added or re-run after they are saved, and leave the answers already in the table as they are until their column is read again; after a save or a change Clavia offers to re-run the columns the rule affects (legal-review-reading.rerun-after-an-instruction).

```rule
id: legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards
ears: ubiquitous
uses: [legal-review-instruction.f.rule, legal-review-instruction.f.made-on]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.x.a-twelve-month-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "They apply to columns added or re-run afterwards. Clavia offers to re-run the columns they affect."
  - pm:request-2026-11-30-review-tables.md "Answers already in the table don’t change."
```
#### legal-review-instruction.r.what-an-instruction-can-change · What an instruction can change
**The system shall** let an instruction change how answers are written (date format, currency, units, length), what Clavia treats as standard or marks for review, which side we are on, and what to look in first; and shall never let one change who may do what, or make Clavia verify.

```rule
id: legal-review-instruction.r.what-an-instruction-can-change
ears: ubiquitous
uses: [legal-review-instruction.f.rule]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.x.a-twelve-month-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "**What an instruction can change:** how answers are written (date format, currency, units, length), what Clavia should treat as standard or flag for review ("
  - pm:request-2026-11-30-review-tables.md "which side we are on, what to look in first ("
  - pm:request-2026-11-30-review-tables.md "It can't change who may do what, or make Clavia verify."
```
#### legal-review-instruction.r.the-maker-has-no-rights-of-their-own · Who saved an instruction has no rights of their own
**The system shall** let the owner, Edit people and Legal Admins change or remove any instruction of the table, whoever saved it, and give the person who saved it no other right over it (legal-review-table.c.may-change-columns).

```rule
id: legal-review-instruction.r.the-maker-has-no-rights-of-their-own
ears: ubiquitous
uses: [legal-review-instruction.f.made-by, legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-instruction.x.a-twelve-month-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. Others: "
```

This is the who-may rule of legal-review-instruction.f.made-by: B9.2 names the roles that change instructions and gives the person who saved one no part.
```example
id: legal-review-instruction.x.a-twelve-month-cap
rules: [legal-review-instruction.r.set-listed-changed-and-removed-only-in-the-chat, legal-review-instruction.r.they-apply-to-columns-added-or-rerun-afterwards, legal-review-instruction.r.what-an-instruction-can-change, legal-review-instruction.r.the-maker-has-no-rights-of-their-own]
case: who-may
states: []
given:
  - Supplier renewals has a Liability cap column read for 59 agreements
  - Matt (Edit) writes in the chat: from now on, treat a 12-month cap as standard; mark anything lower Needs review
when: Clavia saves it as instruction 1; Grace (owner) later writes change instruction 1 to treat an 18-month cap as standard; Lena (Review) asks to remove it
then:
  - the table screen shows no instruction anywhere; the 59 Liability cap answers stay as they were until the column is re-run
  - Grace's change is saved although Matt saved the rule
  - Lena is told only people who can edit this table can change its instructions
  - a rule saying who may verify, or telling Clavia to verify, is never saved as an instruction
proof: none
```
## 10. Actions
rt-column-writer writes these three pages in wave 2, from the request alone and marked `ours: no-code-yet`. Listing is a chat reply (legal-review-chat.list-instructions).

| verb | action | source |
|---|---|---|
| create | legal-review-instruction.save | pm:request-2026-11-30-review-tables.md "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it." |
| update | legal-review-instruction.change | pm:request-2026-11-30-review-tables.md "change instruction 2 to …" |
| delete | legal-review-instruction.remove | pm:request-2026-11-30-review-tables.md "Answers already in the table don’t change." |
| archive | n/a: an instruction has no archive; an archived table keeps its instructions read only | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |
| restore | n/a: nothing archives an instruction, so nothing restores it | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |
| move | n/a: an instruction belongs to its one table | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |
| copy | n/a: an instruction has no copy action of its own; a duplicated table gets its own copy of the table's instructions (legal-review-table.duplicate), and a template gets none (dec.2026-11-30.a-review-template-holds-only-its-columns) | pm:request-2026-11-30-review-tables.md "Template save only carries the question" |
| merge | n/a: instructions are never merged | pm:request-2026-11-30-review-tables.md "its **instructions** (standing rules set in the chat, 15.9)" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-instruction.history.none | n/a: the request names no history line for an instruction; saving, changing and removing one shows only in the chat's messages, which are part-1's (chat-thread.f.messages) | n/a: no record is written | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-30-review-tables.md "Saved as an instruction for this table: **<rule>**. New columns, and columns read again, will follow it." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-instruction.keep.with-its-table | An instruction is kept until it is removed (legal-review-instruction.remove) or its table is deleted; archiving the table keeps it. Its one personal field, legal-review-instruction.f.made-by, goes with it. A table's delete erases its instructions with it, at once and for good (legal-review-table.delete.r.what-else-goes-with-the-table) | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "Answers already in the table don’t change." |

## 13. Conflicts
None: the request and the decisions log agree on instructions.

## 14. Open questions

```question
id: q.legal-review-instruction-numbers-after-a-remove
blocks: [legal-review-instruction.f.number]
ask: A table has three instructions and instruction 2 is removed. What is the old instruction 3 called after that?
options: [instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3 (recommended) | instruction 3: a number is never reused]
recommended: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3
default_if_no_answer: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Renumbered to 2 (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: instruction 2: the list is counted again after a remove, so it always reads 1, 2, 3, carried into legal-review-instruction.change.r.change-by-number-or-by-words, legal-review-instruction.remove.r.answers-already-in-the-table-dont-change, legal-review-instruction.f.number
```
```question
id: q.legal-review-instruction-who-reads-who-saved-it
blocks: [legal-review-instruction.f.made-by, legal-review-instruction.f.made-on, legal-review-instruction.l.made-by]
ask: Is who saved an instruction, and when, shown anywhere (the chat's list of instructions, a template's instructions)? And does a copy keep it?
options: [the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them (recommended) | kept for the record only: the list shows the rules alone, and a copy names the person who made the copy]
recommended: the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them
default_if_no_answer: the chat's list says who saved each one and when; a copy in a duplicate or a template keeps them
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Show who and when (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option, asked a second time after he asked what the chat's list was; the chat's list of instructions says who saved each one and when, and a copy in a duplicate or a template keeps them; carried into legal-review-chat.list-instructions.r.lists-them-numbered. Since dec.2026-11-30.a-review-template-holds-only-its-columns, a template holds no instructions, so the template half no longer applies; a duplicate still keeps them
```
