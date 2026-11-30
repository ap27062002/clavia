---
id: book.answer-legal-review-view-hide-column
kind: generated
title: What happens when someone does this: Hide a column of a review table, for yourself
status: generated
---

# What happens when: Hide a column of a review table, for yourself

Action `legal-review-view.hide-column`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/hide-column.md](../part-10-review-tables/legal-review-view/hide-column.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Hide" on Column menu (ours: the column menu, after the second divider); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)).
- **Where the code starts it:** `screen.review-column-menu.hide`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.hidden-columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Anyone who may see a table picks **Hide** in a column's menu. The column leaves that person's grid
only; its answers are kept and everyone else still sees it. The toolbar then shows **N hidden
columns**, from which it is shown again (legal-review-view.show-column). "Column hidden. Show it again
from the toolbar." follows with Undo. Hiding by chat is legal-review-view.change-from-chat. Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/hide-column.md](../part-10-review-tables/legal-review-view/hide-column.md))

## 2. Rules it follows

#### legal-review-view.hide-column.r.hidden-for-this-person-only · Hide takes the column out of this person's grid only
**When** a person picks Hide in a column's menu, **the system shall** take that column out of their grid only, keep its answers, show N hidden columns on their toolbar, and say legal-review-view.hide-column.t.column-hidden with Undo, which shows the column again.
- Status: decided.
- Example legal-review-view.hide-column.x.grace-hides-governing-law: Given Grace's grid of "Supplier renewals" shows Renewal date, Notice period and Governing law; Governing law has 3 answers that need review. When Grace picks Hide in Governing law's menu. Then Governing law leaves her grid; "Column hidden. Show it again from the toolbar." shows with Undo; the toolbar reads 1 hidden column; her progress line no longer counts its answers; Governing law is still a field in her filter builder; Matt still sees Governing law; read back: Grace opens the table the next day and Governing law is still hidden for her; pressing Undo at once would have shown it again.

#### legal-review-view.hide-column.r.a-hidden-column-is-left-out-of-counts-not-filters · A hidden column still filters, but leaves the counts and the export
**While** a column is hidden for a person, **the system shall** still offer it as a filter field and apply their rules on it, but leave its answers out of their Cell status matches, their progress line's counts and their export.
- Status: decided.
- Uses the test [legal-review-answer.c.is-counted](../part-10-review-tables/legal-review-answer/00-about.md) (counted in the progress line): the answer is in a column shown to this person, and its cell is not Unreadable; for the owner, Edit, Legal Admins and View it may be on any row of the table, and for a Review person only on a row assigned to them (legal-review-row.c.is-assigned-to-them); the progress line's V and T count such answers, and so do Clavia's review counts. The answer of 30 Nov narrows §23 for a Review person
- Example legal-review-view.hide-column.x.grace-hides-governing-law: Given Grace's grid of "Supplier renewals" shows Renewal date, Notice period and Governing law; Governing law has 3 answers that need review. When Grace picks Hide in Governing law's menu. Then Governing law leaves her grid; "Column hidden. Show it again from the toolbar." shows with Undo; the toolbar reads 1 hidden column; her progress line no longer counts its answers; Governing law is still a field in her filter builder; Matt still sees Governing law; read back: Grace opens the table the next day and Governing law is still hidden for her; pressing Undo at once would have shown it again.

#### legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves · Every role hides columns for itself
**If** a hide request comes in for someone off the table, or who can no longer see it, **then the system shall** refuse it; the owner, Legal Admins, Edit, Review and View may each hide columns, and a hide is saved in that person's own view of the table alone.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). Whether it holds on an archived table is q.legal-review-view-on-an-archived-table
- Example legal-review-view.hide-column.x.tom-hides-nina-still-sees: Given Tom has View and Nina has Review on "Supplier renewals"; Priya, a Legal Junior, is not on it. When Tom hides Notice period, and a hide is sent in Priya's name. Then Tom's grid hides Notice period; Nina's does not; Priya's call is refused; read back: Nina reopens the table and sees Notice period.
- Example legal-review-view.hide-column.x.grace-hides-governing-law: Given Grace's grid of "Supplier renewals" shows Renewal date, Notice period and Governing law; Governing law has 3 answers that need review. When Grace picks Hide in Governing law's menu. Then Governing law leaves her grid; "Column hidden. Show it again from the toolbar." shows with Undo; the toolbar reads 1 hidden column; her progress line no longer counts its answers; Governing law is still a field in her filter builder; Matt still sees Governing law; read back: Grace opens the table the next day and Governing law is still hidden for her; pressing Undo at once would have shown it again.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **keep**. The column and its answers are not changed; the person's view stores its id as hidden.
  - Rule [legal-review-view.hide-column.r.hidden-for-this-person-only](../part-10-review-tables/legal-review-view/hide-column.md) · Hide takes the column out of this person's grid only (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **deleted-link**: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **empty-input**: n/a, Hide acts on the column whose menu is open and takes no input.
- **outside**: n/a, hiding a column sends nothing out of the app.
- **read-cap**: n/a, it reads only the table and the column it hides.
- **read-only**: [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md). Open question: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves](../part-10-review-tables/legal-review-view/hide-column.md) · Every role hides columns for itself (decided).
- **time**: [legal-review-view.hide-column.r.hidden-for-this-person-only](../part-10-review-tables/legal-review-view/hide-column.md) · Hide takes the column out of this person's grid only (decided).
- **who-may**: [legal-review-view.hide-column.r.anyone-on-the-table-hides-for-themselves](../part-10-review-tables/legal-review-view/hide-column.md) · Every role hides columns for itself (decided).

## 8. Where the screen says something else

- screen.review-column-menu.hide shows: Column hidden. Show it again from the toolbar. Undo. What really happens: the column is gone from this person's grid only, its answers kept; N hidden columns on the toolbar (screen.review-table.hidden-columns) shows it again, and Undo (screen.review-toast.undo) within 10 seconds does the same (rule [legal-review-view.hide-column.r.hidden-for-this-person-only](../part-10-review-tables/legal-review-view/hide-column.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).

## 10. Open questions on the way

- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.
- [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? If no answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table.
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
