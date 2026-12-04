---
id: canvas.settle-every-change
kind: action
thing: canvas
verb: domain
title: Accept every change, reject every change, or reset the review, from the editor's More menu
feature: feat.chat-canvas.scope.settle-every-change
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.more-accept-all, screen.document-editor.more-reject-all, screen.document-editor.more-reset-review]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.the-review-can-be-taken-whole-or-undone-whole -> canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
---

# Accept every change, reject every change, or reset the review, from the editor's More menu

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-settle-every-change.md](../../answers/canvas-settle-every-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In the document editor beside the chat, the More menu has three items that
act on the whole review at once: Accept all, Reject all and Reset review. A person who has read every change
does not have to press Accept nine times. The other three items of the same menu only copy or show the review,
and are canvas.copy-or-show-a-clean-copy.

This page was made on 2026-11-19 (chg.2026-11-19.chat-panel-actions), because the rule sat on the canvas thing
page and no ticket was made from it. Whose edits Accept all and Reset review touch are one-way doors for the PM.

## 2. Rules

#### canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole · The whole review can be accepted, rejected or reset in one move
**The system shall** offer, from the editor's More menu, a way to accept every change at once, to reject every change at once, and to put the review back as it was drafted, so a person who has read the whole thing is not made to press Accept nine times.

```rule
id: canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through, canvas.settle-every-change.x.nine-changes-are-accepted-in-one-press]
proofs: []
sources:
  - pm:answers.md "Accept all and Reject all touch Clavia's open changes and the person's own tracked edits"
  - pm:answers.md "no: Reset review reopens Clavia's changes and keeps the person's own edits"
  - pm:request-2026-11-18-chat-prd.md "R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review."
```

**What the PRD leaves open.** Whether Accept all and Reject all also take the person's own tracked edits is
q.canvas-accept-all-also-takes-the-persons-own-edits. Whether Reset review takes away what the person typed is
q.canvas-reset-review-wipes-the-persons-edits. Both are one-way doors, because a wrong answer deletes a
person's own work. Both name this rule in their `blocks`. The rule itself is decided (the three items exist, from R-1.7), so
its `questions` list stays empty: check K51 refuses a decided rule that lists an open one-way door.

## 3. Examples

```example
id: canvas.settle-every-change.x.nine-changes-are-accepted-in-one-press
rules: [canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole]
case: outside
states: []
given:
  - a redline of the Northwind NDA with nine changes, all still open, beside the chat
when: the lawyer opens More and presses Accept all, then opens More again and presses Reset review
then:
  - after Accept all, all nine changes are accepted at once, and each card folds to its accepted line
  - after Reset review, all nine changes are open again, as Clavia drafted them
  - read back: the change column shows nine open cards, and pressing Reject all then rejects all nine
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Where the state of each change is kept is
chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept.

## 5. People part way through
None: the review is one person's work in one panel, and no one else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.settle-every-change.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.settle-every-change.k.copy | copy | n/a: it copies nothing; it settles the changes of the one document in the panel |
| canvas.settle-every-change.k.outside | outside | n/a: it changes the document in the app and sends nothing out |
| canvas.settle-every-change.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.settle-every-change.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.settle-every-change.k.empty-input | empty-input | q.canvas-accept-all-also-takes-the-persons-own-edits |
| canvas.settle-every-change.k.deleted-link | deleted-link | n/a: it reads no other stored thing; it acts on the changes of the document in the panel |
| canvas.settle-every-change.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.settle-every-change.k.changed-while-open | changed-while-open | q.canvas-what-a-reload-keeps |

## 7. Screen text that must match
None: the menu's words are the PRD's, and the rule above says what each does.

## 8. Open questions
None of its own. Its two questions are on the canvas page.
