---
slice: slice.legal-template-start-uploading
kind: decision-review
round: 1
reviewer: slice-writer-upload (Claude Opus 5.5)
judged: n/a: no decision page and no question in this slice
---
Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Decision review, round 1: slice.legal-template-start-uploading

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

## Two-way choices the build made where the book is silent
| choice | what the build did | source |
|---|---|---|
| FileDialog Add From sources | Add From lists the Repository, and SharePoint when connected; which other sources (OneDrive, Google Drive, iManage, DocuSign) is left to the PM | fe:clavia/templates/chat/FileDialog.tsx "// PM: which connected sources Add From lists beyond the Repository and SharePoint (OneDrive, Google Drive," |

The places where the build differs from a decided rule are not choices; they are listed in today.md section 6
and as owed tasks in tasks.md. No one-way door was decided here.

## Blind door tests
None: no two-way decision page in this slice.

## Findings
None: no decision page to review.

## Pre-mortems
It is 3 months later and hp.upload-file-not-read failed. The likely reason: the in-memory api builds from library wording, so r.the-file-is-kept-as-it-is cannot hold until a real reader exists. Does the slice guard against it? no: it is an owed task or proof (hard-parts.md).
It is 3 months later and hp.upload-server-check failed. The likely reason: r.who-may asks for a refusal at the server too; there is no server yet. Does the slice guard against it? no: it is an owed task or proof (hard-parts.md).

Reviewed by slice-writer-upload (Claude Opus 5.5): no decisions to agree; the slice rests on decided book rules, with the build's differences written down in today.md section 6.
