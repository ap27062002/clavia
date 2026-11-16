---
id: chg.2026-11-16.b4-1-one-run-at-a-time
kind: change
title: One run at a time in a pane (B4.1)
slice: slice.b4-1-one-run-at-a-time
status: open
skill_version: git:c887d863 files:882d9a07
---

# One run at a time in a pane (B4.1)

## 1. Why
Sujal Aggarwal's QA pass in real Word on the web (16 Nov 2026, case B4.1): with a run going
(0 of 19), the "Run a playbook" sheet still offered Run on every playbook and Re-run on the
current one; running a different playbook silently dropped the first run, which went on on the
server. The book already says the system "shall keep Run and Re-run off in that pane" while a run
goes (legal-document.run-playbook.r.one-run-at-a-time) — this is a **code** bug, not a book bug:
the book was right, the code did not follow it everywhere a run can be started. The merged fix
(d45be65e) made the "Run a playbook" sheet and the Library's own Run buttons follow the rule; this
slice's own hunt (see `bugs.md`) found the same rule still not followed at `ReviewHead`'s Re-run
icon and the two Run/Re-run controls `PlaybookReviewScreen.tsx` renders directly. No book row
changes: the one touched row below keeps its text exactly as the book already has it, so
decide-cases and plan-tasks that follow this slice can point at the still-to-be-fixed code against
the same unchanged rule.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.one-run-at-a-time | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it at every control that can start a run in the pane, not only the "Run a playbook" sheet and the Library's own Run buttons; why: d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.b4-1-one-run-at-a-time
why: B4.1, a second Run silently dropped the first run going in the pane; the book was already right, the code was wrong at some of the controls that can start a run
decisions: []
added: []
changed: [legal-document.run-playbook.r.one-run-at-a-time]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.one-run-at-a-time · A second Run while one goes
**While** a run of a document is going in a person's pane, **the system shall** keep Run and Re-run off in that pane; another legal person's run of the same document **shall** be their own, and **shall not** touch this pane.
