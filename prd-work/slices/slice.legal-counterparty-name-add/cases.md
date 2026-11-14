---
id: cases.legal-counterparty-name-add
kind: cases
slice: slice.legal-counterparty-name-add
change: chg.2026-11-14.legal-counterparty-name-add
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-counterparty-name-add

## 1. What changes
target text kept; the code must follow it (gap rows missing-action:legal-counterparty-name.add, missing-action:legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, missing-action:legal-counterparty-name.add.r.spaces-around-a-name)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-counterparty-name.add | legal-counterparty-name | create | chg names legal-counterparty-name.add | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-counterparty-name.add~legal-counterparty-name.history.none | history | legal-counterparty-name.history.none | copies nothing; personal none | keep | this change wires the frontend to the automation the book already names (the deployed Update automation's n_nameW step, see today.md t.03) and, once built, the Intake submit path; it adds no history, audit, log or activity row and copies no field into one — adding a name still leaves the stored name row as its only trace, as legal-counterparty-name.history.none already says | none | two-way | see legal-counterparty-name.history.none |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
