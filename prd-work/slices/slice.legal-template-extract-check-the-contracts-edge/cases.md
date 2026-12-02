---
id: cases.legal-template-extract-check-the-contracts-edge
kind: cases
slice: slice.legal-template-extract-check-the-contracts-edge
change: chg.2026-11-30.extract-check-the-contracts-edge-as-built
status: draft
---

# Cases: slice.legal-template-extract-check-the-contracts-edge

## 1. What changes
A contract picked from the Repository in the Extract dialog and deleted before Clavia reads it is left out with "it is no longer in the Repository" and no button, and its words are never read, counted or quoted. The rest of the contracts go on.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.extract-check-the-contracts | legal-template | create (part of the run) | holds the edge rule | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.extract-check-the-contracts.k.deleted-link | end-of-life | the picked Repository document | left out, no button | clear | the run drops the dead pick and goes on | none | two-way | see legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |

## 4. Part-way rows
None: the deletion happens before the run reads; nobody else is inside the run.

## 5. Step kind rows
None: no step kinds change.

## 6. History rows
None: nothing is written about the gone file.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| all picks gone | other | every contract deleted | nothing built | block | every item out goes to "None of the files could be used:" | none | two-way | see legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing |
| the count | other | working steps | "Read N signed contracts" without it | keep | the code still counts it (today.md d.01) | none | two-way | see legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted |
| privacy | other | the deleted document's words | never read, counted or quoted | block | the gone file is never grouped | none | one-way | see conv.template-drafting.r.never-reads-what-the-person-cannot-open |

## 8. Questions
None: q.legal-template-extract-picked-contract-deleted is answered (pm:answers.md "and no button to bring it back; its words are never read, counted or quoted, and the rest go on").
