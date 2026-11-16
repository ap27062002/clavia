---
id: book.answer-legal-repository-field-edit
kind: generated
title: What happens when someone does this: Correct the value of one custom field
status: generated
---

# What happens when: Correct the value of one custom field

Action `legal-repository-field.edit`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-field/edit.md](../part-6-vault/legal-repository-field/edit.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Clear" on Document details page (ours: the custom date calendar, under the grid, beside Today, only while the field holds a day; the same link as End date's calendar (see screen.repository-details.end-date-clear)); "a day of the month" on Document details page (ours: the custom date calendar's grid; Intake's own date picker (see screen.intake-list.due-button)); "Today" on Document details page (ours: the custom date calendar, under the grid; Intake's own date picker (see screen.intake-list.due-button)); "the value in a text input; Enter saves" on Document details page (ours: the box under the value); "Save, off while the text matches the saved value; on for an emptied box, which clears the value" on Document details page (ours: the box under the value, beside Cancel).
- **Where the code starts it:** `screen.repository-details.custom-text-save`, `screen.repository-details.custom-text-input`, `screen.repository-details.custom-date-day`, `screen.repository-details.custom-date-today`, `screen.repository-details.custom-date-clear`.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

On a document's details page, a Legal user clicks a custom field's value and corrects it: a text
value in a small box with Cancel and Save, a date value on a small calendar. A custom field is one item
of its document's list (legal-repository-document.f.custom-fields,
legal-repository-field.r.custom-fields-are-a-list-in-the-document), so the edit writes the
document's row: the new value in that one item, and the document's Last updated, which moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a short message confirms it.
Only the value changes: the key, its kind, its place in the list and the passage it was read from
stay. A Legal user may also clear a value: a text value by saving an emptied box, a date value by
its calendar's Clear, as End date's calendar has; the field then keeps showing, blank
(legal-repository-field.r.a-cleared-pair-still-shows). No one may add or remove a custom field
(legal-repository-field.r.values-are-edited-never-added-or-removed), and only one editor is open
at a time (legal-repository-field.r.only-one-editor-is-open). Nothing of this is built yet.

(from [part-6-vault/legal-repository-field/edit.md](../part-6-vault/legal-repository-field/edit.md))

## 2. Rules it follows

#### legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save · A changed text value saves on Enter or Save
**When** a Legal user changes a text value and presses Enter or Save, **the system shall** save the new value on the custom field, close the box, show "<Field> updated.", and move the document's Last updated.
- Status: decided.
- Example legal-repository-field.edit.x.notice-period-corrected: Given the "Alpen Bank AG MSA" has the custom field Notice period, "30 days", and Last updated 1 Nov 2026. When on 12 Nov 2026 Ravi clicks it, types "90 days" and presses Enter. Then the box closes and the message reads "Notice period updated."; read back: Priya opens the same document later and sees Notice period "90 days" and Last updated 12 Nov 2026.

#### legal-repository-field.edit.r.save-is-off-only-when-unchanged · Save is off only while the text matches the saved value; an emptied box clears it
**If** the text in the box is the same as the saved value, **then the system shall** keep Save off and let Enter save nothing; **if** the box is emptied and the saved value was not already blank, **then the system shall** turn Save on, and saving it shall clear the custom field, show "<Field> cleared.", and keep the field showing with the same blank placeholder as any other empty field (legal-repository-field.r.a-cleared-pair-still-shows); a blank value sent to the server without the screen shall clear the field the same way.
- Status: decided; answered: q.legal-repository-field-clear-a-text-value.
- Example legal-repository-field.edit.x.a-value-is-cleared: Given Governing law reads "England and Wales". When Ravi opens its box, deletes all the text, and presses Enter. Then Save turns on once the box is empty, since the saved value was not already blank; the box closes, the message reads "Governing law cleared.", and the field's value is blank; read back: after a reload, Governing law still shows, with "—" like any other empty field.
- Example legal-repository-field.edit.x.enter-on-an-already-empty-value: Given Governing law was cleared earlier and reads "—". When Ravi opens its box, which is already empty, and presses Enter. Then Save stays off, since the text matches the saved (blank) value, and nothing is saved.

#### legal-repository-field.edit.r.spaces-around-a-value · Spaces around a text value are trimmed
**If** a typed text value has spaces at its start or end, **then the system shall** trim them before it compares and saves, so a value of only spaces counts as empty and a value that differs only by those spaces counts as unchanged.
- Status: decided.
- Example legal-repository-field.edit.x.only-spaces: Given Payment terms reads "Net 30". When Ravi types "  Net 30  " in one try, then only spaces in another. Then both times Save stays off, and the value stays "Net 30".

