---
id: obj-lb-contract-review-clause.accept-all
kind: action
thing: obj-lb-contract-review-clause
verb: domain
title: Accept every open suggestion on the web Review screen
feature: feat.web-review-redline.scope.accept-and-reject-all
who_may: [actor.lawyer]
started_from: [screen.web-review.accept-all]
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

# Accept every open suggestion on the web Review screen

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-contract-review-clause-accept-all.md](../../answers/obj-lb-contract-review-clause-accept-all.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person presses Accept all. Every open suggestion on the contract becomes part of the text, as if Accept were pressed on each card. Whether it asks first, where the text is kept and who may press it are not decided.

## 2. Rules

#### obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change · Accept all takes every open change, clause by clause
**When** a person presses Accept all, **the system shall** accept every open suggestion on the contract, as obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change does for one, and write one history row per change accepted. Where the text and the rows are kept is not decided.

```rule
id: obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change
ears: event
uses: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-contract-review-clause.accept-all.x.accept-all-on-req-149]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Accept all and Reject all."
```

## 3. Examples

```example
id: obj-lb-contract-review-clause.accept-all.x.accept-all-on-req-149
rules: [obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change]
case: n/a: the happy path
states: []
given:
  - REQ-149 has five open suggestions, three in clause 4 and two in clause 9
when: a lawyer presses Accept all
then:
  - all five changes are part of the text, with no mark on them
  - no clause has open changes, so every Edit button is on
  - read back: reopening Review for REQ-149 shows no open card, and History lists five accepts
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the contract's review clauses' own fields.

## 5. People part way through
None: a review clause holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-contract-review-clause.accept-all.k.same-time | same-time | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.accept-all.k.copy | copy | n/a: accepting changes never copies a clause |
| obj-lb-contract-review-clause.accept-all.k.outside | outside | n/a: nothing leaves Legal Brain; the counterparty sees nothing until a version is sent |
| obj-lb-contract-review-clause.accept-all.k.who-may | who-may | obj-lb-contract-review-clause.r.who-may-redline |
| obj-lb-contract-review-clause.accept-all.k.time | time | n/a: it takes effect at once |
| obj-lb-contract-review-clause.accept-all.k.changed-while-open | changed-while-open | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.accept-all.k.input-while-busy | input-while-busy | n/a: not built yet; whether the control turns off while the save runs is the developers' call, under conv.not-built-yet |
| obj-lb-contract-review-clause.accept-all.k.part-done | part-done | q.obj-lb-contract-review-clause-where-redline-work-is-saved |
| obj-lb-contract-review-clause.accept-all.k.call-fails | call-fails | q.obj-lb-contract-review-clause-where-redline-work-is-saved |

## 7. Screen text that must match
None: the control is not built yet (`ours: no-code-yet`), so there are no words on a screen to match.

## 8. Open questions
None on this page. Accept all adds no question of its own beyond whether it asks first, which the developers may settle; the three open doors it waits on are on [00-about.md](00-about.md).
