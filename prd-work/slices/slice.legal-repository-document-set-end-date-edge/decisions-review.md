---
slice: slice.legal-repository-document-set-end-date-edge
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: 1ca599305085c0d8cc5fe41ef23cbe802475bbd39a4c7bb3d802bf27a0361fc2
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-end-date-edge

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

There are no decisions and no questions in this slice to pre-mortem — `list_open.py` found 0 open
questions, so S3 made no outcome. This section instead reports my own, independent re-derivation
of that "0 open questions" claim, read from the source files myself rather than taken on trust.

- **`cases.md` section 8 ("Questions").** Reads `None: no questions yet.` No row in sections 2-7
  names a `q.` id: section 2's one action row (`legal-repository-document.set-end-date`) has no
  ripple, part-way or step-kind rows (sections 3-5 are each `None`), and the one history row
  (section 6, `legal-repository-document.set-end-date~legal-repository-document.history.none`)
  has `question: none` and answer `keep` on door `two-way` — a routine confirmation that an
  unrelated history field stays untouched, not a hidden open door.

- **`hard-parts.md` section 2 is empty — this is the one thing worth surfacing.** Section 1's
  finder table claims `book: 0 rows` and `code: 0 rows`, but `finders/book.md` actually holds 4
  rows (`book.1`-`book.4`) and `finders/code.md` holds 3 (`code.1`-`code.3`), each with real,
  specific evidence (the terminated-while-in-force precedence, the `auto-renewal-ended-on`
  cross-action contract with `set-renewal`, the per-person "today," the stale frontend `today`
  value, the save-order dependency with the erase-warning rule, and the unconditional clear vs.
  `endDayOf`'s branch order). None of those 7 finder rows was ever merged into section 2 as
  `kept`/`dropped` with a `becomes` target — the hard-part judge step of decide-cases (S2) did not
  run (or did not finish) on this slice. `list_open.py`'s `read_hard_parts` reads only section 2's
  table, so with that table empty it correctly reports 0 kept hard parts and 0 homeless ones —
  the script is not wrong, but the input it reads is incomplete.
  - I do not treat this as a blocking finding **of this review**, because `make-decisions` (S3)
    only answers what S2 handed it, and the fix (running the hard-part judge to disposition
    `book.1`-`book.4` and `code.1`-`code.3`) is S2's job, not S3's. Re-running S2 is outside this
    step's scope and outside the folder this run was told to touch.
  - On the merits: reading the 7 finder rows myself, none of them reads as a one-way or two-way
    **product** door the person must decide — they are build/proof risks about getting one save's
    existing logic right (ordering, precedence, stale frontend state), not new behaviour choices.
    `cases.md` section 1 already says the target text is "kept" and "the code must follow it,"
    which is consistent with that reading. So I find no one-way door hiding behind the gap.
  - I surface it anyway because `code.1`-`code.3` in particular look like proof material
    (`write-proofs`, S4) that plan-tasks (S5) should make sure is covered by a task and a proof
    row, even though they were never formally routed there via a `becomes: proof: ...` line. I
    checked `prd/proofs.md`'s rows for the two touched rules by eye and did not find a row that
    exercises the terminated-while-in-force case or the stale-`today` ordering explicitly; this is
    a gap worth a line in the hand-off, not a change to this slice's own files.

- **`blind_doors.py`** wrote 0 blind copies, confirming 0 two-way decisions exist to re-test.

- **Conclusion:** "0 open questions" and "0 decisions" are correct, independently re-derived.
  No one-way door was missed by S3. The one open item is that `hard-parts.md` section 2 for this
  slice was never filled in by decide-cases' hard-part judge, even though its finders found real
  rows; that is a decide-cases (S2) gap to close, not a finding against this S3/S5 run.
