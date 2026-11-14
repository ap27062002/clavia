---
slice: slice.legal-repository-document-set-renewal
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: 99022bb9b4199166b642512bbf97814abb8b7338ed2675df9f937d6b5997892c
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-renewal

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

There are no decisions and no questions in this slice to pre-mortem. `list_open.py` found 0 open
questions (cases.md section 8 is empty, and hard-parts.md section 2's 3 kept rows all `become`
`proof: ...` or `out of slice: ...`, never a `q.` id), so S3 made no outcome. This section instead
reports my own independent check of that "0 open questions" claim, done without reading any S2 or
S3 agent's reasoning first.

- **`cases.md` section 8** ("## 8. Questions") reads "None: no questions yet." Sections 3-7 are all
  `None: ...` with a reason too; the only populated grid row is the history row
  (`legal-repository-document.set-renewal~legal-repository-document.history.none`, answer `keep`,
  door `two-way`), and its `question` cell is `none`. Nothing here should have produced a question.

- **`hard-parts.md` section 2** has 3 kept rows and 1 dropped row. None of the 3 kept `becomes`
  cells names a `q.` id:
  - `hp.renewal-erase-warning-never-fires` → `proof: a Renewal change ... saves at once with no
    erase-warning and no confirm step ...`
  - `hp.renewal-clear-condition-differs-from-end-date` → `proof: a Renewal pick of Manual or None
    on a document whose autoRenewalEndedOn is already set leaves that field unchanged ...`
  - `hp.renewal-today-stale-at-mount` → `out of slice: slice.legal-repository-document-today-staleness
    ...`
  By the "What is open" rule (SKILL.md: "A kept hard part that becomes `proof: ...` ... goes to
  another step. It is listed, not answered here"), all 3 correctly sit outside S3's job.

- **On the merits, re-tested each, not only mechanically:**
  - `hp.renewal-erase-warning-never-fires`: I read the automation myself
    (`backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`, the `renewal` branch of
    `set`). On a pick that leaves Auto after the End date already passed, the code sets
    `autoRenewalEndedOn` to `today`, which `endDayOf` then uses as the clock start, so
    `pastSeven(nd, today)` is false the moment `today` is read as the end day (`today` can never be
    `>= today + 7 years`). On a pick that moves between Manual and None (never touching Auto),
    `autoRenewalEndedOn` is untouched by this op, so `endDayOf(nd)` equals `endDayOf(d)` and
    `willBeDue == wasDue`; the `willBeDue && !wasDue` guard the erase-warning shares with every op
    (`case 'renewal'` sits above that shared guard in the same function) cannot fire either way. The
    warning is real code (`Switching off Auto after the End date` branch of `set-end-date` can trip
    it; `renewal` structurally cannot), and door word "deletes data"/"privacy" do not apply because
    no deletion or exposure happens on this path — this is a build-sequencing risk (someone "fixing"
    the gate to fire), correctly carried forward as a proof, not a one-way door hiding here.
  - `hp.renewal-clear-condition-differs-from-end-date`: confirmed against the same file. The
    `renewal` branch: `if (val == 'auto' && day(d.autoRenewalEndedOn) != null) unset(...)` — clears
    only on a pick of Auto. The `endDate` branch: `if (day(d.autoRenewalEndedOn) != null)
    unset(...)` — clears on any End date change, unconditioned on Renewal's value. The two
    conditions are independently written and genuinely differ, exactly as the hard part says. No
    door word applies (the field's shape and meaning are unchanged; this is a read of existing
    behaviour for the builder, not a product choice), so this is correctly a proof target, not a
    question.
  - `hp.renewal-today-stale-at-mount`: confirmed `RepositoryDocumentPage.tsx` line 415,
    `const [today] = useState(todayIso)`, read once at mount and reused by every `run(...)` call,
    Renewal's `FieldPicker` (`onPick={(v) => void run('renewal', v)}`, line 573) included. This is
    the same page-level staleness `set-end-date` already ships against; pushing it to a separate
    slice (`slice.legal-repository-document-today-staleness`) rather than fixing it inside this one
    action is right, since a per-action fix here would leave every other Document Field save (type,
    counterparty, terminated, custom field) still stale, and the fix is naturally one page-level
    change, not five repeated ones. No one-way door word applies (nothing is sent, stored in a new
    shape, or made permanent by this slice choosing to defer it); the proof and the fix both belong
    to the other slice, which this slice's `cases.md`/`chg.md` do not need to gate on.

- **`blind_doors.py`** confirms 0 blind copies, matching 0 two-way decisions to re-test.

- **Conclusion:** "0 open questions" is correct, independently re-derived. The slice has no
  one-way door this step missed; nothing needs to go to the person from S3. Residual risk worth
  naming (not a finding): if `slice.legal-repository-document-today-staleness` is never run, the
  Renewal save keeps recording `autoRenewalEndedOn` against a day that can be a day stale across
  midnight. That risk belongs to that other slice, which this one does not decide or build.
