---
id: legal-review-column.edit
kind: action
thing: legal-review-column
verb: update
title: Edit a column's prompt, type or options, and re-run it
feature: feat.review-table-columns.scope.edit-column
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.save, screen.review-column-card.save-and-rerun]
started_by: [legal-review-column.change-from-chat]
touches: [legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.mentions, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Edit a column's prompt, type or options, and re-run it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-edit.md](../../answers/legal-review-column-edit.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The column's menu › **Edit question** opens the column card titled "Edit column", with the column's name,
type, options with their colours, and prompt. When the prompt, type or options change, the footer reads
**Cancel** and **Save and re-run**: the change is saved and the column is read again for every document,
each answer following the re-run outcomes (legal-review-answer.reread). When only the name or the
colours change, it reads **Save**, and nothing is read again ("Column saved"); a changed name is renamed
everywhere it is mentioned (legal-review-column.rename). A column still in preview offers **Preview
again** instead (legal-review-column.preview-again). Asked in the chat, Clavia changes a prompt or type
the same way after a confirm card (legal-review-column.change-from-chat). Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.edit.r.owner-edit-legal-admin-column-menu · Who may edit a column
**The system shall** show **Edit question** on a column's menu only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), open the column card titled "Edit column" with the column's name, type, options with their colours and prompt, and refuse on the server a change from anyone else.

```rule
id: legal-review-column.edit.r.owner-edit-legal-admin-column-menu
ears: ubiquitous
uses: [legal-review-table.c.may-change-columns, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check, locked]
states: [legal-review-table.s.active, legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-column.edit.x.lena-has-no-edit-column, legal-review-column.edit.x.grace-asks-for-days]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin. The column's menu › **Edit column** opens the same card as + Add column, titled "
  - pm:request-2026-11-30-review-tables.md "with the column's name, type, options (with their colours) and prompt."
  - pm:request-2026-12-02-review-tables-new-design.md "Column menu: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column."
```

#### legal-review-column.edit.r.cancel-save-re-run-prompt-type · Save and re-run, or Save
**When** the person changes the prompt, the type or the options in Edit question, **the system shall** show **Cancel** and **Save and re-run**, and on Save and re-run save the change and start a re-run of the column for every row; **when** only the name or the colours change, it shall show **Save**, save them without reading again, and show legal-review-column.edit.t.column-saved.

```rule
id: legal-review-column.edit.r.cancel-save-re-run-prompt-type
ears: event
uses: [legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-reading.start, legal-review-column.rename, legal-review-column.edit.t.column-saved]
cases: []
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-asks-for-days, legal-review-column.edit.x.matt-changes-a-colour]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Cancel** and **Save and re-run** (the prompt, type or options changed; the words follow as the person types) or **Save** (name or colours only: "
```

The footer's words follow as the person types. Cancel closes the card and changes nothing. A new
reading only ever comes from a re-run like this one (legal-review-answer.reread.r.a-new-reading-only-comes-from-a-rerun).

#### legal-review-column.edit.r.a-renamed-option-keeps-its-answers · A renamed option keeps the answers that picked it
**When** an option of a Single select or Multi-select column is renamed in Edit question, **the system shall** keep every answer that picked it on that option under its new name, since an answer names its option by a key inside the column's options and not by its name; an answer whose option was removed is read again by the column's re-run (legal-review-column.edit.r.cancel-save-re-run-prompt-type).

```rule
id: legal-review-column.edit.r.a-renamed-option-keeps-its-answers
ears: event
uses: [legal-review-column.f.options, legal-review-answer.f.value, legal-review-column.edit.r.cancel-save-re-run-prompt-type]
cases: [removed-option]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.an-option-renamed]
sources:
  - pm:request-2026-11-30-review-tables.md "with the column's name, type, options (with their colours) and prompt."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

It answers q.legal-review-answer-a-renamed-option (group 4): an option is followed by its key, not its name.

#### legal-review-column.edit.r.reread-the-verified-answers-too · A re-run after an edit reads verified and edited answers too
**When** a column is re-run after an edit, **the system shall** read every answer of it again, verified and hand-edited ones included, never skipping them, and give each the re-run outcome of legal-review-answer.reread.

```rule
id: legal-review-column.edit.r.reread-the-verified-answers-too
ears: event
uses: [legal-review-answer.reread, legal-review-answer.f.review-state, legal-review-answer.f.edited-by-hand]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-asks-for-days]
sources:
  - pm:request-2026-11-30-review-tables.md "S7 Re-runs follow the design: verified and hand-edited answers are read too; "
