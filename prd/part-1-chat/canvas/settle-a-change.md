---
id: canvas.settle-a-change
kind: action
thing: canvas
verb: domain
title: Accept, reject or undo one change on its card, or take its fallback
feature: feat.chat-canvas.scope.settle-a-change
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.change-accept, screen.document-editor.change-reject, screen.document-editor.change-use-fallback, screen.document-editor.change-undo]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.every-redline-change-is-tracked-and-has-a-card -> canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card]
---

# Accept, reject or undo one change on its card, or take its fallback

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-settle-a-change.md](../../answers/canvas-settle-a-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Each change Clavia drafted has a card: the edit, View playbook clause, Reject and Accept. An accepted card folds to a line naming the clause, with Undo. Use fallback is offered inside View playbook clause when the position has a fallback; what it does is open.

## 2. Rules

#### canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card · Every change is a tracked change, and each one has a card that shows the playbook position behind it
**The system shall** make every change of its own a tracked change, struck through where words go and underlined where they come, and **shall** give each one a card carrying the edit, a way to the playbook clause behind it with its position and its fallback, a Reject and an Accept; and **when** one is accepted, the card shall collapse to a line naming the clause and offering Undo.

```rule
id: canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-show-changes-starts-off, q.canvas-a-rejected-change-folds-too, q.canvas-after-a-decision-the-next-change-is-picked]
examples: [canvas.x.a-redline-is-read-and-worked-through, canvas.settle-a-change.x.one-change-is-accepted-and-undone]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.4 Each change is a tracked change (red strike, green underline)."
  - pm:answers.md "one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only"
```

**Nothing moves without a press.** This is the PRD's second cross-cutting requirement read onto the
redline: a change Clavia drafted is a proposal until somebody accepts it, and an accepted one can
be undone. The person's own edits are a different thing and are
canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author.

#### canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in · Use fallback puts the playbook's fallback wording in place of the change Clavia drafted
**When** a person presses Use fallback on a change card, **the system shall** put the fallback wording of that playbook position in place of the change, as a tracked change the person still accepts or rejects.

```rule
id: canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.canvas-what-use-fallback-does]
examples: [canvas.settle-a-change.x.a-change-takes-its-fallback]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "(position, fallback with"
```

## 3. Examples

```example
id: canvas.settle-a-change.x.one-change-is-accepted-and-undone
rules: [canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card]
case: outside
states: []
given:
  - a redline of the Northwind NDA with nine open changes, Show changes on
when: the lawyer presses Accept on the §2 card, then Undo on its folded line, then Reject on the same card
then:
  - after Accept, the card folds to Accepted · §2 · Undo, and the wording of §2 is Clavia's
  - after Undo, the card is open again with its Accept and Reject
  - after Reject, §2 reads as it did in the file she sent
  - read back: reopening the editor shows §2 rejected and the other eight changes still open
proof: none
```

```example
id: canvas.settle-a-change.x.a-change-takes-its-fallback
rules: [canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in]
case: outside
states: []
given:
  - the §3 change on the Northwind NDA, whose playbook position has a fallback
when: the lawyer opens View playbook clause and presses Use fallback
then:
  - §3 now shows the fallback wording as a tracked change, still open
  - read back: the card still has Accept and Reject, and pressing Reject puts §3 back as she sent it
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Each press changes the state of one change, which
chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept keeps. It writes no history row, like every canvas
action (canvas.history.none).

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.settle-a-change.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.settle-a-change.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.settle-a-change.k.outside | outside | n/a: it acts inside the app and sends nothing out |
| canvas.settle-a-change.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.settle-a-change.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.settle-a-change.k.empty-input | empty-input | n/a: each control acts on its own card; there is no input to leave empty |
| canvas.settle-a-change.k.deleted-link | deleted-link | q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words |
| canvas.settle-a-change.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.settle-a-change.k.changed-while-open | changed-while-open | q.canvas-what-a-reload-keeps |
| canvas.settle-a-change.k.input-while-busy | input-while-busy | q.canvas-after-a-decision-the-next-change-is-picked |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
```question
id: q.canvas-what-use-fallback-does
blocks: [canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in]
ask: The Chat PRD names Use fallback on a change card and does not say what it does. In the shared Chat prototype it puts the fallback wording in place of the change, and the switch then reads Use preferred, which puts the preferred wording back. What does Use fallback do?
options: [it puts the fallback wording in place of the change as a tracked change still to accept or reject, and the switch then reads Use preferred to put the first wording back, as the shared Chat prototype does (recommended); it puts the fallback wording in and accepts it at once; it only shows the fallback wording and changes nothing]
recommended: it puts the fallback wording in place of the change as a tracked change still to accept or reject, and the switch then reads Use preferred to put the first wording back, as the shared Chat prototype does
default_if_no_answer: it puts the fallback wording in place of the change as a tracked change still to accept or reject, and the switch then reads Use preferred to put the first wording back, as the shared Chat prototype does
door: two-way
level: edge
who: product owner, Hitansh Chandra
status: open
answer: none
```
