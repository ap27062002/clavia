---
id: chg.2026-11-16.b1-11-a-changed-clause-is-refused
kind: change
title: Apply and Undo refuse a clause that changed since, in the Word add-in (B1.11)
slice: slice.b1-11-a-changed-clause-is-refused
status: open
skill_version: git:c887d863 files:882d9a07
---

# Apply and Undo refuse a clause that changed since, in the Word add-in (B1.11)

## 1. Why
QA (Sujal Aggarwal, real Word on the web, 16 Nov 2026, case B1.11/H7): ran the Cority – Mutual NDA
playbook, opened the 9.2 Notices card, typed " QAEDIT" at the end of the clause in Word, pressed
Apply as tracked change: it applied anyway, the proposal written over the edited clause, " QAEDIT"
left after it, and the card said Applied. The book already says a changed clause is refused, by
Apply (legal-document.apply-suggestion.r.a-changed-clause-is-refused) and by Undo
(legal-document.undo-suggestion.r.a-changed-clause-is-not-undone) — this is a **code** bug, not a
book bug: the Word add-in had no guard of its own for either rule; the engine finds a clause by a
fuzzy word match, so a few extra typed-in words still matched and were overwritten. No book row
changes: both touched rows below keep their text exactly as the book already has it, so decide-cases
and the plan-tasks that follow this slice can point at the fixed code against the same unchanged
rules.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the Word add-in must follow it too, with its own guard against the run's own reading (the Doc API's paragraph guard the rule names is the web request page's mechanism; Word's is documentAtRun/changedSinceRun, same outcome); why: d.01, rule-differs:legal-document.apply-suggestion.r.a-changed-clause-is-refused.word-add-in-had-no-changed-since-check |
| legal-document.undo-suggestion.r.a-changed-clause-is-not-undone | changed | part-4-requests/legal-document/undo-suggestion.md | target text kept; the Word add-in must follow it too, with its own guard (afterKeys, recorded as the apply leaves the clause, compared against the document at Undo); why: d.02, rule-differs:legal-document.apply-suggestion.r.a-changed-clause-is-refused.word-add-in-had-no-changed-since-check |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.b1-11-a-changed-clause-is-refused
why: B1.11 (case B1.11/H7), the Word add-in wrote a changed clause over instead of refusing; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.a-changed-clause-is-refused, legal-document.undo-suggestion.r.a-changed-clause-is-not-undone]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.a-changed-clause-is-refused · A clause that changed since the card was made is not overwritten
**If** the clause's paragraph changed in the live doc after the run or Clavia read it (someone typed in it, accepted a change in it, or applied to it first), **then the system shall** refuse the apply with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run; a write that fails **shall** leave the card open with the reason, and the card's Apply menu **shall** be off while its write runs.

### part-4-requests/legal-document/undo-suggestion.md, 2. Rules

#### legal-document.undo-suggestion.r.a-changed-clause-is-not-undone · Words changed since the apply are not overwritten by Undo
**If** the applied words changed after the apply (someone typed in them, or accepted or rejected the tracked change), **then the system shall** refuse the undo with the Doc API's paragraph guard, overwrite nothing, and the card **shall** say the clause changed since and offer Re-run.
