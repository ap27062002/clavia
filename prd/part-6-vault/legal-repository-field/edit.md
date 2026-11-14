---
id: legal-repository-field.edit
kind: action
thing: legal-repository-field
verb: update
title: Correct the value of one custom field
feature: feat.repository-details.scope.custom-fields
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.repository-details.custom-text-save, screen.repository-details.custom-text-input, screen.repository-details.custom-date-day, screen.repository-details.custom-date-today]
started_by: []
touches: []
writes_fields: [legal-repository-field.f.value, legal-repository-document.f.custom-fields, legal-repository-document.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-repository-field.edit.r.the-today-link-saves-today -> legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does, legal-repository-field.edit.r.the-today-link-moves-to-this-month -> legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does]
---

# Correct the value of one custom field

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-repository-field-edit.md](../../answers/legal-repository-field-edit.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On a document's details page, a Legal user clicks a custom field's value and corrects it: a text
value in a small box with Cancel and Save, a date value on a small calendar. A custom field is one item
of its document's list (legal-repository-document.f.custom-fields,
legal-repository-field.r.custom-fields-are-a-list-in-the-document), so the edit writes the
document's row: the new value in that one item, and the document's Last updated, which moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a short message confirms it.
Only the value changes: the key, its kind, its place in the list and the passage it was read from
stay. No one may add or remove a custom field
(legal-repository-field.r.values-are-edited-never-added-or-removed), and only one editor is open
at a time (legal-repository-field.r.only-one-editor-is-open). Nothing of this is built yet.

## 2. Rules

#### legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save · A changed text value saves on Enter or Save
**When** a Legal user changes a text value and presses Enter or Save, **the system shall** save the new value on the custom field, close the box, show "<Field> updated.", and move the document's Last updated.

```rule
id: legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save
ears: event
uses: [legal-repository-field.f.value, legal-repository-field.f.kind, legal-repository-document.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.notice-period-corrected]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Enter or Save keeps it and shows"
  - pm:request-2026-11-12-repository.md "Every save moves Last updated to today."
  - pm:request-2026-11-12-repository.md "Values can be edited (11.6)."
```

#### legal-repository-field.edit.r.save-is-off-until-the-text-changes · Save is off until the text has changed and is not empty
**If** the text in the box is the same as the saved value, or is empty, **then the system shall** keep Save off and let Enter save nothing; a blank value sent without the screen shall be refused at the server too, since a custom field never holds a blank value (legal-repository-field.r.only-pairs-with-a-value-show).

```rule
id: legal-repository-field.edit.r.save-is-off-until-the-text-changes
ears: unwanted
uses: [legal-repository-field.f.value]
cases: [empty-input, bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.the-value-is-emptied]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Save is off until the text has changed and is not empty."
  - pm:request-2026-11-12-repository.md "Only pairs with a value are shown."
```

#### legal-repository-field.edit.r.spaces-around-a-value · Spaces around a text value are trimmed
**If** a typed text value has spaces at its start or end, **then the system shall** trim them before it compares and saves, so a value of only spaces counts as empty and a value that differs only by those spaces counts as unchanged.

```rule
id: legal-repository-field.edit.r.spaces-around-a-value
ears: unwanted
uses: [legal-repository-field.f.value]
cases: [bad-input, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.only-spaces]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Trim both ends first; only spaces counts as empty and Save stays off"
  - pm:request-2026-11-12-repository.md "Save is off until the text has changed and is not empty."
```

#### legal-repository-field.edit.r.a-text-edit-is-dropped · Escape, Cancel or a click outside drops a text edit
**If** the person presses Escape, picks Cancel or clicks outside the box, **then the system shall** close the box and drop the change, saving nothing.

```rule
id: legal-repository-field.edit.r.a-text-edit-is-dropped
ears: unwanted
uses: [legal-repository-field.f.value]
cases: [input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.cancelled-text]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Escape, Cancel or a click outside drops the change."
```

#### legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked · A date value saves the moment a day is picked
**When** a Legal user opens a date value, **the system shall** show a small calendar on the month of the current value, with the current date marked; **when** they pick a day, it shall save that day at once, close the calendar, show "<Field> set to <date>." and move the document's Last updated; Escape shall close it with no change.

