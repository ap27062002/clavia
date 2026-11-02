---
id: obj-lb-contract-review-clause.restore-original
kind: action
thing: obj-lb-contract-review-clause
verb: restore
title: Restore a clause to the original wording on the web Review screen
feature: feat.web-review-redline.scope.restore-original
who_may: [actor.lawyer]
started_from: [screen.web-review.restore-original]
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

# Restore a clause to the original wording on the web Review screen

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-contract-review-clause-restore-original.md](../../answers/obj-lb-contract-review-clause-restore-original.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person presses Restore original. The text goes back to what the counterparty version said when the review began, and its suggestions are open again. What it covers (one clause or the whole contract), and what it does to the history, are not decided.

## 2. Rules

#### obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back · Restore original puts the counterparty version back
**When** a person presses Restore original, **the system shall** put the text back to what the counterparty version said when the review began, open its suggestions again, and write one history row saying it was restored, and **shall not** delete any earlier history row. Whether it covers one clause or the whole contract is not decided.

```rule
id: obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back
ears: event
uses: [obj-lb-contract-review-clause.f.text, obj-lb-contract-review-clause.f.segments, obj-lb-contract-review-clause.f.original]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved, q.obj-lb-contract-review-clause-what-restore-original-undoes]
examples: [obj-lb-contract-review-clause.restore-original.x.restore-clause-6]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Restore original."
```

## 3. Examples

```example
id: obj-lb-contract-review-clause.restore-original.x.restore-clause-6
rules: [obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back]
case: n/a: the happy path
states: []
given:
  - clause 6 of REQ-149 was edited from "New York" to "Delaware" and the edit was accepted
when: a lawyer presses Restore original on clause 6
then:
  - clause 6 reads as their version did, with its first suggestions open again
  - read back: History lists the edit, the accept and the restore, and nothing is gone from it
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the restored clauses' own fields.

## 5. People part way through
None: a review clause holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-contract-review-clause.restore-original.k.same-time | same-time | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.restore-original.k.copy | copy | n/a: restoring never copies a clause |
| obj-lb-contract-review-clause.restore-original.k.outside | outside | n/a: nothing leaves Legal Brain; the counterparty sees nothing until a version is sent |
| obj-lb-contract-review-clause.restore-original.k.who-may | who-may | obj-lb-contract-review-clause.r.who-may-redline |
| obj-lb-contract-review-clause.restore-original.k.time | time | n/a: it takes effect at once |
| obj-lb-contract-review-clause.restore-original.k.changed-while-open | changed-while-open | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-contract-review-clause.restore-original.k.input-while-busy | input-while-busy | n/a: not built yet; whether the control turns off while the save runs is the developers' call, under conv.not-built-yet |
| obj-lb-contract-review-clause.restore-original.k.part-done | part-done | q.obj-lb-contract-review-clause-what-restore-original-undoes |
| obj-lb-contract-review-clause.restore-original.k.call-fails | call-fails | q.obj-lb-contract-review-clause-what-restore-original-undoes |

## 7. Screen text that must match
None: the control is not built yet (`ours: no-code-yet`), so there are no words on a screen to match.

## 8. Open questions
This page also waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved, q.obj-lb-contract-review-clause-who-may-redline and q.obj-lb-contract-review-clause-two-people-same-clause, on [00-about.md](00-about.md).

```question
id: q.obj-lb-contract-review-clause-what-restore-original-undoes
blocks: [obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back]
ask: What does Restore original cover, and what does it do to the history? It puts the counterparty version's words back and opens their suggestions again.
options: [one clause at a time, from that clause's own control, and it writes one more history row and deletes none (recommended); the whole contract at once, and it writes one history row and deletes none; the whole contract at once, and it clears the redline history too]
recommended: one clause at a time, from that clause's own control, and it writes one more history row and deletes none
default_if_no_answer: one clause at a time, from that clause's own control, and it writes one more history row and deletes none
door: two-way
who: the PM team
status: open
answer: none
```

