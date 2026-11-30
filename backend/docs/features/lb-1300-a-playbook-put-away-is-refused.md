# A run on a playbook put away between the pick and Run is refused in plain words

Ticket: LB-1300. Slice: `slice.lb-1300-a-playbook-put-away-is-refused`.
Book: `prd/part-4-requests/legal-document/run-playbook.md`, rule
`legal-document.run-playbook.r.a-playbook-put-away-is-refused`. Decision (engineering, Harshal Kotti, 2026-11-29,
on Atlas LB-1300): `dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused`.

Found by the QA loop (2026-11-28 full run, case
`qa.flow.request-doc-playbook-ask.playbook-archived-between-pick-and-run`) and built on **QA** (`qa.unifyapps.com`) on
2026-12-01. The automation is linked directly to QA's Legal Brain solution (`e_6af4bf612d067e7ff85c719f`, read back with
find_entity_solutions). Nothing on UAT (orbit) changed. The export in `backend/entities/WORKFLOW_DEFINITION/` is the QA
version.

| automation | id | version (deployment) | what changed |
|---|---|---|---|
| LB \| review.analyse_document | `6ae6c2536c50a7193c1c20dc` | v58 (deployment 35) | step "Refuse a playbook that is not live and published" (`n_nux0r`): a playbook whose status is `archived` stops with "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key. A draft, a playbook with no status, a missing playbook and one with no published version keep their words. It is still a thrown stop, which `app/src/data/callable.ts` `failureMessage` shows because the words start with "Refused:" |

**v58 is built on the merged v54 code (LB-1180), not on QA's v55/v56.** QA's v55 was deployed at 14:27 IST on
30 Nov by the unknown sync that put older versions on QA. It had lost LB-1180: the contract key came from the run id
again (`n_c4wor` read `executionId`, one `create_record` instead of the upsert and its retry). v58 is v54 plus the
archived line. The only other difference the compiler made is a new id for one bulk-create node (`n_qe8gs` is now
`n_lmvpr`), with the same inputs and edges.

No object changed. No data source changed. Rollback: save the merged v54 code (export `_54` on main before this PR) and deploy it; that drops only the archived line. QA's v56 (deployed v55) was the version found before this work, but it is the 30 Nov revert without LB-1180, so it is not a rollback target.

## Test runs on QA (2026-12-01)

- Archived (`qa-test-only-lb-1300-a`), saved v58: 6b0dea543f3b26613f91e3f5, stops at `n_nux0r` with the new words.
  Deployed lane: 6b0deaab3f3b26613f91ed82, same words.
- Draft (`qa-test-only-lb-1300-b`): 6b0dea5d3f3b26613f91e510, "Refused: playbook qa-test-only-lb-1300-b is draft, not
  live. Nothing was written." (unchanged).
- Missing key: 6b0dea6b3f3b26613f91e65b, "Refused: no playbook found with key qa-test-only-lb-1300-none. Nothing was
  written." (unchanged).
- Live (`playbook-z28oqm`): 6b0dea793f3b26613f91e7e9 COMPLETED, contract `WORD-3e3472ee0ab53ce747c22900`: the key comes
  from reader, document and playbook again (LB-1180 back).
- OBJ_lb_contract count before and after the refused runs: 333 and 333.
- On screen (2026-12-01), local dev server on this branch against QA with `VITE_SIDE_PANE=1`, signed in as the test
  user hk2: RQ-1540, document Mutual NDA v5, Playbook tab, searched "LB-1300", the row "QA test only - LB-1300 put away
  on screen" was listed; it was then put away (status archived) and Run was pressed. The pane showed "Couldn't run the
  playbook" with "Refused: this playbook was put away, so it cannot run. Nothing was written." and Run another
  playbook; no playbook key on screen; the call answered 500 with that rootCauseMessage. No OBJ_lb_contract names the test playbooks.
- Seen on the way: on RQ-2385 the test documents' Doc API blocks carry no text, so the pane sends a documentText of
  only line breaks and the run stops at "Refused: documentText is required." before the playbook is read. That is
  those test documents, not this change.

## Standard flag

analyse_document was standard on QA. The flag was cleared with `6afb30065d7fcf776683ccb1` (action clear, run
6b0de8463f3b26613f91a4b7), and read back false. It was not set back: the restore helper `6af873796201ab116dd82039` does
not list this id. The next config sync may put an older version back unless its source environment gets this change.

## QA test data left (deleting it needs a person's yes)

- OBJ_lb_playbook: `qa-test-only-lb-1300-a` (archived), `qa-test-only-lb-1300-b` (draft), `qa-test-only-lb-1300-c`
  (archived, used on screen).
- OBJ_lb_playbook_version: `qa-test-only-lb-1300-c-v1` (a copy of playbook-z28oqm's v1 snapshot).
- OBJ_lb_contract: `WORD-6b0de91a3f3b26613f91be72` (from a run on QA's reverted v57, keyed by run id),
  `WORD-3e3472ee0ab53ce747c22900` (v58), each with its review clause rows.

## Open

- UAT (orbit) does not have this version, or LB-1180.
- The other refusals in the same step still name the playbook key (draft, no status, missing, no published version).
  The decision covers only a playbook put away.