```rule
id: legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked
ears: event
uses: [legal-repository-field.f.value, legal-repository-field.f.kind, legal-repository-document.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.a-payment-date-moved]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "clicking opens a small calendar on the month of the current date"
  - pm:request-2026-11-12-repository.md "Picking a day saves at once and shows"
  - pm:request-2026-11-12-repository.md "Escape closes it without a change."
```

The calendar is Intake's own date picker, the one behind screen.intake-list.due-button, in look and
keys (pm:request-2026-11-12-repository.md "but make sure this calendar picker and all is same as it is for the intake fields").
Its Today link saves today too, as Intake's does (legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does).

#### legal-repository-field.edit.r.picking-the-same-day · Picking the day already saved changes nothing
**If** the person picks the day the value already holds, **then the system shall** close the calendar with no save, no message and no move of Last updated.

```rule
id: legal-repository-field.edit.r.picking-the-same-day
ears: unwanted
uses: [legal-repository-field.f.value]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.the-same-day-again]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "No, nothing happens"
  - pm:request-2026-11-12-repository.md "Picking the current value just closes it. Escape or a click outside closes it without a change."
```

#### legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does · The calendar's Today link picks and saves today, as Intake's picker does
**When** the person clicks the calendar's "Today" link, **the system shall** pick today and save it at once, as picking that day does and as Intake's own date picker does.

```rule
id: legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does
ears: event
uses: [legal-repository-field.f.value]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.today-is-clicked]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Intake's date picker saves today when Today is clicked, while the earlier answer said Today only scrolls. Which wins?"
  - pm:request-2026-11-12-repository.md "Match Intake exactly"
  - fe:clavia/shared/DatePicker.tsx "onClick={() => choose(new Date())}"
```

#### legal-repository-field.edit.r.the-value-and-last-updated-save-together · The value and Last updated are saved in one write of the document row
**When** a value is saved, **the system shall** write the item's new value and the document's Last updated in one write of the document's row, so either both change or neither does; a write that fails leaves the old value on screen with the reason.

```rule
id: legal-repository-field.edit.r.the-value-and-last-updated-save-together
ears: event
uses: [legal-repository-field.f.value, legal-repository-document.f.custom-fields, legal-repository-document.f.last-updated]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-field-edit-half-saved]
examples: [legal-repository-field.edit.x.the-write-fails]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Every save moves Last updated to today."
  - pm:answers.md "one write of the document row, and a failed write leaves both as they were, with the reason on screen"
```

#### legal-repository-field.edit.r.a-save-on-a-document-that-is-gone · A save on a document that was deleted is refused
**If** the document was deleted or erased, or is held for delete inside the Undo window, while its details page was open, **then the system shall** refuse the save, keep nothing, and show the page's document as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

```rule
id: legal-repository-field.edit.r.a-save-on-a-document-that-is-gone
ears: unwanted
uses: [legal-repository-document.f.custom-fields]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.edit.x.deleted-while-editing]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "The save is refused, nothing is written, and the page shows the document as deleted"
  - pm:request-2026-11-12-repository.md "It is removed from the repository for everyone."
```

## 3. Examples

```example
id: legal-repository-field.edit.x.notice-period-corrected
rules: [legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save]
case: edit
states: []
given:
  - the "Alpen Bank AG MSA" has the custom field Notice period, "30 days", and Last updated 1 Nov 2026
when: on 12 Nov 2026 Ravi clicks it, types "90 days" and presses Enter
then:
  - the box closes and the message reads "Notice period updated."
  - read back: Priya opens the same document later and sees Notice period "90 days" and Last updated 12 Nov 2026
proof: none
```

```example
id: legal-repository-field.edit.x.the-value-is-emptied
rules: [legal-repository-field.edit.r.save-is-off-until-the-text-changes]
case: empty-input
states: []
given:
  - Governing law reads "England and Wales"
when: Ravi opens its box, deletes all the text, then presses Enter
then:
  - Save stays off and Enter saves nothing
  - the value is still "England and Wales"
proof: none
```

```example
id: legal-repository-field.edit.x.only-spaces
rules: [legal-repository-field.edit.r.spaces-around-a-value]
case: bad-input
states: []
given:
  - Payment terms reads "Net 30"
when: Ravi types "  Net 30  " in one try, then only spaces in another
then:
  - both times Save stays off, and the value stays "Net 30"
proof: none
```

