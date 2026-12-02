---
id: legal-review-answer.edit
kind: action
thing: legal-review-answer
verb: update
title: Edit an answer by hand
feature: feat.review-table-review.scope.edit
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-cell-card.edit-field, screen.review-cell-card.not-found, screen.review-cell-card.not-applicable, screen.review-table.cell-edit-in-place, screen.review-document-view.entry-edit]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.edited-by-hand, legal-review-answer.f.two-answers, legal-review-answer.f.waiting-reading]
writes_history: [kind.legal-review-answer-event.edited]
edits_kinds: []
reads: [legal-review-row, legal-review-column]
ours: no-code-yet
status: draft
old_ids: [legal-review-answer.edit.r.pick-list-options-ticks-many-new -> legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options, legal-review-answer.edit.r.free-text-clause-text-text -> legal-review-answer.edit.r.free-text-takes-any-text]
---

# Edit an answer by hand

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-edit.md](../../answers/legal-review-answer-edit.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person who may review the row changes an answer by hand: with the pencil on the answer in the card (Edit answer)
or Edit on the answer's entry in the answers panel, or by a double-click on the cell
(dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click). The answer turns into the field for its column's answer type
(kinds-legal-review-answer-type), which also offers Not found and Not applicable. Saving a changed answer replaces
it, verifies it by that person, removes any flag, and keeps Clavia's reasoning and citations under it; nothing on
the card says it was edited, and History says what Clavia had read. "Answer changed" shows with Undo. Answers in
other columns that mention this one are then marked Needs review if they are not verified
(legal-review-answer.mark-a-mentioning-answer). A bulk edit by chat is legal-review-answer.change-from-chat.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.edit.r.edit-turns-the-answer-into-its-field · Edit turns the answer into its field
**When** a person who may review the row presses the pencil on the answer in its card (Edit answer), or Edit on its entry in the answers panel, **the system shall** turn the answer into the field for its column's answer type, holding the current answer; Enter or clicking away saves it, and Escape cancels and leaves the answer as it was.

```rule
id: legal-review-answer.edit.r.edit-turns-the-answer-into-its-field
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value, legal-review-table.c.may-review-the-row]
cases: []
states: []
status: decided
decision: dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a pencil on the answer in the cell card (Edit answer), or a double-click on the cell."
  - pm:request-2026-11-30-review-tables.md "- **Edit:** Edit, or a double-click on the answer, turns it into the field for its type (17.4). Enter or clicking away saves; Escape cancels. The field also offers **Not found** and **Not applicable**. Saving follows 19.4."
```

#### legal-review-answer.edit.r.the-field-offers-not-found-and-not-applicable · The field offers Not found and Not applicable
**While** an answer is being edited, **the system shall** offer Not found and Not applicable beside the field, whatever the column's answer type.

```rule
id: legal-review-answer.edit.r.the-field-offers-not-found-and-not-applicable
ears: state
uses: [legal-review-answer.f.empty-kind]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.matt-marks-not-applicable]
sources:
  - pm:request-2026-11-30-review-tables.md " The field also offers **Not found** and **Not applicable**."
```

#### legal-review-answer.edit.r.double-click-edits-in-place · A double-click edits in place
**When** a person who may review the row double-clicks a cell, **the system shall** turn the answer into its field in the cell itself, without opening the card; Enter or clicking away saves, and Escape cancels; for anyone else a double-click does nothing more than a click.

```rule
id: legal-review-answer.edit.r.double-click-edits-in-place
ears: event
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.f.value]
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-12-02.an-answer-is-edited-from-its-pencil-or-a-double-click
questions: []
examples: [legal-review-answer.edit.x.matt-double-clicks-a-date]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "a pencil on the answer in the cell card (Edit answer), or a double-click on the cell."
  - pm:request-2026-11-30-review-tables.md "- **Double-click** edits in place, for those who may edit that answer (19.4). Enter or clicking away saves; Escape cancels."
```

#### legal-review-answer.edit.r.edit-works-in-the-answers-panel · Edit works in the answers panel as in the card
**When** a person who may review the row presses Edit on an open answer in the document view's answers panel, **the system shall** show the same field as in the card, and save it the same way.

```rule
id: legal-review-answer.edit.r.edit-works-in-the-answers-panel
ears: event
uses: [legal-review-table.c.may-review-the-row, legal-review-answer.f.value]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.lena-edits-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Edit** works here as in the card (18.2). (Fixes the prototype, where it showed no field.)"
```

#### legal-review-answer.edit.r.date-native-date-picker-typed-jun · A Date answer takes a picked or typed date
**If** a person saves a Date answer that is neither picked from the native date picker nor typed as 30 Jun 2027, 30/06/2027, 30.06.2027 or 2027-06-30 for a date that exists, **then the system shall** keep the field open with the message legal-review-answer.edit.t.enter-a-real-date and save nothing; an accepted date is saved as 30 Jun 2027 (legal-review-answer.r.dates-in-answers-read-d-mon-yyyy).

```rule
id: legal-review-answer.edit.r.date-native-date-picker-typed-jun
ears: unwanted
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value, legal-review-answer.r.dates-in-answers-read-d-mon-yyyy]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.a-date-that-does-not-exist, legal-review-answer.edit.x.matt-double-clicks-a-date]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Date:** the native date picker, or typed "
  - pm:request-2026-11-30-review-tables.md "; saved as "
```

The screen checks this before the call, and the server checks it again, as for every answer type; a bulk edit by
chat checks the same way (legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter).

#### legal-review-answer.edit.r.number-must-hold-number-period-may · A Number answer must hold a number
**If** a person saves a Number answer that holds no number, **then the system shall** keep the field open with the message legal-review-answer.edit.t.enter-a-number and save nothing; a number may say a period in days, weeks, months or years (60 days, 6 weeks, 3 months).

```rule
id: legal-review-answer.edit.r.number-must-hold-number-period-may
ears: unwanted
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.sixty-is-not-a-number, legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Number:** must hold a number; a period may say days, weeks, months or years ("
```

#### legal-review-answer.edit.r.currency-amount-currency-usd-rule-words · A Currency answer needs its currency
**If** a person saves a Currency answer that is a bare number, **then the system shall** keep the field open with the message legal-review-answer.edit.t.add-the-currency and save nothing; an amount with a currency (USD 250,000, $250,000, €1m) or a rule in words (12 months of fees) is saved.

```rule
id: legal-review-answer.edit.r.currency-amount-currency-usd-rule-words
ears: unwanted
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.a-bare-amount, legal-review-answer.edit.x.typed-answers-that-save]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Currency:** an amount with a currency ("
  - pm:request-2026-11-30-review-tables.md ", or a rule in words. A bare number asks for the currency: "
```

#### legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options · A Single select or Multi-select answer is picked from its options
**When** a person edits a Single select or Multi-select answer, **the system shall** offer only the column's options, each as a chip in its colour, one to pick for Single select or ticks for Multi-select, and no way to add an option from the cell; new options are added in Edit question (legal-review-column.edit).

```rule
id: legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options
ears: event
uses: [legal-review-column.f.options, legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-answer.edit.x.typed-answers-that-save]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
  - pm:request-2026-11-30-review-tables.md "- **Pick list:** one of the options (one), or ticks (many). New options are added from Edit column, not from a cell."
```

#### legal-review-answer.edit.r.free-text-takes-any-text · Free text takes any text
**When** a person edits a Free text answer, **the system shall** take any text, as typed. There is no Clause text type any more.

```rule
id: legal-review-answer.edit.r.free-text-takes-any-text
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-answer.edit.x.typed-answers-that-save]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Free text, Clause text:** any text."
  - pm:request-2026-12-02-review-tables-new-design.md "Clause text goes."
```

#### legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no · A Yes / No answer is Yes or No
**When** a person edits a Yes / No answer, **the system shall** offer Yes and No to pick one, and take nothing else.

```rule
id: legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no
ears: event
uses: [legal-review-column.f.answer-type, legal-review-answer.f.value]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-answer.edit.x.typed-answers-that-save]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier"
```

#### legal-review-answer.edit.r.empty-unchanged-input-changes-nothing · Empty or unchanged input changes nothing
**If** a person saves the field empty, or with the answer it already held, **then the system shall** change nothing: the answer, its review state and its flag stay as they were, no message shows, and History gets no line.

```rule
id: legal-review-answer.edit.r.empty-unchanged-input-changes-nothing
ears: unwanted
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.matt-clears-the-field, legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- Empty or unchanged input changes nothing."
```

An empty answer is marked with Not found or Not applicable, never by clearing the field.

#### legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces · Saving a changed answer replaces it and verifies it
**When** a person saves a changed answer, **the system shall** put the new answer in place of the old one, set it Verified by that person today, remove any flag and end any Needs review mark, mark it edited by hand (legal-review-answer.f.edited-by-hand), keep Clavia's last reading in legal-review-answer.f.clavias-reading, and leave the unreadable mark as it is.

```rule
id: legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.edited-by-hand, legal-review-answer.f.clavias-reading, legal-review-answer.f.unreadable, legal-review-table.c.may-review-the-row]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- Saving a changed answer: the new answer replaces it, is **Verified** by the person, and any flag is removed."
```

#### legal-review-answer.edit.r.card-shows-edited-answer-answer-clavia · The card shows the edited answer as the answer
**When** an edited answer is shown in its card, its entry in the answers panel or review mode, **the system shall** show the edited answer as the answer, with Clavia's reasoning and citations still below it.

```rule
id: legal-review-answer.edit.r.card-shows-edited-answer-answer-clavia
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: [where-items-show]
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- The card shows the edited answer as the answer, with Clavia's reasoning and citations still below it. Nothing on the card says it was edited."
```

#### legal-review-answer.edit.r.nothing-on-the-card-says-it-was-edited · Nothing on the card says it was edited
**The system shall** show no mark, tag or words on the card, the cell or the answers panel saying an answer was edited by hand; only History says so (legal-review-answer.r.an-edited-answer-looks-like-any-other).

```rule
id: legal-review-answer.edit.r.nothing-on-the-card-says-it-was-edited
ears: ubiquitous
uses: [legal-review-answer.f.edited-by-hand]
cases: []
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- E4/Q4 Nothing about the edit on the card: it shows the edited answer (verified) with Clavia's reasoning and citations still below. History: "
```

#### legal-review-answer.edit.r.the-reasoning-stays-after-an-edit · The reasoning stays as Clavia wrote it
**When** an answer is edited, **the system shall** keep its reasoning and citations exactly as Clavia wrote them; they change again only with a new reading of Clavia's (a re-run) or a Restore of one of Clavia's readings.

```rule
id: legal-review-answer.edit.r.the-reasoning-stays-after-an-edit
ears: event
uses: [legal-review-answer.f.reasoning, legal-review-answer.f.citations]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md "- After an edit the reasoning stays as Clavia wrote it, under the edited answer (19.4)."
```

#### legal-review-answer.edit.r.history-edited-name-clavia-read-value · History says who edited it and what Clavia read
**When** an answer is edited, **the system shall** write the History line legal-review-answer.edit.t.history-edited, naming the person and the value Clavia had read, with Restore this answer under it for who may edit (legal-review-answer.restore).

```rule
id: legal-review-answer.edit.r.history-edited-name-clavia-read-value
ears: event
uses: [legal-review-answer.f.clavias-reading, legal-review-answer.r.an-answer-keeps-a-history-of-every-act, legal-review-answer.restore]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-the-notice-period]
sources:
  - pm:request-2026-11-30-review-tables.md ", with **Restore this answer**."
  - pm:request-2026-11-30-review-tables.md "Clavia read <value>"
```

#### legal-review-answer.edit.r.answer-changed-undo · Answer changed shows with Undo
**When** an edit is saved, **the system shall** show the message legal-review-answer.edit.t.answer-changed with Undo (legal-review-table.r.undo-stays-10-seconds); Undo sends a second call that puts back only that answer as it was just before the edit: its value or empty kind, review state, flag, Needs review mark and edited-by-hand mark.

```rule
id: legal-review-answer.edit.r.answer-changed-undo
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.f.edited-by-hand, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-undoes-her-edit]
sources:
  - pm:request-2026-11-30-review-tables.md "- 30. Messages: Edit"
  - pm:request-2026-11-30-review-tables.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds; a confirmation of three words or fewer has no full stop."
```

#### legal-review-answer.edit.r.only-edit-answer-verifies-editing-comment · Only an edit of the answer verifies
**When** a person edits anything else on the table (a comment, a column, an instruction), **the system shall** leave every answer's review state as it was; only a saved edit of the answer itself verifies it.

```rule
id: legal-review-answer.edit.r.only-edit-answer-verifies-editing-comment
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.matt-edits-his-comment]
sources:
  - pm:request-2026-11-30-review-tables.md "- Only an edit of the **answer** verifies. Editing a comment, a column or anything else does not."
```

#### legal-review-answer.edit.r.marking-not-found-not-applicable-edit · Marking Not found or Not applicable is an edit
**When** a person picks Not found or Not applicable in the edit field, **the system shall** treat it as an answer edit: empty the value, set the empty kind, and verify it, as legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces says.

```rule
id: legal-review-answer.edit.r.marking-not-found-not-applicable-edit
ears: event
uses: [legal-review-answer.f.empty-kind, legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.verified-by]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.matt-marks-not-applicable]
sources:
  - pm:request-2026-11-30-review-tables.md "- Marking **Not found** or **Not applicable** from the edit field is an answer edit, and verifies it."
```

#### legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on · In review mode, a saved edit moves on
**While** a person is in review mode, **when** they save an edit, **the system shall** take the answer out of the queue and move them on to the next answer in it, with the messages of legal-review-answer.verify.r.in-review-mode-verify-moves-on.

```rule
id: legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on
ears: complex
uses: [legal-review-answer.c.is-in-the-queue, legal-review-answer.verify.r.in-review-mode-verify-moves-on]
cases: []
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.lena-edits-in-review-mode]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Edit** and save — verified (a flag is cleared); moves on."
```

#### legal-review-answer.edit.r.the-later-save-wins · Two people editing one answer: the later save wins
**When** two people save an edit of the same answer a moment apart, **the system shall** keep the later save as the answer, and show the earlier editor, in their open card, legal-review-answer.edit.t.changed-just-now with the new answer.

```rule
id: legal-review-answer.edit.r.the-later-save-wins
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.verified-by, legal-review-table.r.changes-by-others-show-live]
cases: [same-time, changed-while-open]
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-and-matt-edit-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "- Two people editing the same answer: the later save wins, and the earlier editor sees "
```

#### legal-review-answer.edit.r.an-edit-while-choices-wait · An edit of an answer with choices waiting
**When** a person edits an answer that holds two possible answers, or whose re-run reading waits for Accept or Reject, **the system shall** let the edit settle them: the two possible answers are dropped, and a waiting re-run reading is dropped as a Reject would drop it.

```rule
id: legal-review-answer.edit.r.an-edit-while-choices-wait
ears: event
uses: [legal-review-answer.f.two-answers, legal-review-answer.f.waiting-reading]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.edit.x.grace-edits-brightlines-two-answers]
sources:
  - pm:request-2026-11-30-review-tables.md "- Saving a changed answer: the new answer replaces it, is **Verified** by the person, and any flag is removed."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

## 3. Examples

```example
id: legal-review-answer.edit.x.grace-edits-the-notice-period
rules: [legal-review-answer.edit.r.edit-turns-the-answer-into-its-field, legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces, legal-review-answer.edit.r.card-shows-edited-answer-answer-clavia, legal-review-answer.edit.r.nothing-on-the-card-says-it-was-edited, legal-review-answer.edit.r.the-reasoning-stays-after-an-edit, legal-review-answer.edit.r.history-edited-name-clavia-read-value, legal-review-answer.edit.r.number-must-hold-number-period-may, legal-review-answer.edit.r.empty-unchanged-input-changes-nothing]
case: happy path
states: [legal-review-answer.s.flagged, legal-review-answer.s.verified]
given:
  - Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2
  - Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified
when: Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter
then:
  - the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited
  - the message Answer changed shows with Undo
  - History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer
  - Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer)
  - read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark
