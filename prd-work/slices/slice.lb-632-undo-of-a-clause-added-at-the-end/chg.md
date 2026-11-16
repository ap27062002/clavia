---
id: chg.2026-11-16.lb-632-undo-of-a-missing-clause-at-the-end
kind: change
title: Undo takes back a missing clause added at the end of the document (LB-632)
slice: slice.lb-632-undo-of-a-clause-added-at-the-end
status: open
skill_version: git:c887d863 files:882d9a07
---

# Undo takes back a missing clause added at the end of the document (LB-632)

## 1. Why
LB-632 (Nishtha Sharma, QA, 15 Nov 2026): "undo not working after apply" for a missing clause
added as a tracked change. At the end of the document, where a clause the run gave no place goes
(legal-document.apply-suggestion.r.where-a-missing-clause-goes), Word marks the last paragraph's
own mark as inserted; the add's read-back said "mismatch", Undo left an empty paragraph behind,
and a second clause added right after the first lost its own place once the first was undone. The
book already says Undo "put[s] the clause's words back as they were before it", with no
exception for the document's end — this is a **code** bug, not a book bug: the book was right,
the code did not follow it there. No book row changes: the one touched row below keeps its text
exactly as the book already has it, so decide-cases and the plan-tasks that follow this slice can
point at the fixed code against the same unchanged rule. legal-document.undo-suggestion.r.undo-takes-the-apply-back,
the other rule this bug broke, is also unchanged by this slice; its own sentence is unaffected, so
no row for it is needed here (it is `reads`, not `changes`, in today.md's touched table).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it at the end of the document too, for both the add and for Undo (legal-document.undo-suggestion.r.undo-takes-the-apply-back, itself unchanged); why: d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-632-undo-of-a-missing-clause-at-the-end
why: LB-632, Undo did not take back a missing clause added at the end of the document; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.where-a-missing-clause-goes]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.where-a-missing-clause-goes · The card says where the missing clause goes
**When** a missing clause's card shows, **the system shall** show on it the place the run named for the clause (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), as "Add after <section number> <title>", and an insert **shall** put the clause there, as a clause of its own after that one; **if** the run named no place, **then** the card **shall** say "Add at the end of the document", and an insert **shall** put the clause at the end of the document, as a clause of its own after the last one.
