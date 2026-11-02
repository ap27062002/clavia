---
id: obj-lb-contract-review-clause.accept-suggestion
kind: action
thing: obj-lb-contract-review-clause
verb: domain
title: Accept one suggested change on the web Review screen
feature: feat.web-review-redline.scope.suggestion-cards
who_may: [actor.lawyer]
started_from: [screen.web-review.suggestion-accept]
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

# Accept one suggested change on the web Review screen

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-contract-review-clause-accept-suggestion.md](../../answers/obj-lb-contract-review-clause-accept-suggestion.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person presses Accept on one suggestion card: one tracked change in a clause, from the counterparty's version or from an edit made with Track changes on. The change becomes part of the clause's text and its card closes. None of what follows is decided: where the accepted words are kept, who may press Accept, or what its history row holds.

## 2. Rules

#### obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change · Accept makes one change part of the text
**When** a person presses Accept on a suggestion card, **the system shall** make that one change part of the clause's current text (an insertion stays, a deletion goes), close the card, and write one history row naming the clause and the change. Where the text and the row are kept is not decided.

```rule
id: obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change
ears: event
uses: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-contract-review-clause.accept-suggestion.x.accept-their-cap]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Suggestion cards with Accept and Reject."
```

## 3. Examples

```example
id: obj-lb-contract-review-clause.accept-suggestion.x.accept-their-cap
rules: [obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change]
case: n/a: the happy path
states: []
given:
  - clause 4 of REQ-149, Limitation of liability, has one open suggestion from their version, which deletes "12 months' fees" and inserts "6 months' fees"
when: a lawyer presses Accept on that card
then:
  - clause 4 now reads "6 months' fees", with no mark on it
  - the card is closed, and clause 4 has no open changes, so its Edit button turns on
  - read back: reopening Review for REQ-149 shows clause 4 with the accepted words, and History lists the accept
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the one clause's own fields.

## 5. People part way through
None: a review clause holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-contract-review-clause.accept-suggestion.k.same-time | same-time | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.accept-suggestion.k.copy | copy | n/a: accepting a change never copies a clause |
| obj-lb-contract-review-clause.accept-suggestion.k.outside | outside | n/a: nothing leaves Legal Brain; the counterparty sees nothing until a version is sent |
| obj-lb-contract-review-clause.accept-suggestion.k.who-may | who-may | obj-lb-contract-review-clause.r.who-may-redline |
| obj-lb-contract-review-clause.accept-suggestion.k.time | time | n/a: it takes effect at once |
| obj-lb-contract-review-clause.accept-suggestion.k.changed-while-open | changed-while-open | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.accept-suggestion.k.input-while-busy | input-while-busy | n/a: not built yet; whether the card's buttons turn off while the save runs is the developers' call, under conv.not-built-yet |

## 7. Screen text that must match
None: the control is not built yet (`ours: no-code-yet`), so there are no words on a screen to match.

## 8. Open questions
None on this page. Where an accepted change lands is q.obj-lb-contract-review-clause-where-redline-work-is-saved; who may accept is q.obj-lb-contract-review-clause-who-may-redline; a clash with a second reader is q.obj-lb-contract-review-clause-two-people-same-clause. All three sit on [00-about.md](00-about.md).
