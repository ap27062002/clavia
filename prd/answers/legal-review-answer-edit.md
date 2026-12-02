---
id: book.answer-legal-review-answer-edit
kind: generated
title: What happens when someone does this: Edit an answer by hand
status: generated
---

# What happens when: Edit an answer by hand

Action `legal-review-answer.edit`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-answer/edit.md](../part-10-review-tables/legal-review-answer/edit.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "the answer's field, by its type; Enter or clicking away saves, Escape cancels" on Cell card (ours: the card's answer, while it is edited); "Not applicable" on Cell card (ours: the edit field's own choices, second); "Not found" on Cell card (ours: the edit field's own choices, first); "Edit, then the answer's field" on Document view (ours: an open entry's Answer line, on the right); "no words: a double-click on an answer cell" on The review table (ours: the grid's answer cells; Enter or clicking away saves, Escape cancels); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) kind on Answer history events; the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell; the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell; the Verified — a person has checked it against the document kind on Statuses of a review-table cell.
- **Where the code starts it:** `screen.review-cell-card.edit-field`, `screen.review-cell-card.not-found`, `screen.review-cell-card.not-applicable`, `screen.review-table.cell-edit-in-place`, `screen.review-document-view.entry-edit`.
- **Its own rules:** 22 (22 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-10-review-tables/legal-review-answer/edit.md](../part-10-review-tables/legal-review-answer/edit.md))

## 2. Rules it follows

#### legal-review-answer.edit.r.edit-turns-the-answer-into-its-field · Edit turns the answer into its field
**When** a person who may review the row presses the pencil on the answer in its card (Edit answer), or Edit on its entry in the answers panel, **the system shall** turn the answer into the field for its column's answer type, holding the current answer; Enter or clicking away saves it, and Escape cancels and leaves the answer as it was.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.the-field-offers-not-found-and-not-applicable · The field offers Not found and Not applicable
**While** an answer is being edited, **the system shall** offer Not found and Not applicable beside the field, whatever the column's answer type.
- Status: decided.
- Example legal-review-answer.edit.x.matt-marks-not-applicable: Given Kestrel NDA's Notice period reads 30 days; the NDA does not renew. When Matt presses the pencil (Edit answer) and picks Not applicable beside the field. Then the answer reads Not applicable and is Verified by Matt; read back: Matt reloads the table; the cell reads Not applicable with the Verified mark, and History reads Edited by Matt Rivera · Clavia read 30 days.

#### legal-review-answer.edit.r.double-click-edits-in-place · A double-click edits in place
**When** a person who may review the row double-clicks a cell, **the system shall** turn the answer into its field in the cell itself, without opening the card; Enter or clicking away saves, and Escape cancels; for anyone else a double-click does nothing more than a click.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.edit.x.matt-double-clicks-a-date: Given Quill's Renewal date reads 1 Mar 2027, Not yet verified; Matt has Edit. When Matt double-clicks the cell, types 30/06/2027 and clicks away. Then the cell turned into a date field in place, with no card; the answer is saved as 30 Jun 2027, Verified by Matt; read back: Matt opens the card; it reads 30 Jun 2027.

#### legal-review-answer.edit.r.edit-works-in-the-answers-panel · Edit works in the answers panel as in the card
**When** a person who may review the row presses Edit on an open answer in the document view's answers panel, **the system shall** show the same field as in the card, and save it the same way.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.edit.x.lena-edits-in-review-mode: Given Lena is in review mode on Pylon MSA's Notice period, Needs review, the first of two answers in her queue. When Lena presses Edit on the open entry, types 90 days and presses Enter. Then the panel showed the Number field, as the card does; the answer is 90 days, Verified by Lena; she is moved on to the second answer in her queue; read back: Lena presses ‹ to go back to the table; the toolbar's Review mode hover reads Review your 1.

#### legal-review-answer.edit.r.date-native-date-picker-typed-jun · A Date answer takes a picked or typed date
**If** a person saves a Date answer that is neither picked from the native date picker nor typed as 30 Jun 2027, 30/06/2027, 30.06.2027 or 2027-06-30 for a date that exists, **then the system shall** keep the field open with the message legal-review-answer.edit.t.enter-a-real-date and save nothing; an accepted date is saved as 30 Jun 2027 (legal-review-answer.r.dates-in-answers-read-d-mon-yyyy).
- Status: decided.
- Example legal-review-answer.edit.x.a-date-that-does-not-exist: Given Quill's Renewal date reads 1 Mar 2027. When Matt edits it and types 31 Feb 2027, then presses Enter. Then the field stays open with Enter a real date, for example 30 Jun 2027.; nothing is saved; the answer still reads 1 Mar 2027 and History has no new line.
- Example legal-review-answer.edit.x.matt-double-clicks-a-date: Given Quill's Renewal date reads 1 Mar 2027, Not yet verified; Matt has Edit. When Matt double-clicks the cell, types 30/06/2027 and clicks away. Then the cell turned into a date field in place, with no card; the answer is saved as 30 Jun 2027, Verified by Matt; read back: Matt opens the card; it reads 30 Jun 2027.

#### legal-review-answer.edit.r.number-must-hold-number-period-may · A Number answer must hold a number
**If** a person saves a Number answer that holds no number, **then the system shall** keep the field open with the message legal-review-answer.edit.t.enter-a-number and save nothing; a number may say a period in days, weeks, months or years (60 days, 6 weeks, 3 months).
- Status: decided.
- Example legal-review-answer.edit.x.sixty-is-not-a-number: Given Ridge DPA's Notice period, a Number column, reads 30 days. When Grace edits it to sixty and presses Enter. Then the field stays open with Enter a number, for example 60 days.; nothing is saved.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.currency-amount-currency-usd-rule-words · A Currency answer needs its currency
**If** a person saves a Currency answer that is a bare number, **then the system shall** keep the field open with the message legal-review-answer.edit.t.add-the-currency and save nothing; an amount with a currency (USD 250,000, $250,000, €1m) or a rule in words (12 months of fees) is saved.
- Status: decided.
- Example legal-review-answer.edit.x.a-bare-amount: Given Pylon MSA's Liability cap, a Currency column, reads USD 627,000. When Grace edits it to 250000 and presses Enter. Then the field stays open with Add the currency, for example USD 250,000.; nothing is saved.
- Example legal-review-answer.edit.x.typed-answers-that-save: Given Pylon MSA's Liability cap (Currency), Governing law (Single select: England, New York), Signed by both (Yes / No) and Summary (Free text). When Grace edits the cap to €1m, picks New York in Governing law, picks Yes in Signed by both, and types a new sentence into Summary. Then each is saved and Verified by Grace; Governing law offered only England and New York, with no way to add another option, and Signed by both only Yes and No; read back: Grace reloads the table; the cells read €1m, a New York chip in its option's colour, Yes, and the new sentence.

#### legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options · A Single select or Multi-select answer is picked from its options
**When** a person edits a Single select or Multi-select answer, **the system shall** offer only the column's options, each as a chip in its colour, one to pick for Single select or ticks for Multi-select, and no way to add an option from the cell; new options are added in Edit question (legal-review-column.edit).
- Status: decided.
- Example legal-review-answer.edit.x.typed-answers-that-save: Given Pylon MSA's Liability cap (Currency), Governing law (Single select: England, New York), Signed by both (Yes / No) and Summary (Free text). When Grace edits the cap to €1m, picks New York in Governing law, picks Yes in Signed by both, and types a new sentence into Summary. Then each is saved and Verified by Grace; Governing law offered only England and New York, with no way to add another option, and Signed by both only Yes and No; read back: Grace reloads the table; the cells read €1m, a New York chip in its option's colour, Yes, and the new sentence.

#### legal-review-answer.edit.r.free-text-takes-any-text · Free text takes any text
**When** a person edits a Free text answer, **the system shall** take any text, as typed. There is no Clause text type any more.
- Status: decided.
- Example legal-review-answer.edit.x.typed-answers-that-save: Given Pylon MSA's Liability cap (Currency), Governing law (Single select: England, New York), Signed by both (Yes / No) and Summary (Free text). When Grace edits the cap to €1m, picks New York in Governing law, picks Yes in Signed by both, and types a new sentence into Summary. Then each is saved and Verified by Grace; Governing law offered only England and New York, with no way to add another option, and Signed by both only Yes and No; read back: Grace reloads the table; the cells read €1m, a New York chip in its option's colour, Yes, and the new sentence.

#### legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no · A Yes / No answer is Yes or No
**When** a person edits a Yes / No answer, **the system shall** offer Yes and No to pick one, and take nothing else.
- Status: decided.
- Example legal-review-answer.edit.x.typed-answers-that-save: Given Pylon MSA's Liability cap (Currency), Governing law (Single select: England, New York), Signed by both (Yes / No) and Summary (Free text). When Grace edits the cap to €1m, picks New York in Governing law, picks Yes in Signed by both, and types a new sentence into Summary. Then each is saved and Verified by Grace; Governing law offered only England and New York, with no way to add another option, and Signed by both only Yes and No; read back: Grace reloads the table; the cells read €1m, a New York chip in its option's colour, Yes, and the new sentence.

#### legal-review-answer.edit.r.empty-unchanged-input-changes-nothing · Empty or unchanged input changes nothing
**If** a person saves the field empty, or with the answer it already held, **then the system shall** change nothing: the answer, its review state and its flag stay as they were, no message shows, and History gets no line.
- Status: decided.
- Example legal-review-answer.edit.x.matt-clears-the-field: Given Brightline's Governing law reads England, Not yet verified with Needs review. When Matt edits it, clears the field and presses Enter; then edits it again and saves England unchanged. Then both times nothing changes: the answer reads England, Not yet verified, with Needs review; no message shows; read back: Matt opens History; it has no new line.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces · Saving a changed answer replaces it and verifies it
**When** a person saves a changed answer, **the system shall** put the new answer in place of the old one, set it Verified by that person today, remove any flag and end any Needs review mark, mark it edited by hand (legal-review-answer.f.edited-by-hand), keep Clavia's last reading in legal-review-answer.f.clavias-reading, and leave the unreadable mark as it is.
- Status: decided.
- Uses the test [legal-review-table.c.may-review-the-row](../part-10-review-tables/legal-review-table/00-about.md) (may verify, unverify, flag, edit and restore an answer of this row, and re-run one answer): the table is not read only, and the person is the owner, a Legal Admin or Edit (every row), or Review and the row's assignee (legal-review-row.f.assignee) is them. Never View
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.card-shows-edited-answer-answer-clavia · The card shows the edited answer as the answer
**When** an edited answer is shown in its card, its entry in the answers panel or review mode, **the system shall** show the edited answer as the answer, with Clavia's reasoning and citations still below it.
- Status: decided.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.nothing-on-the-card-says-it-was-edited · Nothing on the card says it was edited
**The system shall** show no mark, tag or words on the card, the cell or the answers panel saying an answer was edited by hand; only History says so (legal-review-answer.r.an-edited-answer-looks-like-any-other).
- Status: decided.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.the-reasoning-stays-after-an-edit · The reasoning stays as Clavia wrote it
**When** an answer is edited, **the system shall** keep its reasoning and citations exactly as Clavia wrote them; they change again only with a new reading of Clavia's (a re-run) or a Restore of one of Clavia's readings.
- Status: decided.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.history-edited-name-clavia-read-value · History says who edited it and what Clavia read
**When** an answer is edited, **the system shall** write the History line legal-review-answer.edit.t.history-edited, naming the person and the value Clavia had read, with Restore this answer under it for who may edit (legal-review-answer.restore).
- Status: decided.
- Example legal-review-answer.edit.x.grace-edits-the-notice-period: Given Pylon MSA's Notice period, a Number column, reads 60 days and is Flagged by Matt; Clavia's reasoning cites clause 14.2; Notice deadline's prompt mentions @Notice period; Pylon's Notice deadline is Not yet verified. When Grace presses the pencil on the answer in the card (Edit answer), types 90 days and presses Enter. Then the card shows 90 days as the answer, Verified, with no flag and with Clavia's reasoning and [1] to clause 14.2 still under it; nothing says it was edited; the message Answer changed shows with Undo; History's newest line reads Edited by Grace Coleman · Clavia read 60 days, with Restore this answer; Pylon's Notice deadline gets the Needs review mark (legal-review-answer.mark-a-mentioning-answer); read back: Matt reloads the table; Pylon's Notice period cell shows 90 days with the Verified mark, and no Flagged mark.

#### legal-review-answer.edit.r.answer-changed-undo · Answer changed shows with Undo
**When** an edit is saved, **the system shall** show the message legal-review-answer.edit.t.answer-changed with Undo (legal-review-table.r.undo-stays-10-seconds); Undo sends a second call that puts back only that answer as it was just before the edit: its value or empty kind, review state, flag, Needs review mark and edited-by-hand mark.
- Status: decided.
- Example legal-review-answer.edit.x.grace-undoes-her-edit: Given Grace has just saved 90 days over Pylon's Flagged 60 days. When Grace presses Undo 6 seconds later. Then the answer reads 60 days again, Flagged by Matt, not Verified and not marked edited by hand; read back: Grace reopens the card; it shows 60 days and Flagged.

#### legal-review-answer.edit.r.only-edit-answer-verifies-editing-comment · Only an edit of the answer verifies
**When** a person edits anything else on the table (a comment, a column, an instruction), **the system shall** leave every answer's review state as it was; only a saved edit of the answer itself verifies it.
- Status: decided.
- Example legal-review-answer.edit.x.matt-edits-his-comment: Given Brightline's Liability cap is Not yet verified; Matt has a comment on it. When Matt edits his comment, and then renames the Liability cap column to Cap. Then the answer stays Not yet verified; no one is recorded as having verified it; read back: Matt reopens the card; it shows Verify, not Verified.

#### legal-review-answer.edit.r.marking-not-found-not-applicable-edit · Marking Not found or Not applicable is an edit
**When** a person picks Not found or Not applicable in the edit field, **the system shall** treat it as an answer edit: empty the value, set the empty kind, and verify it, as legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces says.
- Status: decided.
- Example legal-review-answer.edit.x.matt-marks-not-applicable: Given Kestrel NDA's Notice period reads 30 days; the NDA does not renew. When Matt presses the pencil (Edit answer) and picks Not applicable beside the field. Then the answer reads Not applicable and is Verified by Matt; read back: Matt reloads the table; the cell reads Not applicable with the Verified mark, and History reads Edited by Matt Rivera · Clavia read 30 days.

#### legal-review-answer.edit.r.in-review-mode-a-saved-edit-moves-on · In review mode, a saved edit moves on
**While** a person is in review mode, **when** they save an edit, **the system shall** take the answer out of the queue and move them on to the next answer in it, with the messages of legal-review-answer.verify.r.in-review-mode-verify-moves-on.
- Status: decided.
- Uses the test [legal-review-answer.c.is-in-the-queue](../part-10-review-tables/legal-review-answer/00-about.md) (in the review queue): the answer is counted (legal-review-answer.c.is-counted), and it is Needs review and not verified, or it is Flagged; for a Review person, it is also on a row assigned to them (legal-review-table.c.may-review-the-row)
- Example legal-review-answer.edit.x.lena-edits-in-review-mode: Given Lena is in review mode on Pylon MSA's Notice period, Needs review, the first of two answers in her queue. When Lena presses Edit on the open entry, types 90 days and presses Enter. Then the panel showed the Number field, as the card does; the answer is 90 days, Verified by Lena; she is moved on to the second answer in her queue; read back: Lena presses ‹ to go back to the table; the toolbar's Review mode hover reads Review your 1.

#### legal-review-answer.edit.r.the-later-save-wins · Two people editing one answer: the later save wins
**When** two people save an edit of the same answer a moment apart, **the system shall** keep the later save as the answer, and show the earlier editor, in their open card, legal-review-answer.edit.t.changed-just-now with the new answer.
- Status: decided.
- Example legal-review-answer.edit.x.grace-and-matt-edit-at-once: Given Grace and Matt both have Pylon MSA's Notice period open, reading 60 days. When Grace saves 90 days, and a moment later Matt saves 45 days. Then the answer is 45 days, Verified by Matt; Grace's card shows 45 days and Matt Rivera changed this answer just now.; read back: Grace reopens the card; History reads Edited by Matt Rivera, above Edited by Grace Coleman · Clavia read 60 days.

#### legal-review-answer.edit.r.an-edit-while-choices-wait · An edit of an answer with choices waiting
**When** a person edits an answer that holds two possible answers, or whose re-run reading waits for Accept or Reject, **the system shall** let the edit settle them: the two possible answers are dropped, and a waiting re-run reading is dropped as a Reject would drop it.
- Status: decided.
- Example legal-review-answer.edit.x.grace-edits-brightlines-two-answers: Given Brightline's Notice period holds two possible answers, 60 days or 90 days. When Grace edits it and saves 75 days. Then the answer is 75 days, Verified by Grace, and the two choices are gone; read back: Grace reopens the card; it shows 75 days with no Use buttons.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) (kind.legal-review-answer-event.edited): the Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) kind on Answer history events. Home: [kind.legal-review-answer-event.edited](../part-10-review-tables/kinds-legal-review-answer-event.md).
- Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-cell-status.not-applicable): the Not applicable — the answer is empty because the question doesn't apply to this document; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-applicable](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) (kind.legal-review-cell-status.not-found): the Not found — the answer is empty because the document doesn't say; once a person verifies or flags it, it has that state too, and a filter matches it for both (legal-review-view.filter.r.cell-status-matches-row-shown-cell) kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.not-found](../part-10-review-tables/kinds-legal-review-cell-status.md).
- Verified — a person has checked it against the document (kind.legal-review-cell-status.verified): the Verified — a person has checked it against the document kind on Statuses of a review-table cell. Home: [kind.legal-review-cell-status.verified](../part-10-review-tables/kinds-legal-review-cell-status.md).

