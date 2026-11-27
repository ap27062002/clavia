---
id: dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app
kind: decision
title: A run, an apply, an undo or a settle in the Google Docs sidebar writes no history in the app
status: agreed
---

# A run, an apply, an undo or a settle in the Google Docs sidebar writes no history in the app

## 1. Question
What history does a run, an apply, an undo or a settle in the Google Docs sidebar write in the app? (q.google-docs-add-on-run-playbook-history-row, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.a-google-docs-sidebar-writes-no-history-in-the-app
question: What history does a run, an apply, an undo or a settle in the Google Docs sidebar write in the app?
options: [none in the app: Google's own version history is the record; one line per run in the app, naming the reader, the document and the playbook, with no clause words]
chosen: none in the app: Google's own version history is the record
reason: the PM's answer on a card, pm:answers.md "none in the app: Google's own version history is the record"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-run-playbook-history-row]
changes: [google-docs-add-on.history.run]
may_change_if: the PM wants a line per run in the app
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. Google's own version history is the record of what changed in the document. A run on a request's document writes no Activity line either (dec.2026-11-10.a-run-writes-no-activity-line).