```example
id: legal-repository-field.edit.x.cancelled-text
rules: [legal-repository-field.edit.r.a-text-edit-is-dropped]
case: input-while-busy
states: []
given:
  - Ravi has typed "Net 45" over Payment terms' "Net 30" and not saved
when: he clicks outside the box
then:
  - the box closes and Payment terms still reads "Net 30"
  - no message shows and Last updated does not move
proof: none
```

```example
id: legal-repository-field.edit.x.a-payment-date-moved
rules: [legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked]
case: edit
states: []
given:
  - a DPA's custom field First payment date is 15 Jan 2027
when: Priya clicks it; the calendar opens on January 2027, with 15 marked; she picks 31 Jan 2027
then:
  - the calendar closes and the message reads "First payment date set to 31 Jan 2027."
  - read back: after a reload of the page, First payment date reads 31 Jan 2027
proof: none
```

```example
id: legal-repository-field.edit.x.the-same-day-again
rules: [legal-repository-field.edit.r.picking-the-same-day]
case: empty-input
states: []
given:
  - First payment date is 15 Jan 2027, and Last updated is 1 Nov 2026
when: Priya opens the calendar and picks 15 Jan 2027
then:
  - the calendar closes, no message shows, and Last updated stays 1 Nov 2026
proof: none
```

```example
id: legal-repository-field.edit.x.today-is-clicked
rules: [legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does]
case: edit
states: []
given:
  - today is 12 Nov 2026, and a custom field Effective date reads 1 Oct 2026
when: Priya opens its calendar on October 2026 and clicks Today
then:
  - the calendar closes and the message reads "Effective date set to 12 Nov 2026."
  - read back: after a reload, Effective date reads 12 Nov 2026
proof: none
```

```example
id: legal-repository-field.edit.x.the-write-fails
rules: [legal-repository-field.edit.r.the-value-and-last-updated-save-together]
case: call-fails
states: []
given:
  - Liability cap reads "1,000,000", and Last updated is 1 Nov 2026
when: Ravi saves "2,000,000" and the write does not reach the store
then:
  - the page shows "1,000,000" again with the reason the save failed
  - read back: on reopening the document, Liability cap is "1,000,000" and Last updated is still 1 Nov 2026
proof: none
```

```example
id: legal-repository-field.edit.x.deleted-while-editing
rules: [legal-repository-field.edit.r.a-save-on-a-document-that-is-gone]
case: deleted-link
states: []
given:
  - Ravi has the "Birch NDA" open and is typing a new Term; Priya deletes the "Birch NDA" from the list, and its Undo message goes
when: Ravi presses Save
then:
  - the save is refused and nothing is written
  - his page shows the document as deleted
proof: none
```

## 4. Ripple
None: the action changes no link. It writes one item of its document's list of custom fields and
that document's Last updated, both in the document's own row.

## 5. People part way through
None: a custom field has no part-way state, and no reach row names one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-repository-field.edit.k.same-time | same-time | legal-repository-document.r.two-people-change-one-document |
| legal-repository-field.edit.k.copy | copy | n/a: a custom field is never copied |
| legal-repository-field.edit.k.outside | outside | n/a: the value is saved in the app, and nothing is sent out of it |
| legal-repository-field.edit.k.who-may | who-may | legal-repository-document.r.only-legal-roles-use-the-repository |
| legal-repository-field.edit.k.server-check | server-check | legal-repository-document.r.every-call-is-checked-at-the-server |
| legal-repository-field.edit.k.time | time | n/a: the value is saved at once, and nothing about it waits on a clock |
| legal-repository-field.edit.k.part-done | part-done | legal-repository-field.edit.r.the-value-and-last-updated-save-together |
| legal-repository-field.edit.k.call-fails | call-fails | legal-repository-field.edit.x.the-write-fails |
| legal-repository-field.edit.k.changed-while-open | changed-while-open | legal-repository-document.r.two-people-change-one-document |
| legal-repository-field.edit.k.input-while-busy | input-while-busy | legal-repository-field.edit.r.a-text-edit-is-dropped |
| legal-repository-field.edit.k.empty-input | empty-input | legal-repository-field.edit.r.save-is-off-until-the-text-changes |
| legal-repository-field.edit.k.deleted-link | deleted-link | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone |
| legal-repository-field.edit.k.read-cap | read-cap | n/a: it reads the one document row whose list holds the custom field, to check it is still there and unchanged; one row |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-field.edit.t.text-saved | screen.repository-details.custom-text-save | <Field> updated. | not built yet, so nothing shows today; once built, the value is saved and the document's Last updated moves | legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save | no |
| legal-repository-field.edit.t.date-saved | screen.repository-details.custom-date-day | <Field> set to <date>. | not built yet, so nothing shows today; once built, the date is saved and the document's Last updated moves | legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked | no |
| legal-repository-field.edit.t.save-off | screen.repository-details.custom-text-save | Save, off | not built yet, so nothing shows today; once built, nothing can be saved until the text has changed and is not empty | legal-repository-field.edit.r.save-is-off-until-the-text-changes | no |