#### legal-repository-field.edit.r.a-text-edit-is-dropped · Escape, Cancel or a click outside drops a text edit
**If** the person presses Escape, picks Cancel or clicks outside the box, **then the system shall** close the box and drop the change, saving nothing.
- Status: decided.
- Example legal-repository-field.edit.x.cancelled-text: Given Ravi has typed "Net 45" over Payment terms' "Net 30" and not saved. When he clicks outside the box. Then the box closes and Payment terms still reads "Net 30"; no message shows and Last updated does not move.

#### legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked · A date value saves the moment a day is picked
**When** a Legal user opens a date value, **the system shall** show a small calendar on the month of the current value, with the current date marked; **when** they pick a day, it shall save that day at once, close the calendar, show "<Field> set to <date>." and move the document's Last updated; Escape shall close it with no change.
- Status: decided.
- Example legal-repository-field.edit.x.a-payment-date-moved: Given a DPA's custom field First payment date is 15 Jan 2027. When Priya clicks it; the calendar opens on January 2027, with 15 marked; she picks 31 Jan 2027. Then the calendar closes and the message reads "First payment date set to 31 Jan 2027."; read back: after a reload of the page, First payment date reads 31 Jan 2027.

#### legal-repository-field.edit.r.a-date-clears-like-end-date · A custom date value is cleared by its calendar's Clear, as End date is
**While** a custom date value holds a day, **the system shall** show a "Clear" link beside "Today" in its calendar, the same link End date's calendar has; **when** a Legal user clicks it, **the system shall** close the calendar, clear the value with the same blank value a cleared text field sends, show "<Field> cleared.", move the document's Last updated, and keep the field showing with the same blank placeholder (legal-repository-field.r.a-cleared-pair-still-shows), from which a day can be picked again. While the value is already blank, no Clear shows. A viewer sees the value only, with no calendar and no Clear (legal-repository-document.r.viewer-and-editor). A failed clear leaves the day on screen, with the reason (legal-repository-field.edit.r.the-value-and-last-updated-save-together).
- Status: decided; answered: q.legal-repository-field-clear-a-date-value.
- Example legal-repository-field.edit.x.a-date-is-cleared: Given a DPA's custom field First payment date reads 15 Jan 2027. When Priya clicks it and, in its calendar, clicks Clear. Then the calendar closes and the message reads "First payment date cleared."; read back: after a reload, First payment date still shows, with "—"; its calendar now shows Today but no Clear, and picking 31 Jan 2027 saves that day.

#### legal-repository-field.edit.r.picking-the-same-day · Picking the day already saved changes nothing
**If** the person picks the day the value already holds, **then the system shall** close the calendar with no save, no message and no move of Last updated.
- Status: decided.
- Example legal-repository-field.edit.x.the-same-day-again: Given First payment date is 15 Jan 2027, and Last updated is 1 Nov 2026. When Priya opens the calendar and picks 15 Jan 2027. Then the calendar closes, no message shows, and Last updated stays 1 Nov 2026.

#### legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does · The calendar's Today link picks and saves today, as Intake's picker does
**When** the person clicks the calendar's "Today" link, **the system shall** pick today and save it at once, as picking that day does and as Intake's own date picker does.
- Status: decided.
- Example legal-repository-field.edit.x.today-is-clicked: Given today is 12 Nov 2026, and a custom field Effective date reads 1 Oct 2026. When Priya opens its calendar on October 2026 and clicks Today. Then the calendar closes and the message reads "Effective date set to 12 Nov 2026."; read back: after a reload, Effective date reads 12 Nov 2026.

#### legal-repository-field.edit.r.the-value-and-last-updated-save-together · The value and Last updated are saved in one write of the document row
**When** a value is saved, **the system shall** write the item's new value and the document's Last updated in one write of the document's row, so either both change or neither does; a write that fails leaves the old value on screen with the reason.
- Status: decided; answered: q.legal-repository-field-edit-half-saved.
- Example legal-repository-field.edit.x.the-write-fails: Given Liability cap reads "1,000,000", and Last updated is 1 Nov 2026. When Ravi saves "2,000,000" and the write does not reach the store. Then the page shows "1,000,000" again with the reason the save failed; read back: on reopening the document, Liability cap is "1,000,000" and Last updated is still 1 Nov 2026.