History types it writes, and the triggers that listen to them:

- Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) (kind.legal-review-answer-event.edited). Triggers that listen: none.

## 6. History rows it writes

- [legal-review-answer.history.events](../part-10-review-tables/legal-review-answer/00-about.md): one History line on the answer, of a kind from kinds-legal-review-answer-event, with the acting person's user id or Clavia, the time, and the values the line names in bold. Comment lines name the comment and never copy its words. The values in bold are contract terms read from the document, not personal data. What a line copies and how long it stays is dec.2026-11-30.answer-history-lives-as-long-as-the-answer; where it is stored is the developers'. Copies: legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by. Name readable after the target is deleted: yes: a line keeps the values it copied; a person's name is shown from their user id when the line is read. Kept for: as long as the answer, erased with the row, the column or the table (dec.2026-11-30.answer-history-lives-as-long-as-the-answer).
- A person's history row of type Edited by <name> · Clavia read <value>, with Restore this answer (also when Not found or Not applicable is picked from the edit field) (kind.legal-review-answer-event.edited); see [kind.legal-review-answer-event.edited](../part-10-review-tables/kinds-legal-review-answer-event.md).

## 7. Other cases

- **bad-input**: [legal-review-answer.edit.r.date-native-date-picker-typed-jun](../part-10-review-tables/legal-review-answer/edit.md) · A Date answer takes a picked or typed date (decided).
- **changed-while-open**: [legal-review-answer.edit.r.the-later-save-wins](../part-10-review-tables/legal-review-answer/edit.md) · Two people editing one answer: the later save wins (decided).
- **column-type-changed**: n/a, an answer is always edited in the field of its column's type at the moment Edit is pressed; a column whose type changes is read again (legal-review-column.edit.r.unticked-re-run-reads-every-answer).
- **copy**: n/a, an edit copies nothing, and a duplicated table copies no edits (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).
- **deleted-link**: [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (decided).
- **empty-input**: [legal-review-answer.edit.r.empty-unchanged-input-changes-nothing](../part-10-review-tables/legal-review-answer/edit.md) · Empty or unchanged input changes nothing (decided).
- **outside**: n/a, an edit changes answers in the app; it sends nothing out and notifies no one.
- **read-cap**: n/a, it reads one answer, its row and its column's type and options; no list of rows is read.
- **read-only**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **same-time**: [legal-review-answer.edit.r.the-later-save-wins](../part-10-review-tables/legal-review-answer/edit.md) · Two people editing one answer: the later save wins (decided).
- **server-check**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- **time**: [legal-review-answer.edit.r.answer-changed-undo](../part-10-review-tables/legal-review-answer/edit.md) · Answer changed shows with Undo (decided).
- **unreadable**: [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).
- **who-may**: [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).

## 8. Where the screen says something else

- screen.review-cell-card.edit-field shows: Answer changed. What really happens: the new answer is in place, Verified by this person, any flag removed; Undo for 10 seconds puts back the old answer with its state (rule [legal-review-answer.edit.r.answer-changed-undo](../part-10-review-tables/legal-review-answer/edit.md)).
- screen.review-cell-card.edit-field shows: Enter a real date, for example 30 Jun 2027.. What really happens: the date typed is not one of the accepted forms, or not a real date; nothing is saved and the field stays open (rule [legal-review-answer.edit.r.date-native-date-picker-typed-jun](../part-10-review-tables/legal-review-answer/edit.md)).
- screen.review-cell-card.edit-field shows: Enter a number, for example 60 days.. What really happens: the Number answer holds no number; nothing is saved and the field stays open (rule [legal-review-answer.edit.r.number-must-hold-number-period-may](../part-10-review-tables/legal-review-answer/edit.md)).
- screen.review-cell-card.edit-field shows: Add the currency, for example USD 250,000.. What really happens: the Currency answer is a bare number; nothing is saved until a currency is added (rule [legal-review-answer.edit.r.currency-amount-currency-usd-rule-words](../part-10-review-tables/legal-review-answer/edit.md)).
- screen.review-cell-card.edit-field shows: <name> changed this answer just now.. What really happens: someone else saved an edit of this answer after this person's own; theirs is the answer now, and the card shows it (rule [legal-review-answer.edit.r.the-later-save-wins](../part-10-review-tables/legal-review-answer/edit.md)).
- screen.review-side-panel.tab-history shows: Edited by <name> · Clavia read <value>. What really happens: History's line for an edit: who changed the answer and what Clavia's reading had been, with Restore this answer under it (rule [legal-review-answer.edit.r.history-edited-name-clavia-read-value](../part-10-review-tables/legal-review-answer/edit.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-column.edit.r.unticked-re-run-reads-every-answer](../part-10-review-tables/legal-review-column/edit.md) · Unticked, a different reading of a verified or edited answer waits (decided).
- [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (decided).
- [legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing](../part-10-review-tables/legal-review-answer/00-about.md) · An act on an answer whose row or column is gone (decided).
- [legal-review-answer.r.only-who-may-review-the-row-acts-on-an-answer](../part-10-review-tables/legal-review-answer/00-about.md) · Only who may review the row acts on its answers (decided).
- [legal-review-answer.r.unreadable-cells-are-not-reviewed](../part-10-review-tables/legal-review-answer/00-about.md) · Unreadable cells are not reviewed (decided).

## 10. Open questions on the way

- [q.legal-review-answer-edit-while-choices-wait](../part-10-review-tables/legal-review-answer/edit.md) (two-way door, answered): A person edits an answer that holds two possible answers (each with Use), or whose re-run found a different answer that waits for Accept or Reject. What happens to the two choices, or to the waiting reading, when the edit is saved? If no answer: the edit settles them: the two choices are dropped, and a waiting re-run reading is dropped as a Reject would.

See also: [the legal-review-answer page](../part-10-review-tables/legal-review-answer/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
