---
id: legal-review-answer.change-from-chat
kind: action
thing: legal-review-answer
verb: update
title: Change many answers by chat (bulk edit)
feature: feat.review-table-chat-changes.scope.bulk-edit
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
started_by: []
touches: []
writes_fields: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.edited-by-hand]
writes_history: [kind.legal-review-answer-event.edited]
edits_kinds: []
reads: [legal-review-row, legal-review-column, legal-review-chat]
ours: no-code-yet
status: draft
old_ids: []
---

# Change many answers by chat (bulk edit)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-answer-change-from-chat.md](../../answers/legal-review-answer-change-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a review table's chat, a person who may review the rows asks Clavia to set one column to one value for some
documents or for all ("set Notice period to 90 days for Ridge and Gale"). It is the one way the chat changes
answers, and it never happens without the person's yes: Clavia asks which documents when none are named, checks the
value as a cell edit is checked, leaves verified answers and answers already at that value out unless named, and
shows a confirm card listing each change. On Change N answers, each answer is set as an edit by the asker would set
it: Verified by them, any flag removed, History saying what Clavia had read. The message carries Undo, and says how
many answers of a mentioning column it marked Needs review. A Review person changes only
their own rows. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review · Who may change answers by chat
**If** the asker may not review a row the bulk edit names (legal-review-table.c.may-review-the-row: a Review person beyond their own rows, or anyone while the table is Archived), **then the system shall** leave that row's answers out and answer as conv.review-table-chat.r.a-review-person-acts-only-on-their-rows or conv.review-table-chat.r.archived-owner-legal-admins-clavia-still says; the owner, Edit and Legal Admins may change any row, a Review person their own rows, and View has no chat (conv.review-table-chat.r.view-no-chat); the server checks each answer it writes.

```rule
id: legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review
ears: unwanted
uses: [legal-review-table.c.may-review-the-row, legal-review-table.c.may-use-the-chat, legal-review-row.f.assignee, conv.review-table-chat.r.a-review-person-acts-only-on-their-rows, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.lena-asks-beyond-her-rows, legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit, Legal Admin on any row; Review on own rows."
  - pm:request-2026-11-30-review-tables.md "- Can act only on their own rows: bulk edit their answers, re-run one of their answers, "
```

#### legal-review-answer.change-from-chat.r.please-set-change-make-update-column · The words that ask for a bulk edit
**When** a person's message in a table's chat says set, change, make or update a column to a value, with or without please, for named documents or for all, **the system shall** take it as a bulk edit of that column, matching the column and the documents as the chat matches names (conv.review-table-chat.r.chat-forgiving-typos-home-table-chats).

```rule
id: legal-review-answer.change-from-chat.r.please-set-change-make-update-column
ears: event
uses: [legal-review-column.f.name, legal-review-row.f.name, conv.review-table-chat.r.chat-forgiving-typos-home-table-chats]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "The one way the chat changes answers is a **bulk edit the person confirms** (B6.4)"
  - pm:request-2026-11-30-review-tables.md "[please] set / change / make / update <column> to <value> [for <documents> / for all]"
```

A column the table does not have gets the chat's unknown-column answer (legal-review-column.change-from-chat).

#### legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should · No documents named: Clavia asks which
**If** the bulk edit names no documents and does not say for all, **then the system shall** ask with the question card legal-review-answer.change-from-chat.t.which-documents, offering All N and Something else, and change nothing until it is answered.

```rule
id: legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should
ears: unwanted
uses: [conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.matt-names-no-documents, legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- No documents named: the card "
  - pm:request-2026-11-30-review-tables.md " (All N · Something else)."
```

#### legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter · The value is checked as a cell edit is
**If** the value does not fit the column's answer type as a cell edit checks it (legal-review-answer.edit.r.date-native-date-picker-typed-jun, legal-review-answer.edit.r.number-must-hold-number-period-may, legal-review-answer.edit.r.currency-amount-currency-usd-rule-words), or a Single select or Multi-select value is not one of the column's options, or a Yes / No value is not Yes or No, **then the system shall** reply with that check's message, or legal-review-answer.change-from-chat.t.not-one-of-the-options, show no confirm card, and change nothing.