proof: none
```

```example
id: legal-review-answer.edit.x.grace-undoes-her-edit
rules: [legal-review-answer.edit.r.answer-changed-undo]
case: time
states: [legal-review-answer.s.flagged]
given:
  - Grace has just saved 90 days over Pylon's Flagged 60 days
when: Grace presses Undo 6 seconds later
then:
  - the answer reads 60 days again, Flagged by Matt, not Verified and not marked edited by hand
  - read back: Grace reopens the card; it shows 60 days and Flagged
proof: none
```

```example
id: legal-review-answer.edit.x.matt-double-clicks-a-date
rules: [legal-review-answer.edit.r.double-click-edits-in-place, legal-review-answer.edit.r.date-native-date-picker-typed-jun]
case: keyboard
states: [legal-review-answer.s.verified]
given:
  - Quill's Renewal date reads 1 Mar 2027, Not yet verified; Matt has Edit
when: Matt double-clicks the cell, types 30/06/2027 and clicks away
then:
  - the cell turned into a date field in place, with no card
  - the answer is saved as 30 Jun 2027, Verified by Matt
  - read back: Matt opens the card; it reads 30 Jun 2027
proof: none
```

```example
id: legal-review-answer.edit.x.a-date-that-does-not-exist
rules: [legal-review-answer.edit.r.date-native-date-picker-typed-jun]
case: bad-input
states: []
given:
  - Quill's Renewal date reads 1 Mar 2027
