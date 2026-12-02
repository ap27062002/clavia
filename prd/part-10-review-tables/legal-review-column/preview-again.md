---
id: legal-review-column.preview-again
kind: action
thing: legal-review-column
verb: update
title: Change a preview column and read the same 5 documents again
feature: feat.review-table-columns.scope.preview
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.preview-again]
started_by: []
touches: [legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.mentions, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Change a preview column and read the same 5 documents again

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-preview-again.md](../../answers/legal-review-column-preview-again.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
After a preview, the column card's footer reads **Preview** and **Run**. Changing the prompt, the answer
type or the options and pressing **Preview** again saves the change and reads the same 5 documents again
("Updating the 5 answers…"). **Edit question** on a preview column's menu opens the same card, titled
Edit column, with **Cancel** and **Preview again** in place of Save. The column stays a preview until it
is run (legal-review-column.run-preview) or discarded (legal-review-column.discard-preview). Who may:
legal-review-table.c.may-change-columns. Nothing
of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.preview-again.r.preview-reads-the-same-5-again · Preview again reads the same 5 documents with the change
**When** a person changes a preview column's prompt, answer type or options and presses **Preview** (or **Preview again**), **the system shall** save the change, read the same 5 rows that the preview read before, with "Updating the 5 answers…" in the card, and keep the column a preview.

```rule
id: legal-review-column.preview-again.r.preview-reads-the-same-5-again
ears: event
uses: [legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.preview, legal-review-reading.start, legal-review-table.c.may-change-columns]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview-again.x.grace-asks-for-the-amount, legal-review-column.preview-again.x.nina-sees-no-preview-again]
sources:
  - pm:request-2026-11-30-review-tables.md "- After a preview the footer reads **Preview** (read the same 5 again after changing the prompt, type or options: "
  - pm:request-2026-11-30-review-tables.md "(read the same 5 documents with the changed prompt)."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

The 5 answers read again follow the re-run outcomes (legal-review-answer.reread): an answer a person
verified or edited by hand meanwhile waits for Accept or Reject if it reads differently
(legal-review-answer.reread.r.a-changed-verified-or-edited-answer-waits). The same 5 are the rows read
before, wherever they now sit, even when the person has sorted the table since (the PM's answer to
q.legal-review-column-the-same-5-after-a-sort, group 3).
The server refuses the change from anyone who may not change columns
(legal-review-table.r.the-server-checks-every-action).

#### legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again · Edit question on a preview column offers Preview again
**When** a person opens **Edit question** on a column that is still in preview, **the system shall** open the column card with **Cancel** and **Preview again** in its footer, not Save or Save and re-run.

```rule
id: legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again
ears: event
uses: [legal-review-column.f.preview, legal-review-column.edit]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview-again.x.grace-asks-for-the-amount]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Edit column** on a preview column opens the card with **Cancel** and **Preview again** ("
```

## 3. Examples

```example
id: legal-review-column.preview-again.x.grace-asks-for-the-amount
rules: [legal-review-column.preview-again.r.preview-reads-the-same-5-again, legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again, legal-review-column.edit.r.column-still-preview-cancel-preview-again]
case: happy path
states: [legal-review-column.s.preview]
given:
  - Liability cap is a Free text preview column read for Acme, Brightline, Cobalt, Delta and Ember
when: Grace opens Edit question on its menu, changes the prompt to "What is the liability cap, as an amount?" and the type to Currency, and presses Preview again
then:
  - the card showed Cancel and Preview again, not Save
  - the card reads "Updating the 5 answers…", and the same 5 rows are read again as Currency answers
  - read back: Grace reopens Edit question; the prompt and type are the new ones, the column is still tagged Preview, and the other 49 rows still show "···"
proof: none
```

```example
id: legal-review-column.preview-again.x.nina-sees-no-preview-again
rules: [legal-review-column.preview-again.r.preview-reads-the-same-5-again]
case: who-may
states: [legal-review-column.s.preview]
given:
  - Liability cap is a preview column; Nina has View
when: Nina opens its menu, and sends a changed prompt straight to the server
then:
  - the menu has no Edit question
  - the change is refused, and the prompt is as it was
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.preview-again~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | a person sorted by the preview column when its answer type changes; the sort stays and compares as the new type | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit | decided | see legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview-again~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | clear | a person's filter rule on the preview column when its answer type changes; a rule whose condition the new type lacks is dropped, with Filters cleared | legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit | decided | see legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit |
| legal-review-column.preview-again~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end with the prompt it started with; the new preview read then waits its turn | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | decided | see legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.preview-again.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.preview-again.k.copy | copy | n/a: Preview again copies nothing |
| legal-review-column.preview-again.k.outside | outside | n/a: the change saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.preview-again.k.who-may | who-may | legal-review-column.preview-again.r.preview-reads-the-same-5-again |
| legal-review-column.preview-again.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.preview-again.k.time | time | n/a: the change takes effect when pressed; nothing waits on a clock |
| legal-review-column.preview-again.k.empty-input | empty-input | legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list |
| legal-review-column.preview-again.k.bad-input | bad-input | legal-review-column.edit.r.a-mention-loop-is-refused-on-save |
| legal-review-column.preview-again.k.deleted-link | deleted-link | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.preview-again.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.preview-again.k.read-cap | read-cap | n/a: Preview again reads the same 5 rows of one table, never a list that pages |
| legal-review-column.preview-again.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.preview-again.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.preview-again.t.updating | screen.review-column-card.preview-again | Updating the 5 answers… | the same 5 rows are read again with the changed prompt, type or options; each new answer follows the re-run outcomes | legal-review-column.preview-again.r.preview-reads-the-same-5-again | yes |

## 8. Open questions

```question
id: q.legal-review-column-the-same-5-after-a-sort
blocks: [legal-review-column.preview-again.r.preview-reads-the-same-5-again]
ask: A person sorts the table differently after a preview, then presses Preview again. Which 5 rows are read?
options: [the same 5 rows the preview read, wherever they now sit, so the answers compare (recommended) | the first 5 in the new order, and the old 5 answers outside it go back to ···]
recommended: the same 5 rows the preview read, wherever they now sit, so the answers compare
default_if_no_answer: the same 5 rows the preview read, wherever they now sit, so the answers compare
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: the same 5 rows the preview read, wherever they now sit, so the answers compare, carried into legal-review-column.preview-again.r.preview-reads-the-same-5-again
```