#### legal-repository-field.edit.r.a-save-on-a-document-that-is-gone · A save on a document that was deleted is refused
**If** the document was deleted or erased, or is held for delete inside the Undo window, while its details page was open, **then the system shall** refuse the save, keep nothing, and show the page's document as deleted (conv.deleted-link.r.a-deleted-link-reads-as-deleted).
- Status: decided.
- Example legal-repository-field.edit.x.deleted-while-editing: Given Ravi has the "Birch NDA" open and is typing a new Term; Priya deletes the "Birch NDA" from the list, and its Undo message goes. When Ravi presses Save. Then the save is refused and nothing is written; his page shows the document as deleted.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-field.history.none](../part-6-vault/legal-repository-field/00-about.md): none: an edit leaves no history, audit, log or activity row; the value before it is gone, though the list item still holds the value as first read. Only the document's Last updated moves (legal-repository-document.r.last-updated-moves-on-every-change). Change history is planned for later (feat.repository-details.scope.change-history). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-field.edit.x.the-write-fails](../part-6-vault/legal-repository-field/edit.md). Given Liability cap reads "1,000,000", and Last updated is 1 Nov 2026. When Ravi saves "2,000,000" and the write does not reach the store. Then the page shows "1,000,000" again with the reason the save failed; read back: on reopening the document, Liability cap is "1,000,000" and Last updated is still 1 Nov 2026.
- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, a custom field is never copied.
- **deleted-link**: [legal-repository-field.edit.r.a-save-on-a-document-that-is-gone](../part-6-vault/legal-repository-field/edit.md) · A save on a document that was deleted is refused (decided).
- **empty-input**: [legal-repository-field.edit.r.save-is-off-only-when-unchanged](../part-6-vault/legal-repository-field/edit.md) · Save is off only while the text matches the saved value; an emptied box clears it (decided; answered: q.legal-repository-field-clear-a-text-value).
- **input-while-busy**: [legal-repository-field.edit.r.a-text-edit-is-dropped](../part-6-vault/legal-repository-field/edit.md) · Escape, Cancel or a click outside drops a text edit (decided).
- **outside**: n/a, the value is saved in the app, and nothing is sent out of it.
- **part-done**: [legal-repository-field.edit.r.the-value-and-last-updated-save-together](../part-6-vault/legal-repository-field/edit.md) · The value and Last updated are saved in one write of the document row (decided; answered: q.legal-repository-field-edit-half-saved).
- **read-cap**: n/a, it reads the one document row whose list holds the custom field, to check it is still there and unchanged; one row.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the value is saved at once, and nothing about it waits on a clock.
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

- screen.repository-details.custom-text-save shows: <Field> updated.. What really happens: not built yet, so nothing shows today; once built, the value is saved and the document's Last updated moves (rule [legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save](../part-6-vault/legal-repository-field/edit.md)).
- screen.repository-details.custom-date-day shows: <Field> set to <date>.. What really happens: not built yet, so nothing shows today; once built, the date is saved and the document's Last updated moves (rule [legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked](../part-6-vault/legal-repository-field/edit.md)).
- screen.repository-details.custom-text-save shows: Save, off. What really happens: not built yet, so nothing shows today; once built, nothing can be saved while the text matches the saved value; an emptied box turns Save on (rule [legal-repository-field.edit.r.save-is-off-only-when-unchanged](../part-6-vault/legal-repository-field/edit.md)).
- screen.repository-details.custom-date-clear shows: <Field> cleared.. What really happens: not built yet, so nothing shows today; once built, the date is cleared, the row shows "—" and the document's Last updated moves (rule [legal-repository-field.edit.r.a-date-clears-like-end-date](../part-6-vault/legal-repository-field/edit.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.last-updated-moves-on-every-change](../part-6-vault/legal-repository-document/00-about.md) · Every change to a document moves Last updated (decided).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-field-clear-a-date-value](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A custom date value opens a calendar with no box to empty. How does a Legal user clear it? If no answer: the calendar has a Clear link beside Today, as End date's calendar has, shown only while the field holds a day; Clear empties the value, and the field keeps showing with the same blank placeholder.
- [q.legal-repository-field-clear-a-text-value](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A Legal user empties a custom text value's box. Does Save turn on, so saving clears the value, and does the field still show once cleared? If no answer: Save turns on for an emptied box when the saved value was not already blank; saving clears the value, and the field keeps showing with the same blank placeholder as other empty fields.
- [q.legal-repository-field-edit-document-gone](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A Legal user saves a custom field while another has deleted the document for good, or the retention erase has taken it. What happens? If no answer: the save is refused, nothing is written, and the page shows the document as deleted.
- [q.legal-repository-field-edit-half-saved](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A custom field is an item of its document's list, kept in the document row beside Last updated. Saving one writes the item's value and Last updated. Is that one write of the row, or can one be saved without the other? If no answer: one write of the document row, and a failed write leaves both as they were, with the reason on screen.
- [q.legal-repository-field-edit-same-day](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): On a custom date value's calendar, the person picks the day the value already holds. Is that a save? If no answer: no: the calendar closes with no save, no message and no move of Last updated, as picking the current value in a Document Field's dropdown does.
- [q.legal-repository-field-edit-spaces](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A Legal user types a custom text value with spaces at its start or end, or only spaces. What is saved? If no answer: the spaces at both ends are trimmed first, so only spaces counts as empty and Save stays off.
- [q.legal-repository-field-today-link-saves](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A custom date value's calendar has a Today link. Does it pick and save today, or only move the calendar to this month? If no answer: it picks and saves today, as picking a day does.

See also: [the legal-repository-field page](../part-6-vault/legal-repository-field/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
