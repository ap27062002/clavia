---
id: review-cases.slice.lb-925-repository-clavia-request
kind: review-cases
slice: slice.lb-925-repository-clavia-request
round: 3
status: done
checked: [legal-repository-document.add.k.request-not-openable]
skill_version: git:746d10f06 files:882d9a07
---

# Review of cases: slice.lb-925-repository-clavia-request (round 3)

## 1. Sample
Rows checked: 1. One-way rows checked: 1 (`legal-repository-document.add.k.request-not-openable`, the only row left in `cases.md`).
The ripple row `legal-repository-document.add~legal-repository-document.l.envelope` and the history row
`legal-repository-document.add~legal-repository-document.history.none` were removed from `cases.md` when the
slice was narrowed; the add action is now built by slice.lb-925-repository-clavia-landing, so they are out of this slice.

## 2. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.add~legal-repository-document.l.envelope | wrong-fact | book:part-6-vault/legal-repository-document/add.md "a Clavia document keeps its envelope's id; the envelope is DocuSign's and is not changed" | yes | fixed |
| r1.02 | legal-repository-document.add~legal-repository-document.l.request | unclear | book:part-6-vault/legal-repository-document/00-about.md "cascade legal-request.delete.r.also-deletes-the-repository-copy" | no | open |

## 3. Notes on the findings
- r1.01 was fixed in round 2; its row is now out of slice, so it is not rechecked.
- r1.02 is non-blocking and belongs with the add, now slice.lb-925-repository-clavia-landing.
- The one-way row still holds: `unknown`, one-way, question open with the PM.
