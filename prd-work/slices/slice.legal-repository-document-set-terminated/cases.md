---
id: cases.legal-repository-document-set-terminated
kind: cases
slice: slice.legal-repository-document-set-terminated
change: chg.2026-11-14.legal-repository-document-set-terminated
status: draft
---

# Cases: slice.legal-repository-document-set-terminated

## 1. What changes
target text kept; the code must follow it (gap rows missing-action:legal-repository-document.set-terminated, missing-screen-control:screen.repository-details.status)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.set-terminated | legal-repository-document | update | chg names legal-repository-document.set-terminated | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.set-terminated~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | the change only wires the Status field's Terminated choice and its Undo to the Update automation's existing `terminated` op (t.01, t.02); it adds no history, audit, log or activity row and copies no field into one. The document still writes no history row on a termination or an undo, as it does today | none | two-way | see legal-repository-document.history.none |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
