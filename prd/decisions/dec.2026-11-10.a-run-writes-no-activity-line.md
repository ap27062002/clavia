---
id: dec.2026-11-10.a-run-writes-no-activity-line
kind: decision
title: A playbook run writes no Activity line; an apply or an undo writes what typing writes
status: agreed
---

# A playbook run writes no Activity line; an apply or an undo writes what typing writes

## 1. Question
The book asked what a run, and an apply or undo, writes to the request's Activity. On LB-542 the book asked: What does a playbook run, and an apply or undo from the side pane, write to the request's Activity?

## 2. Choice

```decision
id: dec.2026-11-10.a-run-writes-no-activity-line
question: What does a playbook run, and an apply or undo from the side pane, write to the request's Activity?
options: [a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with no clause words copied (recommended); one Activity line per run naming the playbook and the version, and one per apply naming the clause and the position; nothing at all]
chosen: a run writes nothing, an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with no clause words copied
reason: pm:answers.md "a run writes nothing; an apply or an undo is an edit of the document and writes what typing writes, one Activity line per burst naming the editor, with no clause words copied"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-playbook-history]
changes: [legal-document.run-playbook.r.history, legal-document.apply-suggestion.r.history]
may_change_if: legal people want a run on the request's Activity
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 7. Her reply picks option 7A, the recommended one. No clause words are copied into the Activity.
