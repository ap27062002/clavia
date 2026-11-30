---
id: book.answer-legal-review-view-set-wrap
kind: generated
title: What happens when someone does this: Turn Wrap text on or off for a review table, for yourself
status: generated
---

# What happens when: Turn Wrap text on or off for a review table, for yourself

Action `legal-review-view.set-wrap`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/set-wrap.md](../part-10-review-tables/legal-review-view/set-wrap.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Wrap text" on The review table (ours: the toolbar, after the boxes).
- **Where the code starts it:** `screen.review-table.wrap-text`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Wrap text** on the toolbar turns wrapping of answers on or off in the person's own grid: on, every
answer shows in full; off, a long answer is cut at its last whole word with "…" and shows in full on
hover. It is kept per person per table. What it is before the first press is
q.legal-review-view-defaults. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/set-wrap.md](../part-10-review-tables/legal-review-view/set-wrap.md))

## 2. Rules it follows

#### legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them · On shows answers in full; off cuts them at a whole word
**When** a person presses Wrap text, **the system shall** turn wrapping the other way in their grid: on, every answer shows in full; off, an answer too long for its cell is cut at its last whole word with … and shows in full on hover.
- Status: decided.
- Example legal-review-view.set-wrap.x.grace-wraps: Given Liability cap reads "Capped at the fees paid in the 12 months before the claim, except for breach of confidentiality" on row 4; Grace's wrap is off and her grid shows "Capped at the fees paid in the 12…". When Grace presses Wrap text. Then row 4 shows the whole answer over several lines in her grid; Matt's grid still cuts it; pressing Wrap text again cuts it again at its last whole word, with the whole answer on hover; read back: Grace turns it on, opens the table the next day, and answers still show in full.

#### legal-review-view.set-wrap.r.wrap-is-each-persons-own · Wrap text changes only the person's own grid
**If** Wrap text is changed in the name of someone who may not see the table, **then the system shall** refuse it; anyone on the table turns wrapping on or off in their own grid only, kept in their view, every role alike.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). Whether it holds on an archived table is q.legal-review-view-on-an-archived-table
- Example legal-review-view.set-wrap.x.grace-wraps: Given Liability cap reads "Capped at the fees paid in the 12 months before the claim, except for breach of confidentiality" on row 4; Grace's wrap is off and her grid shows "Capped at the fees paid in the 12…". When Grace presses Wrap text. Then row 4 shows the whole answer over several lines in her grid; Matt's grid still cuts it; pressing Wrap text again cuts it again at its last whole word, with the whole answer on hover; read back: Grace turns it on, opens the table the next day, and answers still show in full.
- Example legal-review-view.set-wrap.x.a-call-for-priya: Given Priya, a Legal Junior, is not on "Supplier renewals". When a wrap change is sent in her name. Then the call is refused and no view is written; read back: Grace's view is as it was.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.table** (legal-review-view → legal-review-table): **keep**. The table and its answers are not changed; only this person's view of it wraps or not.
  - Rule [legal-review-view.set-wrap.r.wrap-is-each-persons-own](../part-10-review-tables/legal-review-view/set-wrap.md) · Wrap text changes only the person's own grid (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **deleted-link**: n/a, wrap names no column or row; a deleted table takes the view with it (legal-review-view.l.table).
- **empty-input**: [q.legal-review-view-defaults](../part-10-review-tables/legal-review-view/00-about.md). Open question: What does a person's view show before they change anything?
- **outside**: n/a, wrapping sends nothing out of the app.
- **read-cap**: n/a, it reads only the table it is set on.
- **read-only**: [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md). Open question: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.set-wrap.r.wrap-is-each-persons-own](../part-10-review-tables/legal-review-view/set-wrap.md) · Wrap text changes only the person's own grid (decided).
- **time**: n/a, the setting holds until the person presses Wrap text again.
- **who-may**: [legal-review-view.set-wrap.r.wrap-is-each-persons-own](../part-10-review-tables/legal-review-view/set-wrap.md) · Wrap text changes only the person's own grid (decided).

## 8. Where the screen says something else

- screen.review-table.wrap-text shows: Wrap text. What really happens: turns full answers on or off in this person's grid only; off cuts a long answer at its last whole word with … and shows it in full on hover (rule [legal-review-view.set-wrap.r.on-shows-answers-in-full-off-cuts-them](../part-10-review-tables/legal-review-view/set-wrap.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).

## 10. Open questions on the way

- [q.legal-review-view-defaults](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): What does a person's view show before they change anything? If no answer: wrap off, no sort (the table's own order), no filters, no hidden columns and the standard widths.
- [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? If no answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table.
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
