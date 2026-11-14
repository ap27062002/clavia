---
slice: slice.legal-repository-document-set-end-date
kind: decision-review
round: 1
reviewer: fresh-reviewer-lb750
judged: 8352fb5a2ef461b056d4c682631cfb342b3ba4a595d60a5312cd191d34433d3c
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-end-date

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
None: cases.md section 8 has 0 open questions, hard-parts.md section 2 has 1 kept hard part
(`hp.end-date-warn-before-retention-needs-a-proof`) and it `becomes: proof: ...`, not a `q.` id, so
S3 made no decision and no question for this slice. `blind_doors.py` wrote 0 blind copies, confirming
0 two-way decisions. There is nothing for a door test or a pre-mortem to check.

Independent check of "0 open questions is correct" (not a maker of this slice, read fresh):

- **cases.md section 8** ("## 8. Questions") reads "None: no questions yet." No row names a `q.` id anywhere
  in cases.md (sections 3-7 all answer `none`/`n/a` with a reason, no `question` cell names a `q.` id).
- **hard-parts.md section 2** has one kept row, `hp.end-date-warn-before-retention-needs-a-proof`, with
  `becomes: proof: an End date edit (a picked day or Clear) that would newly put the document more than
  7 years past its end warns before saving, saves and sets erase-not-before 24 hours out only when
  confirmed, and Cancel saves nothing`. That is a proof target, not a `q.` id, so by the "What is open"
  rule (SKILL.md: "A kept hard part that becomes `proof: ...` ... goes to another step. It is listed,
  not answered here") it is correctly outside S3's job.
- **On the merits**, re-tested whether the warn-before-saving behaviour is really already a decided,
  two-way-safe book rule, or whether it is actually a new one-way permission/law-adjacent call that
  should have gone to the person in this slice:
  - The warning is `legal-repository-document.set-end-date.t.erase-warning`, which the action page
    (`prd/part-6-vault/legal-repository-document/set-end-date.md`) points to
    `legal-repository-document.erase-after-retention.r.a-hand-edit-into-retention-asks-first`.
  - That rule's `status: decided`, `decision: dec.2026-11-13.every-newly-due-document-waits-a-day`, with
    `sources: pm:request-2026-11-12-repository.md "Warn before saving"` and `"24 hours, like uploads"`.
  - Both decision pages that cover it, `dec.2026-11-13.warn-before-an-edit-makes-it-due` and
    `dec.2026-11-13.every-newly-due-document-waits-a-day`, carry `door: one-way` and `decided_by:
    Hitansh Chandra` with a dated PM-answer quote (`pm:answers`-style quote on a request file), i.e. a
    real person already decided this one-way door (it is deleting data for good, so it correctly went
    through a person, not an agent) — and did so before this slice existed.
  - So this slice does not face an open one-way door: it only has to build what a person already decided
    and prove it with `hp.end-date-warn-before-retention-needs-a-proof`'s proof line. Re-deciding it here
    would have been wrong in the other direction (re-litigating an already-decided door), which
    hard-parts.md correctly avoided per `hp.mid-delete-and-same-time-already-decided`'s sibling reasoning.
  - Failure scenario checked for: a builder of t.04 (the End date UI) calls Update once, reads
    `ok`/`document` back, and saves without ever wiring the two-step confirm, because nothing about the
    `endDate` case alone says the gate exists. That is exactly why the hard part was kept as a proof
    (not dropped): `plan-tasks` must carry this proof forward as a task, or the UI build will ship with
    a silent gap. This is a build-sequencing risk, not an undecided door, so it does not belong in
    `questions.md`.
- **Conclusion:** "0 open questions" is correct. No finding.
