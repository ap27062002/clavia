---
id: legal-review-column.remove
kind: action
thing: legal-review-column
verb: delete
title: Remove a column and its answers, after asking
feature: feat.review-table-columns.scope.remove
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-remove-column-dialog.remove]
started_by: [legal-review-column.change-from-chat]
touches: [legal-review-answer.l.column, legal-review-reading.l.columns, legal-review-column.l.mentions, legal-review-view.l.width-columns, legal-review-view.l.hidden-columns, legal-review-view.l.sort-column, legal-review-view.l.filter-columns]
writes_fields: [legal-review-column.f.mentions, legal-review-column.f.prompt, legal-review-column.f.position, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Remove a column and its answers, after asking

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-remove.md](../../answers/legal-review-column-remove.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Remove** on a column's menu, for the owner, Edit people and Legal Admins, opens a dialog that says what
goes: the column and all its answers in this table, verified ones included; the documents are not
changed. When other columns mention it, the dialog names them: their answers stay, and the mention
becomes plain text. **Remove column** removes it, and the message "<name> removed." comes with Undo for
10 seconds, which puts the column back with its answers. Asked in the chat, Clavia asks with a confirm
card first (legal-review-column.change-from-chat). Remove on a column still in preview takes the preview
instead (legal-review-column.discard-preview). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.remove.r.asks-first-and-says-what-goes · Remove asks first and says what goes
**When** the owner, an Edit person or a Legal Admin picks **Remove** on a column's menu, **the system shall** ask legal-review-column.remove.t.remove-ask, with **Cancel** and **Remove column**; Cancel changes nothing, and Remove column takes the column and all its answers, verified ones included, out of the table, leaves the documents as they are, and shows legal-review-column.remove.t.removed.

```rule
id: legal-review-column.remove.r.asks-first-and-says-what-goes
ears: event
uses: [legal-review-table.c.may-change-columns, legal-review-answer.l.column, legal-review-column.remove.t.remove-ask, legal-review-column.remove.t.removed]
cases: [confirm-first]
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.remove.x.grace-removes-audit-rights, legal-review-column.remove.x.lena-has-no-remove]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Remove:** asks first: "
  - pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included. The documents are not changed."
  - pm:request-2026-11-30-review-tables.md "10. **Remove** — owner, Edit, Legal Admin."
```

A remove sent by someone else is refused on the server too
(legal-review-table.r.the-server-checks-every-action). The answers' comments and history go with them.

#### legal-review-column.remove.r.a-mention-becomes-plain-text · A mention of a removed column becomes plain text
**When** a column that other columns mention is removed, **the system shall** add to the ask legal-review-column.remove.t.mention-note for each of them, and on Remove column turn each mention into the column's name as plain text, leaving those columns' answers as they are, with no re-run.

```rule
id: legal-review-column.remove.r.a-mention-becomes-plain-text
ears: event
uses: [legal-review-column.f.mentions, legal-review-column.l.mentions, legal-review-column.f.prompt, legal-review-column.remove.t.mention-note]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.remove.x.removing-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text."
  - pm:request-2026-11-30-review-tables.md "- Removing a mentioned column asks first and names the columns that use it (15.2); the mention becomes plain text."
```

#### legal-review-column.remove.r.undo-puts-the-column-back · Undo puts the column back with its answers
**When** a person presses **Undo** on legal-review-column.remove.t.removed within its 10 seconds (legal-review-table.r.undo-stays-10-seconds), **the system shall** put the column back in its place with all its answers as they were, their review states, history and comments with them, and turn the plain text that the remove left in other columns' prompts back into mentions of it; a column removed and later added again under the same name is a new column, and that plain text stays plain.

```rule
id: legal-review-column.remove.r.undo-puts-the-column-back
ears: event
uses: [legal-review-table.r.undo-stays-10-seconds, legal-review-column.f.position, legal-review-answer.l.column, legal-review-column.f.mentions, legal-review-column.remove.r.a-mention-becomes-plain-text]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.remove.x.grace-undoes]
sources:
  - pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds"
  - pm:request-2026-11-30-review-tables.md "is back in the table, with its N answers."
  - pm:request-2026-11-30-review-tables.md "In case of quick undo yes, but deleted and then adding again the same column, it should stay plain"
```

Undo is a second call to this action that takes back what it took (legal-review-table.r.undo-stays-10-seconds).
Undo turns the plain text back into mentions; adding a column of the same name later does not: the PM's answer to
q.legal-review-column-undo-and-the-mentions (Hitansh Chandra, 2026-11-30).

## 3. Examples

```example
id: legal-review-column.remove.x.grace-removes-audit-rights
rules: [legal-review-column.remove.r.asks-first-and-says-what-goes]
case: confirm-first
states: [legal-review-answer.s.verified]
given:
  - Audit rights has 54 answers, 9 of them verified; no column mentions it
when: Grace picks Remove on its menu, presses Cancel, picks Remove again and presses Remove column
then:
  - the ask read "Remove Audit rights?" and "This removes the column and its 54 answers from this table, verified ones included. The documents are not changed."; Cancel left the column as it was
  - the column and its 54 answers go, and the message reads "Audit rights removed." with Undo
  - read back: Matt reloads the table after 10 seconds; there is no Audit rights column, and the 54 documents open as before
proof: none
```

```example
id: legal-review-column.remove.x.lena-has-no-remove
rules: [legal-review-column.remove.r.asks-first-and-says-what-goes]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals
when: Lena opens Audit rights' menu, and sends a remove straight to the server
then:
  - the menu has no Remove
  - the remove is refused, and the column stays with its answers
proof: none
```

```example
id: legal-review-column.remove.x.removing-notice-period
rules: [legal-review-column.remove.r.a-mention-becomes-plain-text]
case: deleted-link
states: []
given:
  - Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period."; its 54 answers are read
when: Grace removes Notice period
then:
  - the ask added "Notice deadline uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text."
  - Notice deadline's prompt reads "@Renewal date minus Notice period", with Notice period as plain words, and its 54 answers are not read again
  - read back: Grace opens Edit column on Notice deadline; it mentions only Renewal date
proof: none
```

```example
id: legal-review-column.remove.x.grace-undoes
rules: [legal-review-column.remove.r.undo-puts-the-column-back]
case: time
states: [legal-review-answer.s.verified]
given:
  - Grace has just removed Audit rights, whose 9 verified answers had comments; the prompt of Audit scope mentioned @Audit rights and now reads Audit rights as plain text
when: she presses Undo 4 seconds later
then:
  - Audit rights is back in its place with its 54 answers, the 9 still verified, with their comments and history
  - Audit scope's prompt mentions @Audit rights again
  - had she instead added a new Audit rights column a minute later, Audit scope's prompt would keep the plain text
  - read back: Matt reloads the table; Audit rights is there as it was
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.remove~legal-review-answer.l.column | legal-review-answer.l.column | cascade | every answer of the column goes with it, verified ones included, with their comments and history; Undo puts them back | legal-review-column.remove.r.asks-first-and-says-what-goes | decided | see legal-review-column.remove.r.asks-first-and-says-what-goes |
| legal-review-column.remove~legal-review-reading.l.columns | legal-review-reading.l.columns | clear | a reading that waits or runs with the column still to read drops the column's cells, its total drops, and the rest goes on | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | decided | see legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.remove~legal-review-column.l.mentions | legal-review-column.l.mentions | clear | each column that mentions the removed one keeps its name as plain text; its answers stay | legal-review-column.remove.r.a-mention-becomes-plain-text | decided | see legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.remove~legal-review-view.l.width-columns | legal-review-view.l.width-columns | clear | a width a person kept for the removed column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.hidden-columns | legal-review-view.l.hidden-columns | clear | a person who hid the removed column, and their count of hidden columns | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.sort-column | legal-review-view.l.sort-column | clear | a person sorted by the removed column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.remove~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | clear | a person's filter rule on the removed column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what it does to a reading that still has the column to read is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.remove.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.remove.k.copy | copy | n/a: a remove copies nothing; a template saved earlier keeps its own copy of the column |
| legal-review-column.remove.k.outside | outside | n/a: a remove changes only the table and sends nothing out |
| legal-review-column.remove.k.who-may | who-may | legal-review-column.remove.r.asks-first-and-says-what-goes |
| legal-review-column.remove.k.server-check | server-check | legal-review-column.remove.r.asks-first-and-says-what-goes |
| legal-review-column.remove.k.time | time | legal-review-column.remove.r.undo-puts-the-column-back |
| legal-review-column.remove.k.empty-input | empty-input | n/a: a remove takes no input; it acts on the column whose menu was opened |
| legal-review-column.remove.k.deleted-link | deleted-link | legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.remove.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.remove.k.read-cap | read-cap | n/a: a remove reads one column's answers and the table's other columns, at most 10,000 rows (legal-review-table.r.at-most-10000-documents) |
| legal-review-column.remove.k.numeric-range | numeric-range | legal-review-column.remove.r.undo-puts-the-column-back |
| legal-review-column.remove.k.confirm-first | confirm-first | legal-review-column.remove.r.asks-first-and-says-what-goes |
| legal-review-column.remove.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.remove.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.remove.t.remove-ask | screen.review-remove-column-dialog.remove | Remove <name>? — This removes the column and its N answers from this table, verified ones included. The documents are not changed. — Cancel · Remove column | the column and every answer of it go, with their comments and history; the documents are not changed | legal-review-column.remove.r.asks-first-and-says-what-goes | yes |
| legal-review-column.remove.t.mention-note | screen.review-remove-column-dialog.remove | <Other column> uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text. | the other column's prompt keeps the name as words, and its answers are not read again | legal-review-column.remove.r.a-mention-becomes-plain-text | yes |
| legal-review-column.remove.t.removed | screen.review-toast.undo | <name> removed. + Undo | Undo within 10 seconds puts the column back with its answers | legal-review-column.remove.r.undo-puts-the-column-back | yes |

## 8. Open questions

```question
id: q.legal-review-column-undo-and-the-mentions
blocks: [legal-review-column.remove.r.undo-puts-the-column-back]
ask: A removed column was mentioned by other columns, whose mentions turned to plain text. Does Undo turn them back into mentions?
options: [yes: Undo puts the prompts back as they were, mentions included (recommended) | no: the prompts keep the plain text, and the person mentions the column again]
recommended: yes: Undo puts the prompts back as they were, mentions included
default_if_no_answer: yes: Undo puts the prompts back as they were, mentions included
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "In case of quick undo yes, but deleted and then adding again the same column, it should stay plain": Hitansh Chandra, 2026-11-30, answering this question in chat; Undo within its 10 seconds puts the prompts back as they were, mentions included (the recommended option); a column removed and later added again under the same name is a new column, and the prompts that named the old one keep their plain text, carried into legal-review-column.remove.r.undo-puts-the-column-back
```