```

The decisions log's older D4 ("A re-run skips verified answers") is replaced by S7, the later word.

#### legal-review-column.edit.r.prompt-type-options-change-column-verified · The tick box for the verified answers
**While** the prompt, type or options have changed in Edit question and the column has verified answers, **the system shall** show the tick box "Re-read the N verified answers too", unticked, N being the column's verified answers.

```rule
id: legal-review-column.edit.r.prompt-type-options-change-column-verified
ears: state
uses: [legal-review-answer.f.review-state, legal-review-reading.f.reread-verified]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-asks-for-days, legal-review-column.edit.x.grace-ticks-the-box]
sources:
  - pm:request-2026-11-30-review-tables.md "- When the prompt, type or options change and the column has verified answers: a tick box **"
```

#### legal-review-column.edit.r.unticked-re-run-reads-every-answer · Unticked, a different reading of a verified or edited answer waits
**While** the tick box is unticked, **when** the re-run reads a verified or hand-edited answer differently, **the system shall** keep the answer as it is and put the new reading under it to Accept or Reject (legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits).

```rule
id: legal-review-column.edit.r.unticked-re-run-reads-every-answer
ears: complex
uses: [legal-review-reading.f.reread-verified, legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-asks-for-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- Unticked: the re-run reads every answer; verified and hand-edited answers that read differently **wait for Accept or Reject** (15.6)."
```

#### legal-review-column.edit.r.ticked-verified-answers-read-again-replaced · Ticked, verified answers are replaced outright
**While** the tick box is ticked, **when** the column is re-run, **the system shall** read the verified answers again and replace each outright with the new reading, Not yet verified, with no Accept or Reject.

```rule
id: legal-review-column.edit.r.ticked-verified-answers-read-again-replaced
ears: complex
uses: [legal-review-reading.f.reread-verified, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-ticks-the-box]
sources:
  - pm:request-2026-11-30-review-tables.md "- Ticked: verified answers are read again and **replaced** outright by the new reading, Not yet verified."
```

A hand-edited answer that is not verified is not replaced by the tick: it follows the unticked rule.
A flagged answer keeps its flag (legal-review-answer.reread.r.a-flag-survives-a-rerun).

#### legal-review-column.edit.r.note-other-columns-mention-other-uses · A note names the columns that mention this one
**While** another column's prompt mentions the column being edited, **the system shall** show in the card the note legal-review-column.edit.t.uses-this-column for each such column.

```rule
id: legal-review-column.edit.r.note-other-columns-mention-other-uses
ears: state
uses: [legal-review-column.f.mentions, legal-review-column.edit.t.uses-this-column]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.grace-asks-for-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- Note when other columns mention this one: "
  - pm:request-2026-11-30-review-tables.md "uses this column in its prompt."
```

When the re-run changes an answer, the mentioning column's answer of that row is marked Needs review
unless it is verified (legal-review-answer.mark-a-mentioning-answer).

#### legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list · An empty prompt, or a Single select or Multi-select with no options
**If** the prompt is emptied, **then the system shall** save nothing and keep the focus in the prompt; **if** a Single select or Multi-select is left with no options, it shall save nothing and say legal-review-column.edit.t.add-an-option.

```rule
id: legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list
ears: unwanted
uses: [legal-review-column.f.prompt, legal-review-column.f.options, legal-review-column.edit.t.add-an-option]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-column.edit.x.matt-clears-the-prompt, legal-review-column.edit.x.matt-changes-a-colour]
sources:
  - pm:request-2026-11-30-review-tables.md "- An empty prompt keeps focus in it. A Pick list with no options: "
  - pm:request-2026-11-30-review-tables.md "Add at least one option for a pick list."
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
```

The same holds in the Add column card, in Preview again and in Add columns › Manually
(legal-review-column.add.r.a-new-select-starts-with-no-options).

#### legal-review-column.edit.r.a-mention-loop-is-refused-on-save · A changed prompt that would loop is refused
**If** the changed prompt mentions this column, or a column that mentions it directly or through others (legal-review-column.c.may-mention), **then the system shall** save nothing and show legal-review-column.add.t.mention-loop.

```rule
id: legal-review-column.edit.r.a-mention-loop-is-refused-on-save
ears: unwanted
uses: [legal-review-column.c.may-mention, legal-review-column.f.mentions, legal-review-column.add.t.mention-loop]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.edit.x.renewal-date-cannot-use-the-deadline, legal-review-column.edit.x.grace-asks-for-days]
sources:
  - pm:request-2026-11-30-review-tables.md "A column can’t use itself, or a column that uses it."
```

#### legal-review-column.edit.r.column-still-preview-cancel-preview-again · A column still in preview
**When** Edit question is opened on a column still in preview, **the system shall** offer only **Cancel** and **Preview again**, as legal-review-column.preview-again says, and never Save and re-run.

```rule
id: legal-review-column.edit.r.column-still-preview-cancel-preview-again
ears: event
uses: [legal-review-column.f.preview, legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview-again.x.grace-asks-for-the-amount]
sources:
  - pm:request-2026-11-30-review-tables.md "- For a column still in preview: **Cancel** and **Preview again** (15.3)."