when: Matt edits it and types 31 Feb 2027, then presses Enter
then:
  - the field stays open with Enter a real date, for example 30 Jun 2027.
  - nothing is saved; the answer still reads 1 Mar 2027 and History has no new line
proof: none
```

```example
id: legal-review-answer.edit.x.sixty-is-not-a-number
rules: [legal-review-answer.edit.r.number-must-hold-number-period-may]
case: bad-input
states: []
given:
  - Ridge DPA's Notice period, a Number column, reads 30 days
when: Grace edits it to sixty and presses Enter
then:
  - the field stays open with Enter a number, for example 60 days.
  - nothing is saved
proof: none
```

```example
id: legal-review-answer.edit.x.a-bare-amount
rules: [legal-review-answer.edit.r.currency-amount-currency-usd-rule-words]
case: bad-input
states: []
given:
  - Pylon MSA's Liability cap, a Currency column, reads USD 627,000
when: Grace edits it to 250000 and presses Enter
then:
  - the field stays open with Add the currency, for example USD 250,000.
  - nothing is saved
proof: none
```

```example
id: legal-review-answer.edit.x.typed-answers-that-save
rules: [legal-review-answer.edit.r.currency-amount-currency-usd-rule-words, legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options, legal-review-answer.edit.r.free-text-takes-any-text, legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no]
case: happy path
states: [legal-review-answer.s.verified]
given:
  - Pylon MSA's Liability cap (Currency), Governing law (Single select: England, New York), Signed by both (Yes / No) and Summary (Free text)
