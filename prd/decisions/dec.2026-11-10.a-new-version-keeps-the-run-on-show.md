---
id: dec.2026-11-10.a-new-version-keeps-the-run-on-show
kind: decision
title: A new version keeps a run on show, as the Word add-in does; Re-run checks the newest version
status: agreed
---

# A new version keeps a run on show, as the Word add-in does; Re-run checks the newest version

## 1. Question
Sujal's request asked for an outdated mark with Re-run, the prototype's way; Word leaves its clause list as it is. On LB-542 the book asked what the side pane does when a new version lands while it shows a run, or while a run goes.

## 2. Choice

```decision
id: dec.2026-11-10.a-new-version-keeps-the-run-on-show
question: A new version of a document is added while its Playbook tab shows a run, or while a run of it is going. What does the pane do?
options: [it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version (recommended); it marks the run outdated with Re-run, as the prototype does]
chosen: it keeps the run on show, as the Word add-in keeps its list while the document changes, a run going finishes on the version it read, and Re-run checks the newest version
reason: pm:answers.md "the run stays on show, as the Word add-in keeps its list while the document changes; a run going finishes on the version it read, and Re-run checks the newest version"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-run-playbook-a-new-version]
changes: [legal-document.run-playbook.r.a-new-version-after-a-run]
may_change_if: legal people act on a run that no longer matches the newest version
```

## 3. Why
On 2026-11-10 Apoorva Ankit answered on Atlas LB-542, in comment e_6af2ef89fca19c09b4bf55d3, her reply to the numbered questions Sujal Aggarwal asked in e_6af2eb5c2a78505607cd144d; this was her number 5. Her reply picks option 5A, the recommended one, in line with dec.2026-11-10.the-word-add-in-is-the-reference.
