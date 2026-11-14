---
slice: slice.legal-repository-document-set-terminated
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: 332e4011ce8d7cd18f79cb995f86c5acd7b3d8a11c2a2c6e3d1ef73ea6024042
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-document-set-terminated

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
  (`legal-repository-document.set-terminated~legal-repository-document.history.none`, answer
  `keep`, door `two-way`), and its `question` cell is `none`. There is nothing here that should
  have produced a question for S3 to answer. I re-checked the reason text myself: it says the
  change only wires the Status field's Terminated choice and its Undo to the existing Update
  automation's `terminated` op, adding no history row and copying no field into one — that is
  correct against the code read in `finders/code.md` and `hard-parts.md` (the `terminated` case in
  `be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json` only sets
  `terminatedOn`/`terminatedWhileInForce`/`erase-not-before`/`last-updated`, nothing history-shaped).
  None of the door words (stored data in a new shape, personal/private data, a right or role,
  lost history, a send that leaves the app) apply to an answer that keeps today's behaviour
  unchanged, so `two-way` is the right call and it did not need to go to the person.

- **`hard-parts.md` section 2.** Five hard parts: four `kept`, one `dropped`. I checked each
  `becomes` cell by hand; none names a `q.` id, so `list_open.py` is right that none was dropped on
  the floor by S2.
  - `hp.undo-is-a-separate-button-not-the-dropdown` → `proof: ...`. This is a build-fidelity gap
    (the shipped `RepositoryDocumentPage.tsx` renders a dedicated Undo button instead of reopening
    `ChoiceMenu`), not a product choice: the book's own screen rows (`screen.repository-details.status`,
    `screen.repository-details.status-option`) and worked example already say what the control must
    do and look like; there is nothing left for a person to decide, only something for a tester to
    confirm against the existing rule. No door word applies (no data-shape change, no permission,
    no send, nothing part-way) — correctly a proof target, not a question.
  - `hp.stale-mounted-today-can-misdate-a-termination` → `proof: ...; out of slice:
    slice.legal-repository-document-set-renewal`. I read the evidence: the page captures `today`
    once at mount and never refreshes it, which is a code-correctness risk (a stale date flowing
    into a save), not an open product question — the book's rule
    (`legal-repository-document.set-terminated.r.terminated-ends-it-that-day`, "the system shall
    store that day as its termination date") already says what day must be stored; the gap is that
    the code does not reliably compute "that day." Nothing about choosing to fix (or defer) a
    client-side staleness bug touches stored-data shape, privacy, permissions, sends or lost
    history, so it is correctly a proof/out-of-slice target, not a one-way door. I confirm the
    `renewal` op shares the same stale `today` and is rightly routed to the other slice, since this
    slice's own action (`set-terminated`) is only required to fix its own save path.
  - `hp.undo-erase-warning-has-no-dedicated-proof` → `proof: ...`. The code path for Undo already
    reaches the shared 24-hour erase-warning gate correctly (confirmed in the hard part's own
    evidence: `nd` for Undo clears `terminatedOn`/`terminatedWhileInForce`, so `pastSeven(nd,
    today)` is worked out from the document's own End date exactly as
    `legal-repository-document.set-terminated.t.erase-warning` requires). This is "untested,
    not undecided" — the book already settled the warning's behaviour for this action; what is
    missing is a proof exercising it, which is exactly what the `becomes` cell asks for. No door
    word applies.
  - `hp.direction-of-the-seven-year-clock-already-proven` → `proof: run
    proof.repository-details-terminated-and-undone ...`. I checked `prd/proofs.md`: this proof
    exists, is agreed, and its given/when/then lines cover the three starting states the hard part
    names (active, already-expired, auto-renewing-active). The rule it proves
    (`legal-repository-document.set-terminated.r.terminated-ends-it-that-day`) is already
    `status: decided`. Nothing here is an open choice; it is a run-the-existing-proof task for the
    build step.
  - `hp.already-decided-risks-for-set-terminated` → `dropped`. I independently re-read the action's
    own book page sections the `becomes` cell cites: section 5 answers the retention-erase
    part-way row `clear`, and section 6 already answers the same-time, changed-while-open and
    deleted-link rows through rules shared by every action on this entity
    (`legal-repository-document.r...` rules read in `hp.undo-is-a-separate-button-not-the-dropdown`'s
    and the prompt list's own citations). None of the four names a number, a code line, or an
    effect specific to this change that the book has not already settled — the drop is correct.

- **Prompt list (section 3).** Every row that says "does not apply" gives a reason that points at
  an already-decided book row or an already-built, unchanged piece of the data shape (fields that
  already exist, a role gate already shared by every op, a part-way answer already on the action's
  own page). I spot-checked three of these against the book pages they cite
  (`legal-repository-document.set-terminated.k.who-may`,
  `legal-repository-document.set-terminated.k.outside`,
  `legal-repository-document.set-terminated.k.server-check`) and each does say what the row claims.
  None hides a live, undecided choice.

- **Conclusion:** "0 open questions" is correct, independently re-derived. This slice has no
  one-way door S2 or S3 missed; nothing needs to go to the person from S3. The one thing worth
  flagging as a residual risk, not a finding, is `hp.stale-mounted-today-can-misdate-a-termination`:
  the stale-`today` bug is real and shared with the renewal op, so until
  `slice.legal-repository-document-set-renewal` (or this slice's own build step) fixes the mount-time
  capture, a document opened before midnight and terminated after it can misdate
  `terminatedOn`/`terminatedWhileInForce`. That is a build-time proof/fix target for this slice and
  the named sibling slice to carry, not a question for the person — it changes no product rule.
