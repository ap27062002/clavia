---
id: legal-review-column.change-from-chat
kind: action
thing: legal-review-column
verb: update
title: Rename, move, remove or change a column by asking the chat
feature: feat.review-table-chat-changes.scope.column-changes
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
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

# Rename, move, remove or change a column by asking the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-change-from-chat.md](../../answers/legal-review-column-change-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat, the owner, an Edit person or a Legal Admin asks Clavia to rename a column, move it,
remove it, or change its prompt or type. Clavia finds the column by its name, then hands the change to
the action that makes it: legal-review-column.rename, legal-review-column.move,
legal-review-column.remove or legal-review-column.edit. A rename and a move are done at once; a remove
and a change of prompt or type ask first on a confirm card (kind.review-table-card.confirm-card), as
every change that removes something or changes answers does
(kind.review-chat-change.removes, kind.review-chat-change.changes-answers). Re-running a column by chat
is legal-review-reading.rerun-from-chat, and hiding one is legal-review-view.change-from-chat. Nothing
of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat · Only the owner, Edit and Legal Admins change columns by chat
**If** a Review person asks the chat to rename, move, remove or change a column, **then the system shall** change nothing and say legal-review-column.add-from-chat.t.not-allowed, naming the owner; for the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) the change goes ahead as below.

```rule
id: legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat
ears: unwanted
uses: [legal-review-table.c.may-change-columns, conv.review-table-chat.r.someone-asks-something-role-doesnt-allow, legal-review-column.add-from-chat.t.not-allowed]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.lena-asks-to-remove, legal-review-column.change-from-chat.x.grace-renames-the-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "### B6.6 Column changes by chat"
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can change its columns. <Owner> or someone with Edit can."
```

#### legal-review-column.change-from-chat.r.rename-rename-column-new-call-new · Rename by chat
**When** a person writes "rename <column> to <new>", or "call it <new>" for the last column Clavia added, **the system shall** rename it (legal-review-column.rename), its mentions with it, and say legal-review-column.change-from-chat.t.renamed; **if** it cannot tell which column, it shall ask legal-review-column.change-from-chat.t.which-column-to-rename and change nothing.

```rule
id: legal-review-column.change-from-chat.r.rename-rename-column-new-call-new
ears: event
uses: [legal-review-column.rename, legal-review-column.rename.r.renaming-renames-the-mention, legal-review-column.change-from-chat.t.renamed, legal-review-column.change-from-chat.t.which-column-to-rename]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.grace-renames-the-deadline, legal-review-column.change-from-chat.x.rename-what]
sources:
  - pm:request-2026-11-30-review-tables.md "(the last column Clavia added) → "
  - pm:request-2026-11-30-review-tables.md "Mentions follow (A15.7). Unknown: "
  - pm:request-2026-11-30-review-tables.md "Which column should I rename? Say, for example, “rename Notice deadline to Exit date”."
```

#### legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card · Remove by chat asks on a confirm card
**When** a person writes "remove <column>" or "delete <column>", **the system shall** ask on the confirm card legal-review-column.change-from-chat.t.remove-card, with the mention note when other columns mention it, and **Remove column** and **Cancel**; on Remove column it removes the column (legal-review-column.remove) and says legal-review-column.change-from-chat.t.removed with Undo, whose message is legal-review-column.change-from-chat.t.back-in-the-table.

```rule
id: legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card
ears: event
uses: [kind.review-table-card.confirm-card, kind.review-chat-change.removes, legal-review-column.remove, legal-review-column.remove.r.a-mention-becomes-plain-text, legal-review-table.r.undo-stays-10-seconds, legal-review-column.change-from-chat.t.remove-card, legal-review-column.change-from-chat.t.removed, legal-review-column.change-from-chat.t.back-in-the-table]
cases: [confirm-first, time]
states: []
status: decided
decision: dec.2026-12-02.removing-by-chat-still-asks-first
questions: []
examples: [legal-review-column.change-from-chat.x.matt-removes-audit-rights]
sources:
  - pm:request-2026-11-30-review-tables.md "→ the confirm card "
  - pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included."
  - pm:request-2026-11-30-review-tables.md "(Fixes the prototype, which removed without asking.)"
  - pm:request-2026-12-02-review-tables-new-design.md "asking Clavia in chat to remove rows or delete a column still shows a confirm card first. Only the on-screen Remove from table and Delete column act at once with Undo."
```

