---
slice: slice.legal-repository-document-set-counterparty
kind: decision-review
round: 1
reviewer: fresh-reviewer
judged: b3b1dcee4123d01d3da8833da2a563019a9b1ff3662b1368ce387dd5313d1d9c
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-counterparty

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems
None: cases.md section 8 has no open question and hard-parts.md section 2 keeps no hard part (`becomes` a `q.` id), so S3 made no outcome for this slice to test.

Checked instead: whether that absence is right. `cases.md`'s one row (the history row, `legal-repository-document.set-counterparty~legal-repository-document.history.none`) is answered `keep` with a reason, not `unknown`, and names no `q.` id. `hard-parts.md` section 1 shows `finders/book.md` and `finders/code.md` each wrote real rows (book.1, book.2, code.1, code.2) with a code quote each — the two live finder files are not empty — but section 2 lists none of them as kept, and section 3 still reads `todo` for every prompt rather than `does not apply: <reason>` or a row id. `check.py` does not block on that (D1 only reads `cases.md`'s own `todo` rows, not section 3's wording), so this review cannot turn it into a finding against an S3 outcome — there is no outcome it belongs to. It is flagged here instead, for the person taking this slice on: before trusting "0 hard parts" for this change, re-open the hard-part judge step on `finders/book.md` and `finders/code.md`'s four rows (a possible duplicate-counterparty-name race on concurrent saves; a read-cap note on the exact-match write path) and decide each `kept` or `dropped` with a reason, rather than leaving section 2 empty by default.