```rule
id: legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter
ears: unwanted
uses: [legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-answer.edit.r.date-native-date-picker-typed-jun, legal-review-answer.edit.r.number-must-hold-number-period-may, legal-review-answer.edit.r.currency-amount-currency-usd-rule-words]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-asks-for-maybe, legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Free text, Single select, Multi-select, Yes / No, Date, Number and Currency."
  - pm:request-2026-11-30-review-tables.md "- The value is checked like a cell edit (A17.4): "
  - pm:request-2026-11-30-review-tables.md " A Pick list value must be one of its options: "
```

#### legal-review-answer.change-from-chat.r.answers-verified-included-only-named-all · Verified answers, and answers already at the value, are left out
**When** Clavia gathers the answers a bulk edit changes, **the system shall** include a Verified answer only when its document is named one by one; with for all, list the verified ones apart on the card as legal-review-answer.change-from-chat.t.verified-left-as-they-are and leave them as they are; and leave out answers already at the value, saying legal-review-answer.change-from-chat.t.already-that-value when every named answer is.

```rule
id: legal-review-answer.change-from-chat.r.answers-verified-included-only-named-all
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.value]
cases: []
states: [legal-review-answer.s.verified]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.matt-names-no-documents]
sources:
  - pm:request-2026-11-30-review-tables.md "- Answers that are verified are included only when named one by one; with "
  - pm:request-2026-11-30-review-tables.md " Answers already at that value are left out: "
```

#### legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document · The confirm card lists each change
**When** the answers to change are known, **the system shall** show the confirm card legal-review-answer.change-from-chat.t.change-n-answers, with one row per answer, <document> <old> → <new>, the note legal-review-answer.change-from-chat.t.confirm-note, and Change N answers and Cancel; nothing changes before Change N answers is pressed, and Cancel says legal-review-answer.change-from-chat.t.cancelled.

```rule
id: legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document
ears: event
uses: [conv.review-table-chat.r.every-choice-uses-the-existing-question-card, legal-review-answer.f.value]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-sets-90-days, legal-review-answer.change-from-chat.x.grace-cancels]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Confirm card:** "
  - pm:request-2026-11-30-review-tables.md " — **Change N answers** · **Cancel**."
```