```

## 3. Examples

```example
id: legal-review-column.edit.x.an-option-renamed
rules: [legal-review-column.edit.r.a-renamed-option-keeps-its-answers]
case: removed-option
states: []
given:
  - Governing law is a Single select with England and New York; 20 answers picked England
when: Grace renames the option England to England and Wales in Edit question and saves
then:
  - the 20 answers show England and Wales, with the same colour
  - read back: Matt filters Governing law by England and Wales; the same 20 rows show
proof: none
```

```example
id: legal-review-column.edit.x.grace-asks-for-days
rules: [legal-review-column.edit.r.cancel-save-re-run-prompt-type, legal-review-column.edit.r.owner-edit-legal-admin-column-menu, legal-review-column.edit.r.reread-the-verified-answers-too, legal-review-column.edit.r.prompt-type-options-change-column-verified, legal-review-column.edit.r.unticked-re-run-reads-every-answer, legal-review-column.edit.r.note-other-columns-mention-other-uses, legal-review-column.edit.r.a-mention-loop-is-refused-on-save]
case: happy path
states: [legal-review-answer.s.verified]
given:
  - Notice period (Free text, 54 answers) has 6 verified answers, one of them Brightline's "sixty days", and a hand edit on Kestrel; Notice deadline's prompt mentions @Notice period
when: Grace opens Edit question, changes the type to Number and the prompt to "How many days' notice must be given?", leaves the tick box unticked and presses Save and re-run
then:
  - the card showed "Notice deadline uses this column in its prompt." and the tick box "Re-read the 6 verified answers too"
  - all 54 answers are read again; Brightline reads "60 days", differently, so it stays "sixty days", verified, with "Re-run found a different answer" and Accept and Reject under it
  - read back: Grace reopens Edit question; the type is Number and the prompt is the new one; the toolbar box reads "Re-ran Notice period · N changed · N to choose"
proof: none
```

```example
id: legal-review-column.edit.x.grace-ticks-the-box
rules: [legal-review-column.edit.r.ticked-verified-answers-read-again-replaced, legal-review-column.edit.r.prompt-type-options-change-column-verified]
case: happy path
states: [legal-review-answer.s.verified, legal-review-answer.s.not-yet-verified]
given:
  - Notice period has 6 verified answers, Brightline's "sixty days" among them
when: Grace changes the prompt, ticks "Re-read the 6 verified answers too" and presses Save and re-run
then:
  - Brightline's answer is replaced by "60 days", Not yet verified, with no Accept or Reject
  - read back: Grace opens Brightline's cell later; it reads 60 days, Not yet verified
