---
id: review-cases.slice.lb-925-repository-clavia-request
kind: review-cases
slice: slice.lb-925-repository-clavia-request
round: 2
status: done
checked: [legal-repository-document.add.k.request-not-openable, legal-repository-document.add~legal-repository-document.l.envelope]
---

# Review of cases: slice.lb-925-repository-clavia-request (round 2)

## 1. Sample
Rows checked: 2 (round 1's sample, fixed). One-way rows checked: 1
(`legal-repository-document.add.k.request-not-openable`). The decider changed one row, the envelope ripple row.

## 2. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.add~legal-repository-document.l.envelope | wrong-fact | book:part-6-vault/legal-repository-document/add.md "a Clavia document keeps its envelope's id; the envelope is DocuSign's and is not changed" | yes | fixed |
| r1.02 | legal-repository-document.add~legal-repository-document.l.request | unclear | book:part-6-vault/legal-repository-document/00-about.md "cascade legal-request.delete.r.also-deletes-the-repository-copy" | no | open |

## 3. Notes on the findings
- r1.01 fixed: the add page's own ripple row says keep (the "book says" the add carries), and the new reason no longer cites the wrong rule. It leaves a gone envelope to l.envelope's open question.
- r1.02 stays open, non-blocking: the reason now names hp.request-gone-around-landing, out of slice.
- The one-way row still holds; its question stays open.
