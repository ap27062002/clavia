---
id: dec.2026-11-29.a-half-done-publish-is-undone
kind: decision
title: A publish whose second write fails is undone
status: agreed
---

# A publish whose second write fails is undone

## 1. Question
A version is a row of its own, so one Publish makes two writes, the version row and the template's status. If one lands and the other fails, what is left?

## 2. Choice

```decision
id: dec.2026-11-29.a-half-done-publish-is-undone
question: A version is a row of its own, so one Publish makes two writes, the version row and the template's status. If one lands and the other fails, what is left?
options: [the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through | the version row stays and the template keeps its old status, as a playbook's publish does today; the next Publish puts that version in use | the status is set first, and a failed version write puts the status back]
chosen: the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.legal-template-version-a-half-done-publish]
changes: [legal-template-version.publish.r.the-version-and-the-status-land-together]
may_change_if: the store gains one write that holds the version row and the status together, which makes the undo needless
```

## 3. Why
Vinay Khatri answered q.legal-template-version-a-half-done-publish on a card on 2026-11-29, taking the recommended option. It is one-way: it decides what stored data is left after a failed step. A publish either lands whole, a new version and the status Published, or leaves nothing: no new version row is kept, the template stays a Draft, and the person is told the publish did not go through (legal-template-version.publish.r.the-version-and-the-status-land-together).