proof: none
```

```example
id: legal-review-column.edit.x.matt-changes-a-colour
rules: [legal-review-column.edit.r.cancel-save-re-run-prompt-type, legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Auto-renews is a Single select with Yes in Grey and No in Blue
when: Matt opens Edit question, presses the square beside Yes (Change colour), picks Green, and presses Save
then:
  - the footer read Save, not Save and re-run; the message reads "Column saved"
  - no answer is read again
  - read back: Matt reloads the table; the Yes chips are Green
proof: none
```

```example
id: legal-review-column.edit.x.lena-has-no-edit-column
rules: [legal-review-column.edit.r.owner-edit-legal-admin-column-menu]
case: who-may
states: [legal-review-table.s.active]
given:
  - Lena has Review on Supplier renewals
when: Lena opens Notice period's menu, and sends a changed prompt straight to the server
then:
  - the menu has no Edit question
  - the change is refused, and the prompt is as it was
proof: none
```

```example
id: legal-review-column.edit.x.matt-clears-the-prompt
rules: [legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list]
case: empty-input
states: []
given:
  - Auto-renews is a Single select with the options Yes and No
when: Matt clears the prompt and presses Save and re-run, then types a prompt again, removes Yes and No and presses Save and re-run
then:
  - the first time nothing is saved and the focus stays in the prompt
  - the second time nothing is saved, and the card says "Add at least one option for a pick list."
proof: none
```

```example
id: legal-review-column.edit.x.renewal-date-cannot-use-the-deadline
rules: [legal-review-column.edit.r.a-mention-loop-is-refused-on-save]
case: bad-input
states: []
given:
  - Notice deadline mentions @Renewal date
when: Grace edits Renewal date's prompt to mention @Notice deadline and presses Save and re-run
then:
  - nothing is saved, and the message reads "A column can’t use itself, or a column that uses it."
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.edit~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | a person sorted by the column when its answer type changes: the sort compares by type (Dates as dates, Number as amounts); the sort stays and compares as the new type | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit | decided | see legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.edit~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | clear | a person's filter rule on the column when its answer type changes: the rule's conditions follow the type; a rule whose condition the new type lacks is dropped, with Filters cleared | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit | decided | see legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.edit~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end with the prompt it started with; the re-run of the edit then waits its turn | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | decided | see legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.edit.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.edit.k.copy | copy | n/a: an edit copies nothing; a template saved earlier keeps the column as it was then |
| legal-review-column.edit.k.outside | outside | n/a: the edit saves inside the app and sends nothing to anyone; its re-run asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.edit.k.who-may | who-may | legal-review-column.edit.r.owner-edit-legal-admin-column-menu |
| legal-review-column.edit.k.server-check | server-check | legal-review-column.edit.r.owner-edit-legal-admin-column-menu |
| legal-review-column.edit.k.locked | locked | legal-review-column.edit.r.owner-edit-legal-admin-column-menu |
| legal-review-column.edit.k.time | time | n/a: the edit is saved when pressed; nothing waits on a clock |
| legal-review-column.edit.k.empty-input | empty-input | legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list |
| legal-review-column.edit.k.bad-input | bad-input | legal-review-column.edit.r.a-mention-loop-is-refused-on-save |
| legal-review-column.edit.k.removed-option | removed-option | legal-review-column.edit.r.a-renamed-option-keeps-its-answers |
| legal-review-column.edit.k.deleted-link | deleted-link | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.edit.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.edit.k.read-cap | read-cap | n/a: the edit reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.edit.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.edit.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.edit.t.column-saved | screen.review-column-card.save | Column saved | only the name or the colours changed; nothing is read again, and a new name is renamed in every mention (legal-review-column.rename) | legal-review-column.edit.r.cancel-save-re-run-prompt-type | yes |
| legal-review-column.edit.t.reread-tick | screen.review-column-card.reread-verified-tick | Re-read the N verified answers too | ticked, the column's verified answers are replaced outright by the new reading and need verifying again; unticked, those that read differently wait for Accept or Reject | legal-review-column.edit.r.ticked-verified-answers-read-again-replaced | yes |
| legal-review-column.edit.t.uses-this-column | screen.review-column-card.prompt | <Other> uses this column in its prompt. | the other column is not changed by the edit; when the re-run changes an answer, that row's answer of the other column is marked Needs review unless it is verified | legal-review-column.edit.r.note-other-columns-mention-other-uses | yes |
| legal-review-column.edit.t.add-an-option | screen.review-column-card.save-and-rerun | Add at least one option for a pick list. | nothing is saved; the way out is the option box's Enter (screen.review-column-card.option-add) | legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list | yes |

## 8. Open questions

```question
id: q.legal-review-column-a-type-change-and-views
blocks: [legal-review-column.edit~legal-review-view.l.sort-column, legal-review-column.edit~legal-review-view.l.filter-columns, legal-review-column.preview-again~legal-review-view.l.sort-column, legal-review-column.preview-again~legal-review-view.l.filter-columns]
ask: A column's answer type changes (Free text to Number) while people sort or filter by it. What happens to their sort and filters?
options: [the sort stays and now compares as the new type; a filter rule on the column whose condition the new type does not have is dropped from that person's view, and they see Filters cleared for it (recommended) | every sort and filter rule on the column is dropped from every view]
recommended: the sort stays and now compares as the new type; a filter rule on the column whose condition the new type does not have is dropped from that person's view, and they see Filters cleared for it
default_if_no_answer: the sort stays and now compares as the new type; a filter rule on the column whose condition the new type does not have is dropped from that person's view, and they see Filters cleared for it
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Keep what fits (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the sort stays and compares as the new type, and a filter rule whose condition the new type lacks is dropped from that person's view with Filters cleared, carried into legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit
```

```question
id: q.legal-review-column-changed-while-read
blocks: [legal-review-column.edit.r.cancel-save-re-run-prompt-type, legal-review-column.edit~legal-review-reading.l.columns, legal-review-column.preview-again~legal-review-reading.l.columns, legal-review-column.rename~legal-review-reading.l.columns, legal-review-column.move~legal-review-reading.l.columns]
ask: A column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read). What happens to that reading?
options: [it goes on to its end with the prompt it started with; the re-run of an edit then waits its turn and reads the column again; a rename or a move changes only the header (recommended) | the running reading stops at once and the re-run starts in its place]
recommended: it goes on to its end with the prompt it started with; the re-run of an edit then waits its turn and reads the column again; a rename or a move changes only the header
default_if_no_answer: it goes on to its end with the prompt it started with; the re-run of an edit then waits its turn and reads the column again; a rename or a move changes only the header
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Finish, then re-run (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the running reading goes on to its end with the prompt it started with, the re-run of an edit then waits its turn and reads the column again, and a rename or a move changes only the header, carried into legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs
```
