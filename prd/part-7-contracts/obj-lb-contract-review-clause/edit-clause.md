---
id: obj-lb-contract-review-clause.edit-clause
kind: action
thing: obj-lb-contract-review-clause
verb: domain
title: Edit one clause's wording on the web Review screen
feature: feat.web-review-redline.scope.edit-per-clause
who_may: [actor.lawyer]
started_from: [screen.web-review.clause-edit-save]
started_by: []
touches: []
writes_fields: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments, obj-lb-contract-review-clause.f.decided-by, obj-lb-contract-review-clause.f.decided-at]
writes_history: []
edits_kinds: []
reads: [obj-lb-document-version]
ours: no-code-yet
status: draft
old_ids: []
---

# Edit one clause's wording on the web Review screen

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-contract-review-clause-edit-clause.md](../../answers/obj-lb-contract-review-clause-edit-clause.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person presses Edit on one clause, changes its words and saves. With Track changes on, the edit becomes its own suggestion card. With Track changes off, it replaces the text directly. Edit is off while the clause has open changes. Where the text is kept, who may edit, and whether an untracked edit is allowed at all are not decided.

## 2. Rules

#### obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause · An edit changes one clause's wording
**When** a person saves an edit to a clause, **the system shall** change only that clause's wording and write one history row naming the clause, the words before and the words after. Where the text and the row are kept is not decided.

```rule
id: obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause
ears: event
uses: [obj-lb-contract-review-clause.f.text]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-on]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Edit per clause"
```

#### obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes · Track changes decides whether an edit is a suggestion or a direct change
**When** a person saves an edit, **the system shall**, while Track changes is on, keep the edit as a new suggestion card that can be accepted or rejected like any other, and, while Track changes is off, put the new words straight into the text with no card. Whether the off way is allowed at all for a legal review is not decided.

```rule
id: obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes
ears: event
uses: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-untracked-edit-allowed]
examples: [obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-on, obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-off]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "an edit becomes its own tracked suggestion card, or it replaces the text directly"
```

#### obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes · Edit is off while a clause has open changes
**While** a clause has open changes (obj-lb-contract-review-clause.c.has-open-changes), **the system shall** keep that clause's Edit control off, so open suggestions are accepted or rejected before anyone types over them. What makes a change open waits on where suggestions are kept.

```rule
id: obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes
ears: state
uses: [obj-lb-contract-review-clause.f.segments]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-contract-review-clause.edit-clause.x.edit-is-off-while-a-card-is-open]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "disabled while that clause has open changes"
```

## 3. Examples

```example
id: obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-on
rules: [obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause, obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes]
case: n/a: the happy path
states: []
given:
  - clause 6 of REQ-149, Governing law, has no open changes and reads "the laws of New York"
  - Track changes is on
when: a lawyer presses Edit on clause 6, changes "New York" to "Delaware" and saves
then:
  - clause 6 shows one new suggestion card: "New York" deleted, "Delaware" inserted
  - the text still reads "New York" until someone accepts the card
  - read back: reopening Review for REQ-149 shows the card still open, and History lists the edit
proof: none
```

```example
id: obj-lb-contract-review-clause.edit-clause.x.edit-with-track-changes-off
rules: [obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes]
case: n/a: the happy path
states: []
given:
  - clause 6 of REQ-149 has no open changes and reads "the laws of New York"
  - Track changes is off
when: a lawyer presses Edit on clause 6, changes "New York" to "Delaware" and saves
then:
  - clause 6 reads "the laws of Delaware", with no mark and no card, if an untracked edit is allowed
  - read back: reopening Review for REQ-149 shows "Delaware", and History lists the edit with the words before and after
proof: none
```

```example
id: obj-lb-contract-review-clause.edit-clause.x.edit-is-off-while-a-card-is-open
rules: [obj-lb-contract-review-clause.edit-clause.r.edit-waits-for-open-changes]
case: n/a: a state of the screen
states: []
given:
  - clause 4 of REQ-149 has one open suggestion card
when: a lawyer looks for Edit on clause 4
then:
  - Edit on clause 4 is off
  - once the card is accepted or rejected, Edit on clause 4 turns on
  - read back: reopening Review for REQ-149 after the accept shows Edit on clause 4 on
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the one clause's own fields.

## 5. People part way through
None: a review clause holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-contract-review-clause.edit-clause.k.same-time | same-time | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.edit-clause.k.copy | copy | n/a: editing never copies a clause |
| obj-lb-contract-review-clause.edit-clause.k.outside | outside | n/a: nothing leaves Legal Brain; the counterparty sees nothing until a version is sent |
| obj-lb-contract-review-clause.edit-clause.k.who-may | who-may | obj-lb-contract-review-clause.r.who-may-redline |
| obj-lb-contract-review-clause.edit-clause.k.time | time | n/a: it takes effect at once |
| obj-lb-contract-review-clause.edit-clause.k.changed-while-open | changed-while-open | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.edit-clause.k.input-while-busy | input-while-busy | n/a: not built yet; whether the control turns off while the save runs is the developers' call, under conv.not-built-yet |

## 7. Screen text that must match
None: the control is not built yet (`ours: no-code-yet`), so there are no words on a screen to match.

## 8. Open questions
This page also waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved, q.obj-lb-contract-review-clause-who-may-redline and q.obj-lb-contract-review-clause-two-people-same-clause, on [00-about.md](00-about.md).

The Word add-in offers both ways today: its Apply menu has "Apply without tracking" (fe:word/review/labels.ts "Apply without tracking"), and its chat asks before an untracked edit to a legal document, offering "Apply directly" (fe:word/ask/wordSystemPrompt.txt "Apply directly"). That is a fact about the add-in and Word, not a decision for the web.

```question
id: q.obj-lb-contract-review-clause-untracked-edit-allowed
blocks: [obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes]
ask: On the web Review screen, Track changes off would let a person change a clause's words with no suggestion card and no mark, so the other side would see the new words but not that they changed. Is an untracked edit allowed at all in a legal review?
options: [yes, but every untracked edit still writes a history row with the words before and after (recommended); no, every edit is tracked, and the Track changes control is not offered on the web; yes, only for the people the PM names, once roles exist]
recommended: yes, but every untracked edit still writes a history row with the words before and after
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