## 8. Open questions

```question
id: q.legal-repository-field-today-link-saves
blocks: [legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does]
ask: A custom date value's calendar has a Today link. Does it pick and save today, or only move the calendar to this month?
options: [it picks and saves today, as picking a day does; it only moves the calendar to this month, and the person then picks a day]
recommended: it picks and saves today, as picking a day does
default_if_no_answer: it picks and saves today, as picking a day does
door: two-way
level: edge
who: [product]
status: answered
answer: it picks and saves today, as Intake's picker does; this replaces the earlier 'only scrolls' answer — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Match Intake exactly", on the line pm:request-2026-11-12-repository.md "Intake's date picker saves today when Today is clicked, while the earlier answer said Today only scrolls. Which wins?"
```

```question
id: q.legal-repository-field-edit-spaces
blocks: [legal-repository-field.edit.r.spaces-around-a-value]
ask: A Legal user types a custom text value with spaces at its start or end, or only spaces. What is saved?
options: [the spaces at both ends are trimmed first, so only spaces counts as empty and Save stays off; the text is saved exactly as typed]
recommended: the spaces at both ends are trimmed first, so only spaces counts as empty and Save stays off
default_if_no_answer: the spaces at both ends are trimmed first, so only spaces counts as empty and Save stays off
door: two-way
level: edge
who: [product]
status: answered
answer: the spaces at both ends are trimmed first, so only spaces counts as empty and Save stays off — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Trim both ends first; only spaces counts as empty and Save stays off"
```

```question
id: q.legal-repository-field-edit-same-day
blocks: [legal-repository-field.edit.r.picking-the-same-day]
ask: On a custom date value's calendar, the person picks the day the value already holds. Is that a save?
options: [no: the calendar closes with no save, no message and no move of Last updated, as picking the current value in a Document Field's dropdown does; yes: it saves, shows the message and moves Last updated]
recommended: no: the calendar closes with no save, no message and no move of Last updated, as picking the current value in a Document Field's dropdown does
default_if_no_answer: no: the calendar closes with no save, no message and no move of Last updated, as picking the current value in a Document Field's dropdown does
door: two-way
level: edge
who: [product]
status: answered
answer: no: the calendar closes with no save, no message and no move of Last updated — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "No, nothing happens"
```

```question
id: q.legal-repository-field-edit-half-saved
blocks: [legal-repository-field.edit.r.the-value-and-last-updated-save-together]
ask: A custom field is an item of its document's list, kept in the document row beside Last updated. Saving one writes the item's value and Last updated. Is that one write of the row, or can one be saved without the other?
options: [one write of the document row, and a failed write leaves both as they were, with the reason on screen; the value is saved first and Last updated is moved after, and a failed second step is retried]
recommended: one write of the document row, and a failed write leaves both as they were, with the reason on screen
default_if_no_answer: one write of the document row, and a failed write leaves both as they were, with the reason on screen
door: two-way
level: edge
who: [engineering]
status: answered
answer: one write of the document row, and a failed write leaves both as they were, with the reason on screen — pm:answers.md "one write of the document row, and a failed write leaves both as they were, with the reason on screen". Decided by Sujal Aggarwal, 2026-11-14
```

```question
id: q.legal-repository-field-edit-document-gone
blocks: [legal-repository-field.edit.r.a-save-on-a-document-that-is-gone]
ask: A Legal user saves a custom field while another has deleted the document for good, or the retention erase has taken it. What happens?
options: [the save is refused, nothing is written, and the page shows the document as deleted; the save is refused with a general error and the page stays as it is]
recommended: the save is refused, nothing is written, and the page shows the document as deleted
default_if_no_answer: the save is refused, nothing is written, and the page shows the document as deleted
door: two-way
level: edge
who: [product]
status: answered
answer: the save is refused, nothing is written, and the page shows the document as deleted — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "The save is refused, nothing is written, and the page shows the document as deleted"
```