#### legal-review-column.change-from-chat.r.move-move-column-after-other-start · Move by chat
**When** a person writes "move <column> after <other>" or "move <column> to the start", **the system shall** move it there at once (legal-review-column.move) and say legal-review-column.change-from-chat.t.moved with Undo, which puts it back where it was.

```rule
id: legal-review-column.change-from-chat.r.move-move-column-after-other-start
ears: event
uses: [legal-review-column.move, legal-review-table.r.undo-stays-10-seconds, legal-review-column.change-from-chat.t.moved]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.move-the-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Move:** "
  - pm:request-2026-11-30-review-tables.md "Moved <Column> after <Other>."
```

#### legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period · Change a prompt or type, on the confirm card
**When** a person asks to change a column's prompt or type ("change the notice period column to a number", "make the cap column ask for the amount in dollars"), **the system shall** show the new prompt and type on the confirm card legal-review-column.change-from-chat.t.change-card, with **Save and re-run** and **Cancel**, adding the verified-answers line when the column has verified answers; on Save and re-run it saves them and re-runs the column (legal-review-column.edit).

```rule
id: legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period
ears: event
uses: [kind.review-table-card.confirm-card, kind.review-chat-change.changes-answers, legal-review-column.edit, legal-review-column.edit.r.unticked-re-run-reads-every-answer, legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said, legal-review-column.change-from-chat.t.change-card]
cases: [confirm-first]
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.notice-period-to-a-number]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Change a prompt or type:** "
  - pm:request-2026-11-30-review-tables.md "Clavia shows the new prompt and type on the confirm card "
  - pm:request-2026-11-30-review-tables.md "Verified answers that read differently will wait for you. Say “and re-read the verified ones” to replace them."
```

Said with "and re-read the verified ones", the re-run replaces the verified answers outright, after the
card says so (legal-review-reading.rerun-from-chat.r.re-read-verified-ones-too-said,
legal-review-column.edit.r.ticked-verified-answers-read-again-replaced).

#### legal-review-column.change-from-chat.r.a-new-mention-on-the-confirm-card · A rewritten prompt with a new mention, on the confirm card
**When** a person asks to change how a column that depends on others is worked out ("work the deadline out from the end date instead"), **the system shall** rewrite its prompt with the new @mention and show it on the confirm card of a prompt change, as the rule before says.

```rule
id: legal-review-column.change-from-chat.r.a-new-mention-on-the-confirm-card
ears: event
uses: [legal-review-column.f.mentions, legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period, legal-review-column.add-from-chat.r.column-clavia-makes-depends-others-deadline]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.from-the-end-date]
sources:
  - pm:request-2026-11-30-review-tables.md "it rewrites the prompt with the new mention, on the confirm card (B6.6 Change a prompt)."
```

#### legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called · A column name the table does not have
**If** the column named is not in the table, by name or by prompt, **then the system shall** change nothing and say legal-review-column.change-from-chat.t.cant-find-a-column.

```rule
id: legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called
ears: unwanted
uses: [legal-review-column.f.name, legal-review-column.change-from-chat.t.cant-find-a-column]
cases: [bad-input, deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.no-such-column, legal-review-column.change-from-chat.x.grace-renames-the-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "- Unknown column: "
  - pm:request-2026-11-30-review-tables.md "I can’t find a column called “<words>”."
```

#### legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed · A confirm card is checked again when pressed
**If** a confirm card to remove or change a column is pressed after someone else changed or removed that column, **then the system shall** check the column again: a removed column changes nothing and says legal-review-column.change-from-chat.t.cant-find-a-column, and a changed one shows the card again with the column as it now is, to press again or cancel.

```rule
id: legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed
ears: unwanted
uses: [kind.review-table-card.confirm-card, legal-review-column.f.name, legal-review-column.change-from-chat.t.cant-find-a-column]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.change-from-chat.x.a-stale-remove-card]
sources:
  - pm:request-2026-11-30-review-tables.md "I can’t find a column called “<words>”."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

It answers q.legal-review-column-a-confirm-card-gone-stale (group 2): an act is checked again when it lands.

## 3. Examples

```example
id: legal-review-column.change-from-chat.x.a-stale-remove-card
rules: [legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed]
case: changed-while-open
states: []
given:
  - Matt asked the chat to remove Audit rights, and the confirm card waits in the shared chat
