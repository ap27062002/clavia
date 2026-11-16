---
id: chg.2026-11-16.lb-895-896-missing-clause-at-its-place
kind: change
title: a missing clause is added, undone and shown at its place, not found by its words (LB-895, LB-896)
slice: slice.lb-895-896-missing-clause-at-its-place
status: open
skill_version: git:c887d863 files:882d9a07
---

# A missing clause is added, undone and shown at its place, not found by its words (LB-895, LB-896)

## 1. Why
LB-896 (QA, 16 Nov 2026): the first change applied after a playbook run, a missing-clause card,
Starting Position, failed with "This wording appears in more than one place, so nothing was
changed." LB-895 (QA, 16 Nov 2026): "Missing clauses suggestion highlighting wrong text", changes
made somewhere else than shown when applied. Both come from the same cause: the insert, and
opening a missing clause's card, found the card's place only by the words of the paragraph before
it (LB-896) or the clause's own title (LB-895), and words are not always unique in the document,
and a missing clause has no words of its own there at all. The book already says the card shows,
and the insert lands at, the place the run named
(legal-document.apply-suggestion.r.where-a-missing-clause-goes) and that the insert goes in "at
the card's place" (legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted) — this is a
**code** bug, not a book bug: the book was right, the code found that place by words instead of by
the place itself. No book row changes: both touched rows below keep their text exactly as the book
already has it, so decide-cases and the plan-tasks that follow this slice can point at the fixed
code against the same unchanged rules. legal-document.undo-suggestion.r.undo-takes-the-apply-back,
the other rule this bug's fix touches (Undo's own tie-break), is also unchanged by this slice; its
own sentence is unaffected, so no row for it is needed here (it is `reads`, not `changes`, in
today.md's touched table).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must land Go to, as well as the insert, on the place this rule names; why: d.02, gap row rule-differs:legal-document.apply-suggestion.r.where-a-missing-clause-goes.go-to-marks-wrong-text |
| legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must find "the card's place" by the place itself, not by matching words that may sit in more than one paragraph; why: d.01, gap row rule-differs:legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted.ambiguous-wording-refused |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-895-896-missing-clause-at-its-place
why: LB-895, LB-896, a missing clause's card and its insert found their place by words, not by the place itself; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.where-a-missing-clause-goes, legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.where-a-missing-clause-goes · The card says where the missing clause goes
**When** a missing clause's card shows, **the system shall** show on it the place the run named for the clause (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), as "Add after <section number> <title>", and an insert **shall** put the clause there, as a clause of its own after that one; **if** the run named no place, **then** the card **shall** say "Add at the end of the document", and an insert **shall** put the clause at the end of the document, as a clause of its own after the last one.

#### legal-document.apply-suggestion.r.how-a-missing-clause-is-inserted · How a missing clause is put in
**When** a person who may apply (legal-document.apply-suggestion.r.only-legal-applies) opens the menu on a missing clause's card, **the system shall** offer the same three choices as Apply, named Add as tracked change, Add without tracking and Add with comment, each with the note of whether it can be undone (legal-document.apply-suggestion.r.each-apply-choice-says-if-it-can-be-undone); the picked wording **shall** go in as a new clause at the card's place, as a tracked insert in the person's name with the time, as plain words, or as a tracked insert with their comment thread (legal-document.apply-suggestion.r.the-comment-is-a-thread), and the card **shall** show it is inserted; **if** the clause the place names changed or is gone since the run, **then the system shall** write nothing and the card **shall** say the document changed since, with Re-run, as legal-document.apply-suggestion.r.a-changed-clause-is-refused says.