#### legal-review-answer.change-from-chat.r.change-answer-set-verified-asker-flag · Change sets each answer, verified by the asker
**When** the person presses Change N answers, **the system shall** set each listed answer to the new value as legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces sets an edit (Verified by the asker today, any flag removed, Needs review ended, marked edited by hand, Clavia's reading kept, reasoning and citations and the unreadable mark left as they are), write on each the History line legal-review-answer.edit.t.history-edited, and reply legal-review-answer.change-from-chat.t.changed with Undo, naming the documents when they are 3 or fewer and else saying for N documents.

```rule
id: legal-review-answer.change-from-chat.r.change-answer-set-verified-asker-flag
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind, legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.verified-on, legal-review-answer.f.flagged-by, legal-review-answer.f.needs-review, legal-review-answer.f.edited-by-hand, legal-review-answer.f.reasoning, legal-review-answer.f.citations, legal-review-answer.f.unreadable, legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces]
cases: []
states: [legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- Change: each answer is set, verified by the asker, any flag removed, History "
  - pm:request-2026-11-30-review-tables.md " (names for 3 or fewer, else "
```

Clavia never verifies by itself (conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes): the
answers are verified by the asker, who confirmed each change on the card.

#### legal-review-answer.change-from-chat.r.undo-puts-the-old-answers-back · Undo puts the old answers back
**When** the person presses Undo on the Changed message while it shows (legal-review-table.r.undo-stays-10-seconds), **the system shall** put back every answer the bulk edit changed as it was just before, with its review state, flag and marks, and reply legal-review-answer.change-from-chat.t.undone.

```rule
id: legal-review-answer.change-from-chat.r.undo-puts-the-old-answers-back
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.review-state, legal-review-answer.f.flagged-by, legal-review-answer.f.edited-by-hand, legal-review-table.r.undo-stays-10-seconds, legal-review-answer.r.what-an-undo-writes-in-history]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-undoes-the-bulk-edit]
sources:
  - pm:request-2026-11-30-review-tables.md " + Undo → "
```

#### legal-review-answer.change-from-chat.r.answers-columns-mention-column-marked-needs · Answers that mention the column are marked, and the reply says so
**When** a bulk edit changes answers whose column other columns mention, **the system shall** start legal-review-answer.mark-a-mentioning-answer for each changed row, and add legal-review-answer.change-from-chat.t.mentioning-marked to the reply for each mentioning column, counting the answers it marked.

```rule
id: legal-review-answer.change-from-chat.r.answers-columns-mention-column-marked-needs
ears: event
uses: [legal-review-column.f.mentions, legal-review-answer.mark-a-mentioning-answer]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- Answers in columns that mention this column (A15.7) are marked Needs review if not verified, and the message says so: "
```

#### legal-review-answer.change-from-chat.r.all-the-changes-land-or-none · A bulk edit lands for every answer, or for none
**If** any answer a bulk edit changes cannot be written, **then the system shall** change none of them, leave every answer as it was, and say the answers could not be changed.

```rule
id: legal-review-answer.change-from-chat.r.all-the-changes-land-or-none
ears: unwanted
uses: [legal-review-answer.f.value]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-answer-many-answers-land-together]
examples: [legal-review-answer.change-from-chat.x.one-write-fails, legal-review-answer.change-from-chat.x.grace-sets-90-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- Change: each answer is set, verified by the asker, any flag removed, History "
  - pm:answers.md "nothing: all land together or none does, and a message says the answers could not be changed"
```

#### legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out · Answers changed before the confirm are left out
**If** some answers the confirm card lists were changed by someone else before the person presses Change N answers, **then the system shall** change only the answers still as the card showed them, leave the others as they now are, and add to the reply legal-review-answer.change-from-chat.t.left-out-changed.

```rule
id: legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out
ears: unwanted
uses: [legal-review-answer.f.value]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-answer.change-from-chat.x.one-answer-changed-before-confirm]
sources:
  - pm:request-2026-11-30-review-tables.md "Change N answers in <column>?"
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

Group 2's answer to q.legal-review-answer-bulk-edit-changed-before-confirm.
The added line's words are ours, after the request's N verified answers are left as they are. (group 1's answer).

## 3. Examples

```example
id: legal-review-answer.change-from-chat.x.grace-sets-90-days
rules: [legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review, legal-review-answer.change-from-chat.r.please-set-change-make-update-column, legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should, legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter, legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document, legal-review-answer.change-from-chat.r.change-answer-set-verified-asker-flag, legal-review-answer.change-from-chat.r.answers-columns-mention-column-marked-needs, legal-review-answer.change-from-chat.r.all-the-changes-land-or-none]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
given:
  - Grace owns Supplier renewals; Ridge Utilities' Notice period reads 30 days, Not yet verified; Gale Insurance's reads 60 days, Flagged by Matt
  - Notice deadline mentions @Notice period; both rows' Notice deadline answers are Not yet verified
when: Grace sends please set notice period to 90 days for Ridge and Gale, and presses Change 2 answers on the card
then:
  - the card read Change 2 answers in Notice period?, with Ridge Utilities 30 days → 90 days and Gale Insurance 60 days → 90 days, the note, and Change 2 answers · Cancel
  - both answers read 90 days, Verified by Grace; Gale's flag is gone; each History reads Edited by Grace Coleman · Clavia read <its old reading>
  - the reply reads Changed Notice period to 90 days for Ridge Utilities and Gale Insurance. with Undo, and Notice deadline uses Notice period, so 2 of its answers are marked Needs review.
  - read back: Matt reloads the table; both cells show 90 days with the Verified mark, and both Notice deadline cells show the Needs review mark
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.matt-names-no-documents
rules: [legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should, legal-review-answer.change-from-chat.r.answers-verified-included-only-named-all]
case: empty-input
states: [legal-review-answer.s.verified]
given:
  - Supplier renewals has 27 rows; 5 Governing law answers are Verified and 3 already read England
when: Matt sends change governing law to England, then picks All 27 on the card Which documents should I change governing law for?
then:
  - the confirm card lists 19 changes, and says 5 verified answers are left as they are.
  - the 3 already at England are not listed
  - read back: after Change 19 answers, Matt reopens a verified row's card; it still shows its old answer, Verified
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.grace-asks-for-maybe
rules: [legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter]
case: bad-input
states: []
given:
  - Governing law is a Single select with England and New York; Notice period is a Number column
when: Grace sends set governing law to Delaware for Pylon, then set notice period to soon for Pylon
then:
  - the replies read Delaware isn’t one of Governing law’s options: England, New York. and Enter a number, for example 60 days.
  - no confirm card shows, and nothing changes
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.grace-cancels
rules: [legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document]
case: confirm-first
states: []
given:
  - the card Change 2 answers in Notice period? is showing
when: Grace presses Cancel
then:
  - the reply reads Cancelled. Nothing was changed.
  - read back: Grace opens Ridge's card; it reads 30 days as before
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.grace-undoes-the-bulk-edit
rules: [legal-review-answer.change-from-chat.r.undo-puts-the-old-answers-back]
case: time
states: [legal-review-answer.s.flagged]
given:
  - Grace has just changed Ridge and Gale's Notice period to 90 days
when: Grace presses Undo on the reply
then:
  - Ridge reads 30 days, Not yet verified; Gale reads 60 days, Flagged by Matt
  - the reply reads Undone; the old answers are back.
  - read back: Matt reloads the table; both cells show their old answers and Gale's Flagged mark
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.lena-asks-beyond-her-rows
rules: [legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review]
case: who-may
states: []
given:
  - Lena has Review; Pylon MSA is hers and Brightline is not
when: Lena sends set notice period to 90 days for Pylon and Brightline
then:
  - the confirm card lists only Pylon, and the reply says she reviews the rows assigned to her, so Clavia can change only those
  - a call that tries to write Brightline's answer in her name is refused by the server
  - read back: Matt opens Brightline's card; it is unchanged
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.one-write-fails
rules: [legal-review-answer.change-from-chat.r.all-the-changes-land-or-none]
case: call-fails
states: []
given:
  - a bulk edit of 4 answers is confirmed; the write of the fourth fails
when: Grace presses Change 4 answers
then:
  - on the recommended option, none of the 4 changes, and the reply says the answers could not be changed
  - read back: Grace reloads the table; the 4 cells show their old answers
proof: none
```

```example
id: legal-review-answer.change-from-chat.x.one-answer-changed-before-confirm
rules: [legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out]
case: changed-while-open
states: []
given:
  - Grace's confirm card lists 4 Notice period answers to change to 90 days; before she presses, Matt edits Ridge's to 45 days
when: Grace presses Change 4 answers
then:
  - 3 answers become 90 days, Verified by Grace; Ridge's stays 45 days
  - the reply adds 1 answer changed since I asked, so it was left as it is.
proof: none
```

## 4. Ripple
None: a bulk edit changes only answers' own fields and no link (legal-review-answer, section 6).

## 5. People part way through
None: an answer has no part-way state, and no reach row names one (legal-review-answer, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-answer.change-from-chat.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-answer.change-from-chat.k.copy | copy | n/a: it copies nothing; a duplicated table copies no edits (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-answer.change-from-chat.k.outside | outside | n/a: Clavia reads the message to find the column, value and documents (legal-review-chat's model call, as for every chat message); the change itself sends nothing out and notifies no one |
| legal-review-answer.change-from-chat.k.who-may | who-may | legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review |
| legal-review-answer.change-from-chat.k.server-check | server-check | legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review |
| legal-review-answer.change-from-chat.k.time | time | legal-review-answer.change-from-chat.r.undo-puts-the-old-answers-back |
| legal-review-answer.change-from-chat.k.empty-input | empty-input | legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should |
| legal-review-answer.change-from-chat.k.bad-input | bad-input | legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter |
| legal-review-answer.change-from-chat.k.deleted-link | deleted-link | legal-review-answer.r.an-act-on-a-removed-answer-changes-nothing |
| legal-review-answer.change-from-chat.k.changed-while-open | changed-while-open | legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out |
| legal-review-answer.change-from-chat.k.confirm-first | confirm-first | legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document |
| legal-review-answer.change-from-chat.k.part-done | part-done | legal-review-answer.change-from-chat.r.all-the-changes-land-or-none |
| legal-review-answer.change-from-chat.k.call-fails | call-fails | legal-review-answer.change-from-chat.x.one-write-fails |
| legal-review-answer.change-from-chat.k.read-cap | read-cap | n/a: it reads one column's answers on the rows named, or on every row for all, at most 10,000 (legal-review-table.r.at-most-10000-documents); the card shows them all, as the confirm card of the chat does |
| legal-review-answer.change-from-chat.k.read-only | read-only | legal-review-answer.change-from-chat.r.owner-edit-legal-admin-row-review |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-answer.change-from-chat.t.which-documents | screen.question-card.option | Which documents should I change <column> for? | the message named no documents; the card offers All N and Something else, and nothing changes until it is answered | legal-review-answer.change-from-chat.r.no-documents-named-card-documents-should | n/a: no code yet |
| legal-review-answer.change-from-chat.t.not-one-of-the-options | screen.composer.send | <value> isn’t one of <Column>’s options: <options>. | the value asked for is not an option of the Single select or Multi-select column; nothing changes, and new options are added in Edit question | legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter | n/a: no code yet |
| legal-review-answer.change-from-chat.t.verified-left-as-they-are | screen.question-card.option | N verified answers are left as they are. | with for all, the verified answers of the column are not changed; to change one, name its document | legal-review-answer.change-from-chat.r.answers-verified-included-only-named-all | n/a: no code yet |
| legal-review-answer.change-from-chat.t.already-that-value | screen.composer.send | <Column> is already 90 days for them. | every answer named already holds the value; nothing changes | legal-review-answer.change-from-chat.r.answers-verified-included-only-named-all | n/a: no code yet |
| legal-review-answer.change-from-chat.t.change-n-answers | screen.question-card.option | Change N answers in <Column>? | the confirm card: one row per answer it will change, with the old and new value; nothing has changed yet | legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document | n/a: no code yet |
| legal-review-answer.change-from-chat.t.confirm-note | screen.question-card.option | They’ll show as changed by you and verified. The old answers stay in History. | each changed answer will be Verified by the asker and say in History what Clavia had read, with Restore under it | legal-review-answer.change-from-chat.r.change-answer-set-verified-asker-flag | n/a: no code yet |
| legal-review-answer.change-from-chat.t.changed | screen.question-card.option | Changed <Column> to 90 days for <names / N documents>. | each listed answer holds the new value, Verified by the asker, with any flag removed; Undo for 10 seconds puts every one back | legal-review-answer.change-from-chat.r.change-answer-set-verified-asker-flag | n/a: no code yet |
| legal-review-answer.change-from-chat.t.left-out-changed | screen.question-card.option | N answers changed since I asked, so they were left as they are. (1 answer changed since I asked, so it was left as it is. for one) | answers changed by someone else after the confirm card was shown are not changed; the rest are | legal-review-answer.change-from-chat.r.answers-changed-before-confirm-are-left-out | n/a: no code yet |
| legal-review-answer.change-from-chat.t.undone | screen.review-toast.undo | Undone; the old answers are back. | every answer the bulk edit changed is back as it was, with its review state and flag | legal-review-answer.change-from-chat.r.undo-puts-the-old-answers-back | n/a: no code yet |
| legal-review-answer.change-from-chat.t.cancelled | screen.question-card.option | Cancelled. Nothing was changed. | the card was cancelled; no answer changed | legal-review-answer.change-from-chat.r.confirm-card-change-answers-column-document | n/a: no code yet |
| legal-review-answer.change-from-chat.t.mentioning-marked | screen.question-card.option | <Other> uses <Column>, so N of its answers are marked Needs review. | the mentioning column's answers on the changed rows that were not verified now carry the Needs review mark; none was read again | legal-review-answer.change-from-chat.r.answers-columns-mention-column-marked-needs | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-answer-bulk-edit-changed-before-confirm
blocks: [legal-review-answer.change-from-chat.k.changed-while-open]
ask: The confirm card of a bulk edit lists each answer's old and new value. Before the person presses Change N answers, someone else edits or verifies one of those answers. What does Change do with it?
options: [it changes only the answers still as the card showed them, leaves the others, and the reply says how many were left out because they changed (recommended) | it changes every listed answer anyway, the later save winning | it changes nothing and shows the card again with the new values]
recommended: it changes only the answers still as the card showed them, leaves the others, and the reply says how many were left out because they changed
default_if_no_answer: it changes only the answers still as the card showed them, leaves the others, and the reply says how many were left out because they changed
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it changes only the answers still as the card showed them, leaves the others, and the reply says how many were left out because they changed, carried into legal-review-answer.change-from-chat.k.changed-while-open
```
