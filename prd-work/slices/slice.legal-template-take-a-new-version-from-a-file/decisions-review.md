---
slice: slice.legal-template-take-a-new-version-from-a-file
kind: decision-review
round: 1
reviewer: slice-writer-upload (Claude Opus 5.5)
judged: n/a: no decision page and no question in this slice
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Decision review, round 1: slice.legal-template-take-a-new-version-from-a-file

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Two-way choices the build made where the book is silent
None: `grep "// PM:"` over this slice's code finds no choice made where the book is silent.

The places where the build differs from a decided rule are not choices; they are listed in today.md section 6
and as owed tasks in tasks.md. No one-way door was decided here.

## Blind door tests
None: no two-way decision page in this slice.

## Findings
None: no decision page to review.

## Pre-mortems
It is 3 months later and hp.version-right-twice failed. The likely reason: a role taken away between the card and the blanks card would still let the version in; the backend must check at the save. Does the slice guard against it? no: it is an owed task or proof (hard-parts.md).

Reviewed by slice-writer-upload (Claude Opus 5.5): no decisions to agree; the slice rests on decided book rules, with the build's differences written down in today.md section 6.
