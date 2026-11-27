---
id: dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it
kind: decision
title: A Google Docs run is kept as the Word pane keeps its run, marked source google
status: agreed
---

# A Google Docs run is kept as the Word pane keeps its run, marked source google

## 1. Question
Where is a run in the Google Docs sidebar kept? (q.google-docs-add-on-run-playbook-where-a-run-is-kept, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.a-google-docs-run-is-kept-as-the-word-pane-keeps-it
question: Where is a run in the Google Docs sidebar kept?
options: [as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload; the same, but marked source word, so no new value is stored; nothing stored: the result lives in the sidebar only]
chosen: as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload
reason: the PM's answer on a card, pm:answers.md "as the Word pane: one OBJ_lb_contract per reader, Google document and playbook, marked source google, with its review clause rows, and the sidebar does not reopen it after a reload"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-run-playbook-where-a-run-is-kept]
changes: [google-docs-add-on.run-playbook.r.where-a-run-is-kept]
may_change_if: the PM wants no new source value stored
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The Word pane's way of storing its run is reused, and a new value of the contract's source tells a Google run from a Word one. The new source value is a change of stored data. The sidebar does not reopen a kept run after a reload.