when: Grace edits the cap to €1m, picks New York in Governing law, picks Yes in Signed by both, and types a new sentence into Summary
then:
  - each is saved and Verified by Grace; Governing law offered only England and New York, with no way to add another option, and Signed by both only Yes and No
  - read back: Grace reloads the table; the cells read €1m, a New York chip in its option's colour, Yes, and the new sentence
proof: none
```

```example
id: legal-review-answer.edit.x.matt-clears-the-field
rules: [legal-review-answer.edit.r.empty-unchanged-input-changes-nothing]
case: empty-input
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline's Governing law reads England, Not yet verified with Needs review
when: Matt edits it, clears the field and presses Enter; then edits it again and saves England unchanged
then:
  - both times nothing changes: the answer reads England, Not yet verified, with Needs review; no message shows
  - read back: Matt opens History; it has no new line
proof: none
```

```example
id: legal-review-answer.edit.x.matt-marks-not-applicable
rules: [legal-review-answer.edit.r.marking-not-found-not-applicable-edit, legal-review-answer.edit.r.the-field-offers-not-found-and-not-applicable]
case: n/a: an empty answer set by hand
states: [legal-review-answer.s.verified]
given:
  - Kestrel NDA's Notice period reads 30 days; the NDA does not renew
when: Matt presses the pencil (Edit answer) and picks Not applicable beside the field
then:
  - the answer reads Not applicable and is Verified by Matt
  - read back: Matt reloads the table; the cell reads Not applicable with the Verified mark, and History reads Edited by Matt Rivera · Clavia read 30 days
