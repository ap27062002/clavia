---
id: hard-parts.slice.legal-repository-document-set-end-date-edge
kind: hard-parts
slice: slice.legal-repository-document-set-end-date-edge
change: chg.2026-11-14.legal-repository-document-set-end-date-edge
status: draft
---
<!-- TEMPLATE for <book>-work/slices/slice.legal-repository-document-set-end-date-edge/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.legal-repository-document-set-end-date-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 0 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | todo |
| Scale and read limits | todo |
| Abuse | todo |
| Who may do it | todo |
| How it reaches people | todo |
| Links to other things | todo |
| History that must survive a delete | todo |
| People part way through | todo |
| Different behaviour per kind | todo |
| Two things at the same time | todo |
| A trigger or timer that runs twice | todo |
| Old data and the move to the new rule | todo |