when: Grace removes Audit rights from its column menu, then Matt presses Remove column on the card
then:
  - nothing else is removed, and Clavia says I can’t find a column called “Audit rights”.
  - read back: Matt reloads; the table has no Audit rights column and no other column is gone
proof: none
```

```example
id: legal-review-column.change-from-chat.x.grace-renames-the-deadline
rules: [legal-review-column.change-from-chat.r.rename-rename-column-new-call-new, legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat, legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called]
case: happy path
states: []
given:
  - the table has Notice deadline, mentioned by no other column
when: Grace writes "rename Notice deadline to Exit date"
then:
  - Clavia says "Renamed Notice deadline to Exit date."
  - read back: Matt reloads the table; the header reads Exit date
proof: none
```

```example
id: legal-review-column.change-from-chat.x.rename-what
rules: [legal-review-column.change-from-chat.r.rename-rename-column-new-call-new]
case: empty-input
states: []
given:
  - Clavia has added no column in this chat yet
when: Grace writes "call it Exit date"
then:
  - nothing is renamed
  - Clavia asks "Which column should I rename? Say, for example, “rename Notice deadline to Exit date”."
proof: none
```

```example
id: legal-review-column.change-from-chat.x.lena-asks-to-remove
rules: [legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals, owned by Grace Lee
when: Lena writes "remove the audit rights column"
then:
  - no card shows and nothing changes
  - Clavia says "Only people who can edit this table can change its columns. Grace Lee or someone with Edit can."
proof: none
```

```example
id: legal-review-column.change-from-chat.x.matt-removes-audit-rights
rules: [legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card]
case: confirm-first
states: []
given:
  - Audit rights has 54 answers
when: Matt writes "delete audit rights", presses Remove column on the card, then Undo
then:
  - the card read "Remove Audit rights?" and "This removes the column and its 54 answers from this table, verified ones included."
  - after Remove column Clavia says "Removed Audit rights and its 54 answers." with Undo; after Undo it says "Audit rights is back in the table, with its 54 answers."
  - read back: Grace reloads the table; Audit rights is there with its 54 answers
proof: none
```

```example
id: legal-review-column.change-from-chat.x.move-the-deadline
rules: [legal-review-column.change-from-chat.r.move-move-column-after-other-start]
case: happy path
states: []
given:
  - the columns read Renewal date, Notice period, Governing law, Notice deadline
when: Grace writes "move notice deadline after notice period"
then:
  - Clavia says "Moved Notice deadline after Notice period." with Undo, and the columns read Renewal date, Notice period, Notice deadline, Governing law
  - read back: Matt reloads the table; he sees the new order
proof: none
```

```example
id: legal-review-column.change-from-chat.x.notice-period-to-a-number
rules: [legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period]
case: confirm-first
states: [legal-review-answer.s.verified]
given:
  - Notice period is Free text with 6 verified answers
when: Grace writes "change the notice period column to a number" and presses Save and re-run on the card
then:
  - the card read "Change Notice period?" with the new prompt and Answer type: Number, and "Verified answers that read differently will wait for you. Say “and re-read the verified ones” to replace them."
  - Notice period is saved as Number and re-run; a verified answer that reads differently waits for Accept or Reject
  - read back: Grace opens Edit question on Notice period; its type is Number
proof: none
```

```example
id: legal-review-column.change-from-chat.x.from-the-end-date
rules: [legal-review-column.change-from-chat.r.a-new-mention-on-the-confirm-card]
case: happy path
states: []
given:
  - Notice deadline's prompt mentions @Renewal date and @Notice period, and the table has End date
when: Grace writes "work the deadline out from the end date instead"
then:
  - the confirm card "Change Notice deadline?" shows the prompt rewritten with @End date in place of @Renewal date
  - read back: after Save and re-run, Grace opens Edit question on Notice deadline; its prompt mentions @End date and no longer @Renewal date
proof: none
```

```example
id: legal-review-column.change-from-chat.x.no-such-column
rules: [legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called]
case: bad-input
states: []
given:
  - the table has no column about insurance
when: Grace writes "remove the insurance column"
then:
  - no card shows and nothing changes
  - Clavia says "I can’t find a column called “insurance”."
proof: none
```

## 4. Ripple
None: the change is made by the action it hands to, whose page holds the ripple
(legal-review-column.rename, legal-review-column.move, legal-review-column.remove, legal-review-column.edit).

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what a change does to a reading is the ripple row of the action it hands to.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.change-from-chat.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.change-from-chat.k.copy | copy | n/a: a change by chat copies nothing |
| legal-review-column.change-from-chat.k.outside | outside | n/a: the change saves inside the app and nothing is sent to anyone; the words go only to Clavia's model (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.change-from-chat.k.who-may | who-may | legal-review-column.change-from-chat.r.only-who-may-change-columns-by-chat |
| legal-review-column.change-from-chat.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.change-from-chat.k.locked | locked | conv.review-table-chat.r.archived-owner-legal-admins-clavia-still |
| legal-review-column.change-from-chat.k.time | time | legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card |
| legal-review-column.change-from-chat.k.empty-input | empty-input | legal-review-column.change-from-chat.r.rename-rename-column-new-call-new |
| legal-review-column.change-from-chat.k.bad-input | bad-input | legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called |
| legal-review-column.change-from-chat.k.deleted-link | deleted-link | legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called |
| legal-review-column.change-from-chat.k.changed-while-open | changed-while-open | legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed |
| legal-review-column.change-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-column.change-from-chat.k.read-cap | read-cap | n/a: Clavia reads one table's columns to find the one named, at most 100 (legal-review-table.r.at-most-100-columns) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.change-from-chat.t.renamed | screen.bot-turn | Renamed <Column> to <New>. | the column is renamed and every mention of it reads the new name; no answer is read again | legal-review-column.change-from-chat.r.rename-rename-column-new-call-new | yes |
| legal-review-column.change-from-chat.t.which-column-to-rename | screen.bot-turn | Which column should I rename? Say, for example, “rename Notice deadline to Exit date”. | nothing is renamed until the person names the column | legal-review-column.change-from-chat.r.rename-rename-column-new-call-new | yes |
| legal-review-column.change-from-chat.t.remove-card | screen.question-card.option | Remove <Column>? — This removes the column and its N answers from this table, verified ones included. (+ the mention note) — Remove column · Cancel | Cancel changes nothing; Remove column removes the column and its answers | legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card | yes |
| legal-review-column.change-from-chat.t.removed | screen.bot-turn | Removed <Column> and its N answers. + Undo | the column and its answers are gone; Undo within 10 seconds puts them back | legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card | yes |
| legal-review-column.change-from-chat.t.back-in-the-table | screen.bot-turn | <Column> is back in the table, with its N answers. | Undo put the column back with its answers (legal-review-column.remove.r.undo-puts-the-column-back) | legal-review-column.change-from-chat.r.remove-remove-delete-column-confirm-card | yes |
| legal-review-column.change-from-chat.t.moved | screen.bot-turn | Moved <Column> after <Other>. + Undo | the order changes for everyone; Undo puts the column back where it was | legal-review-column.change-from-chat.r.move-move-column-after-other-start | yes |
| legal-review-column.change-from-chat.t.change-card | screen.question-card.option | Change <Column>? — Prompt: … · Answer type: … (+ Verified answers that read differently will wait for you. Say “and re-read the verified ones” to replace them.) — Save and re-run · Cancel | Save and re-run saves the prompt and type and reads the column again | legal-review-column.change-from-chat.r.change-prompt-type-change-notice-period | yes |
| legal-review-column.change-from-chat.t.cant-find-a-column | screen.bot-turn | I can’t find a column called “<words>”. | nothing changes | legal-review-column.change-from-chat.r.unknown-column-cant-find-column-called | yes |

## 8. Open questions

```question
id: q.legal-review-column-a-confirm-card-gone-stale
blocks: [legal-review-column.change-from-chat.k.changed-while-open]
ask: A confirm card to remove or change a column waits in the shared chat, and someone changes or removes that column another way before it is pressed. What does the card do?
options: [it is checked again when pressed: a removed column gives I can’t find a column called “<name>”, and a changed one shows the card again with the column as it now is (recommended) | it acts on the column as it now is, with no new card]
recommended: it is checked again when pressed: a removed column gives I can’t find a column called “<name>”, and a changed one shows the card again with the column as it now is
default_if_no_answer: it is checked again when pressed: a removed column gives I can’t find a column called “<name>”, and a changed one shows the card again with the column as it now is
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it is checked again when pressed: a removed column gives I can’t find a column called “<name>”, and a changed one shows the card again with the column as it now is, carried into legal-review-column.change-from-chat.r.a-confirm-card-is-checked-again-when-pressed (new), legal-review-column.change-from-chat.k.changed-while-open
```
