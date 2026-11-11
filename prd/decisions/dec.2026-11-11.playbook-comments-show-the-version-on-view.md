---
id: dec.2026-11-11.playbook-comments-show-the-version-on-view
kind: decision
title: A playbook's comments panel holds only the threads of the version on view
status: agreed
---

# A playbook's comments panel holds only the threads of the version on view

## 1. Question
QA found on LB-602 that a playbook's comments panel showed every version's threads, the other versions' under On other versions, and that its count took them all. Which threads should it show?

## 2. Choice

```decision
id: dec.2026-11-11.playbook-comments-show-the-version-on-view
question: Which threads does a playbook's comments panel show, and what does the Comment button count?
options: [only the version on view, the count that version's only (recommended, as a request document's pane does); only the version on view, with a small Show other versions link; keep it as it is]
chosen: only the version on view, the count that version's only
reason: pm:answers.md "option A: the Comments panel and the Comment button's count hold only the version on view"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-11
answers: [q.obj-lb-playbook-comments-version-on-view]
changes: [obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view]
may_change_if: the PM wants other versions' threads reachable from the panel again
```

## 3. Why
Apoorva Ankit answered A on LB-602 on 2026-11-11. It narrows what dec.2026-11-02.playbook-comments-follow-chargepoint shows: threads still carry their version and nothing stored changes; the panel and the count show the version on view only, as a request document's pane already does.