proof: none
```

```example
id: legal-review-answer.edit.x.matt-edits-his-comment
rules: [legal-review-answer.edit.r.only-edit-answer-verifies-editing-comment]
case: n/a: an edit that is not of the answer
states: [legal-review-answer.s.not-yet-verified]
given:
  - Brightline's Liability cap is Not yet verified; Matt has a comment on it
when: Matt edits his comment, and then renames the Liability cap column to Cap
then:
  - the answer stays Not yet verified; no one is recorded as having verified it
  - read back: Matt reopens the card; it shows Verify, not Verified
proof: none
```

```example
id: legal-review-answer.edit.x.lena-edits-in-review-mode
rules: [legal-review-answer.edit.r.edit-works-in-the-answers-panel, legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on]
case: n/a: review mode
states: [legal-review-answer.s.verified]
given:
  - Lena is in review mode on Pylon MSA's Notice period, Needs review, the first of two answers in her queue
when: Lena presses Edit on the open entry, types 90 days and presses Enter
then:
  - the panel showed the Number field, as the card does; the answer is 90 days, Verified by Lena
  - she is moved on to the second answer in her queue
  - read back: Lena presses ‹ to go back to the table; the toolbar's Review mode hover reads Review your 1
proof: none
```

```example
id: legal-review-answer.edit.x.grace-and-matt-edit-at-once
rules: [legal-review-answer.edit.r.the-later-save-wins]
case: same-time
states: [legal-review-answer.s.verified]
given:
  - Grace and Matt both have Pylon MSA's Notice period open, reading 60 days
