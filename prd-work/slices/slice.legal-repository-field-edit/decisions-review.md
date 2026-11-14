---
slice: slice.legal-repository-field-edit
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: e591121dba5be9cd92570d3e400efdf4c6160923d796ddb741da09c0d9799c39
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-field-edit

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
questions, so S3 made no outcome. This section instead reports my own, independent check of that
"0 open questions" claim, done without reading any S2 or S3 agent's reasoning first:

- **`cases.md` section 8 ("Questions").** I read it directly: `None: no questions yet.` No row in
  sections 2-7 names a `q.` id anywhere — the only populated grid row is the history row
  (`legal-repository-field.edit~legal-repository-field.history.none`, answer `keep`, door
  `two-way`), and its `question` cell is `none`. There is nothing here that should have produced a
  question for S3 to answer.

- **`hard-parts.md` section 2.** Two hard parts are `kept`: `hp.closeto-vs-70-percent` and
  `hp.date-shape-for-field-save`. Their `becomes` cells read `out of slice:
  slice.legal-repository-field-highlight` and `proof: picking a day in the custom field's calendar
  saves it as the stored date string ... not as an epoch timestamp ...` respectively. Neither names
  a `q.` id, so neither was dropped on the floor by S2 — both went to the dispositions
  `list_open.py` treats as "another step," not as open questions for S3.

- **On the merits, not just mechanically:**
  - `hp.closeto-vs-70-percent`: I read the book page myself
    (`prd/part-6-vault/legal-repository-field/00-about.md`, the rule
    `legal-repository-field.r.an-edited-value-highlights-only-while-close`). It is `status: decided`
    via `dec.2026-10-27.pm-is-the-reference`, sourced to `pm:answers.md "a text similarity of 70%
    or more between the edited value and the value read"` — a PM decision already on record, not
    an open one-way door. The mismatch the hard part names is between that decided rule and the
    **Get** automation's `closeTo` formula (the highlight/read path), not the **Update** automation
    this slice's own action (`legal-repository-field.edit`) calls. This action only writes the
    field's value; it has no part in computing or showing the highlight. None of the door words
    apply to leaving it out of slice (no stored-data shape change, no permission, no send, no lost
    history, nothing part-way) — it is a bug-boundary call, correctly routed to
    `slice.legal-repository-field-highlight`, which already exists as a separate slice folder. I
    see no one-way door hiding here.
  - `hp.date-shape-for-field-save`: this is a wiring risk inside the build this slice already does
    (the custom-date screen controls named in `cases.md` section 1's gap rows), not a product
    choice. The book's instruction ("Intake's own date picker ... in look and keys") is ambiguous
    only about *which piece of code* to reuse, not about product behaviour: either reading of the
    instruction, once built, must still save a `YYYY-MM-DD` string, because the backend's `field` op
    enforces that shape unconditionally (`day()`'s regex gate) and that enforcement does not change
    with this slice. There is no stored-data shape decision to make and no one-way door word fits
    (nothing is sent, no permission changes, no history is touched); it is correctly a build-time
    proof target rather than a `q.` id.

- **`blind_doors.py`** confirms there are 0 two-way decisions and 0 blind copies to re-test, which
  matches 0 decisions and 0 questions.

- **Conclusion:** "0 open questions" is correct, independently re-derived. The slice has no
  one-way door this step missed; nothing needs to go to the person from S3. The one thing worth
  flagging as a residual risk, not a finding, is `hp.closeto-vs-70-percent` itself: if
  `slice.legal-repository-field-highlight` is never run, the mismatch between the decided 70%
  rule and the deployed `closeTo` formula stays live. That is a risk for that other slice to own,
  not for this one — this slice makes no highlight decision and ships no highlight code.
