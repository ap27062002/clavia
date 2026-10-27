---
id: proof-results.<slug>
kind: proof-results
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
tenant: <test tenant host>
run_by: <prover agent name>
built_by: [<name of each agent that built this slice>]
round: 1
lock_checked_at: <yyyy-mm-ddThh:mm:ssZ>
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/proof-results.md. start.py writes sections 1, 2 and 3.
     The prover fills section 2 and writes the evidence files. The result checker writes section 4.
     result: pass, fail, not-run (todo until the prover fills it).
     kind: new or ripple, as in proofs.md; ripple also for an old proof found in the book.
     evidence: a path inside the slice folder, or a link. start.py fills evidence/r<round>-<proof slug>.md.
       That file holds ```evidence blocks (templates/evidence.md). A pass needs at least one block of each
       oracle the proof names. A link alone (for example a Test Studio run page) is not enough for a pass.
     rule: the rule id the proof proves. For a fail, the one rule the evidence breaks.
     bug: the cell shape is fixed (LINE.md; check.py P01 and P06):
       pass     -> none
       fail     -> bug: bug.<slug>: <what is wrong, in one line>   (bug.<slug> is the id write-back and bugs.md use)
       not-run  -> not-run: <reason>
       todo     -> todo (start.py writes it; the prover replaces it)
     Rows of an earlier round stay. A new round adds rows with the next round number.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proof results: slice.<thing>-<slug>

## 1. Lock check
<!-- start.py writes this table. lock result: match or changed-with-reason. -->
| proof | hash in lock | hash now | lock result |
|---|---|---|---|
| proof.label-delete-refused | 1a2b3c4d5e6f7a8b | 1a2b3c4d5e6f7a8b | match |

## 2. Results
<!-- EXAMPLE ROWS below. -->
| proof | round | result | evidence | kind | rule | bug |
|---|---|---|---|---|---|---|
| proof.label-delete-refused | 1 | fail | evidence/r1-label-delete-refused.md | new | label.delete.r.in-use | bug: bug.label-delete-ignores-open-tasks: the delete answered deleted and L1 is gone; the in-use check reads archived tasks only |
| proof.task-delete-keeps-history | 1 | pass | evidence/r1-task-delete-keeps-history.md | ripple | task.delete.r.history-kept | none |

## 3. Rules reached with no proof
<!-- start.py writes this table: rules a row in cases.md reaches that no proof in proofs.md or the book
     proves. write-back adds a proof for each. With none, one line: "None: every rule reached has a proof." -->
| rule | reached by |
|---|---|
| task.archive.r.labels-kept | label.delete~task.l.labels |

## 4. Result checker
<!-- The result checker writes this. One row per proof pick_sample.py listed.
     verdict: agree, or disagree (then the row in section 2 goes back to todo).
     Rows are only added. A later round adds its rows below the earlier ones (a new table under a
     "Round <n>" line is fine). For each proof only its last row counts (check.py P12). -->
| proof | verdict | what was read again | finding |
|---|---|---|---|
| proof.label-delete-refused | agree | get_records app_label lbl_t1_0118: total 0 | none |