when: Grace saves 90 days, and a moment later Matt saves 45 days
then:
  - the answer is 45 days, Verified by Matt
  - Grace's card shows 45 days and Matt Rivera changed this answer just now.
  - read back: Grace reopens the card; History reads Edited by Matt Rivera, above Edited by Grace Coleman · Clavia read 60 days
proof: none
```

```example
id: legal-review-answer.edit.x.grace-edits-brightlines-two-answers
rules: [legal-review-answer.edit.r.an-edit-while-choices-wait]
case: n/a: an open choice
states: [legal-review-answer.s.verified]
given:
  - Brightline's Notice period holds two possible answers, 60 days or 90 days
when: Grace edits it and saves 75 days
then:
  - the answer is 75 days, Verified by Grace, and the two choices are gone
  - read back: Grace reopens the card; it shows 75 days with no Use buttons
proof: none
```

## 4. Ripple
None: an edit changes only the answer's own fields and no link (legal-review-answer, section 6). The answers it
marks in mentioning columns are legal-review-answer.mark-a-mentioning-answer's own writes.

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.edit.k.same-time | same-time | legal-review-answer.edit.r.the-later-save-wins |
| legal-review-answer.edit.k.copy | copy | n/a: an edit copies nothing, and a duplicated table copies no edits (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.edit.k.outside | outside | n/a: an edit changes answers in the app; it sends nothing out and notifies no one |
| legal-review-answer.edit.k.who-may | who-may | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.edit.k.server-check | server-check | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.edit.k.time | time | legal-review-answer.edit.r.answer-changed-undo |
| legal-review-answer.edit.k.empty-input | empty-input | legal-review-answer.edit.r.empty-unchanged-input-changes-nothing |
| legal-review-answer.edit.k.bad-input | bad-input | legal-review-answer.edit.r.date-native-date-picker-typed-jun |
| legal-review-answer.edit.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.edit.k.changed-while-open | changed-while-open | legal-review-answer.edit.r.the-later-save-wins |
| legal-review-answer.edit.k.read-cap | read-cap | n/a: it reads one answer, its row and its column's type and options; no list of rows is read |
| legal-review-answer.edit.k.read-only | read-only | legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer |
| legal-review-answer.edit.k.unreadable | unreadable | legal-review-answer.r.unreadable-cells-are-not-reviewed |
| legal-review-answer.edit.k.column-type-changed | column-type-changed | n/a: an answer is always edited in the field of its column's type at the moment Edit is pressed; a column whose type changes is read again (legal-review-column.edit.r.unticked-re-run-reads-every-answer) |

`bad-input` and `column-type-changed` are kinds no CASES.md row asks. `read-only` and `unreadable` are as on
legal-review-answer.verify.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.edit.t.answer-changed | screen.review-cell-card.edit-field | Answer changed | the new answer is in place, Verified by this person, any flag removed; Undo for 10 seconds puts back the old answer with its state | legal-review-answer.edit.r.answer-changed-undo | n/a: no code yet |
| legal-review-answer.edit.t.enter-a-real-date | screen.review-cell-card.edit-field | Enter a real date, for example 30 Jun 2027. | the date typed is not one of the accepted forms, or not a real date; nothing is saved and the field stays open | legal-review-answer.edit.r.date-native-date-picker-typed-jun | n/a: no code yet |
| legal-review-answer.edit.t.enter-a-number | screen.review-cell-card.edit-field | Enter a number, for example 60 days. | the Number answer holds no number; nothing is saved and the field stays open | legal-review-answer.edit.r.number-must-hold-number-period-may | n/a: no code yet |
| legal-review-answer.edit.t.add-the-currency | screen.review-cell-card.edit-field | Add the currency, for example USD 250,000. | the Currency answer is a bare number; nothing is saved until a currency is added | legal-review-answer.edit.r.currency-amount-currency-usd-rule-words | n/a: no code yet |
| legal-review-answer.edit.t.changed-just-now | screen.review-cell-card.edit-field | <name> changed this answer just now. | someone else saved an edit of this answer after this person's own; theirs is the answer now, and the card shows it | legal-review-answer.edit.r.the-later-save-wins | n/a: no code yet |
| legal-review-answer.edit.t.history-edited | screen.review-side-panel.tab-history | Edited by <name> · Clavia read <value> | History's line for an edit: who changed the answer and what Clavia's reading had been, with Restore this answer under it | legal-review-answer.edit.r.history-edited-name-clavia-read-value | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-edit-while-choices-wait
blocks: [legal-review-answer.edit.r.an-edit-while-choices-wait]
ask: A person edits an answer that holds two possible answers (each with Use), or whose re-run found a different answer that waits for Accept or Reject. What happens to the two choices, or to the waiting reading, when the edit is saved?
options: [the edit settles them: the two choices are dropped, and a waiting re-run reading is dropped as a Reject would (recommended) | they stay: the two choices and the waiting reading still show under the edited answer until someone picks]
recommended: the edit settles them: the two choices are dropped, and a waiting re-run reading is dropped as a Reject would
default_if_no_answer: the edit settles them: the two choices are dropped, and a waiting re-run reading is dropped as a Reject would
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: the edit settles them: the two choices are dropped, and a waiting re-run reading is dropped as a Reject would, carried into legal-review-answer.edit.r.an-edit-while-choices-wait
```
