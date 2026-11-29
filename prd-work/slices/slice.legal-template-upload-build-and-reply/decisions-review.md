---
slice: slice.legal-template-upload-build-and-reply
kind: decision-review
round: 1
reviewer: slice-writer-upload (Claude Opus 5.5)
judged: n/a: no decision page and no question in this slice
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Decision review, round 1: slice.legal-template-upload-build-and-reply

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

## Two-way choices the build made where the book is silent
None: `grep "// PM:"` over this slice's code finds no choice made where the book is silent.

The places where the build differs from a decided rule are not choices; they are listed in today.md section 6
and as owed tasks in tasks.md. No one-way door was decided here.

## Blind door tests
None: no two-way decision page in this slice.

## Findings
None: no decision page to review.

## Pre-mortems
It is 3 months later and hp.build-once failed. The likely reason: the in-memory api refuses a second answer to a settled card; the real automation must do the same across a dropped connection. Does the slice guard against it? no: it is an owed task or proof (hard-parts.md).
It is 3 months later and hp.build-reads-back failed. The likely reason: the store is in memory, so nothing survives a reload until the backend writes legal_template. Does the slice guard against it? no: it is an owed task or proof (hard-parts.md).

Reviewed by slice-writer-upload (Claude Opus 5.5): no decisions to agree; the slice rests on decided book rules, with the build's differences written down in today.md section 6.
