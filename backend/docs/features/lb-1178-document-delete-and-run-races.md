# A document's delete takes its runs and copies; two opens or two runs at once share one file or contract

Tickets: LB-1178, LB-1322, LB-1142, LB-1180. Slice: `slice.lb-1178-document-delete-and-run-races`.
Book: `prd/part-4-requests/legal-document/delete.md`, `run-playbook.md`, `open-in-editor.md`. Decisions (engineering,
Harshal Kotti, 2026-11-30): `dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run`,
`dec.2026-11-30.a-delete-erases-each-versions-doc-record`, `dec.2026-11-30.a-second-open-at-once-joins-the-first-file`,
`dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook`.

All four were found by the QA loop (2026-11-28 full run) and built by engineering on **QA** (`qa.unifyapps.com`) on
2026-11-30. All three automations are linked directly to QA's Legal Brain solution (`e_6af4bf612d067e7ff85c719f`, read
back). Nothing on UAT (orbit) changed. The exports in `backend/entities/WORKFLOW_DEFINITION/` are the QA versions.

| automation | id | version (deployment) | ticket | what changed |
|---|---|---|---|---|
| Legal Document \| Change | `6add049ef14ba609d4f9200e` | v34 (deployment 24) | LB-1178 | op delete fetches every `OBJ_lb_contract` whose `legal_document_id` is the document, deletes each one's `OBJ_lb_contract_review_clause` rows (by contract key), then the contracts, before the comments and the row |
| Legal Document \| Change | `6add049ef14ba609d4f9200e` | v34 (same deploy) | LB-1322 | op delete erases every version's `e_artifact_doc` (the row's `artifactId` and every `versions[].artifactId`) before the row goes; afterwards the Doc API answers 404 for a read or a write |
| Legal Document \| SharePoint | `6ae5fdc8bd879d1920878b09` | v73 (deployment 40) | LB-1142 | op open, first file of a version: when the file name is already taken, or SharePoint did not take the upload, wait 3 s, read the document again and, if another open kept its file on this version's session, answer that link (action `opened`) and add the caller to `openedBy`; otherwise unchanged |
| LB \| review.analyse_document | `6ae6c2536c50a7193c1c20dc` | v54 (deployment 32) | LB-1180 | a new contract key is `'WORD-'` + the first 24 hex characters of sha256(source\|userId\|lookup_hash\|playbook_key), written by a bulk upsert (onError CONTINUE); if it did not insert, a second upsert writes onto the other run's row |

Legal Document \| Doc API (`6adf4d01dc9159704c386e3d`, v30, deployed 29) is not changed. No object changed. No data
source changed.

## Test runs on QA (2026-11-30)

- LB-1178: happy 6b0c92bda101da58109db6cf (test copy 6b0c92ada101da58109da49e, legal gate opened): 2 contracts and 3
  clause rows deleted, read back gone. Refused: 6b0c92bca101da58109db6c1 (out for signature) and 6b0c92a2a101da58109d82ca
  on v34 itself (not legal): contract TEST-LB1178-B and its clause stay.
- LB-1322: 6b0c92bda101da58109db6cf deleted both copies; Doc API reads after it 6b0c92d791f33f70ab7e2695,
  6b0c92d8a101da58109dbfcf, 6b0c92daa101da58109dbffd, 6b0c92dba101da58109dc04e all ok false, 404. Out for signature kept
  its copy (read 6b0c92dda101da58109dc164 still ok).
- LB-1142 (copy 6b0c943991f33f70ab7e772f, identical to v73 apart from an opened legal gate and a breakable upload
  folder): two opens at once 6b0c94dba101da58109e4f63 + 6b0c94db91f33f70ab7e96ce, both ok, same file; upload failed
  and joined 6b0c9539a101da58109e5dbf; upload failed with no other open, refused 6b0c9523a101da58109e5a83; normal open
  6b0c949b91f33f70ab7e8766; not legal on v73 6b0c956491f33f70ab7eb090.
- LB-1180: two runs at once 6b0c91d891f33f70ab7de42d (COMPLETED) + 6b0c91d891f33f70ab7de42e (COMPLETED_WITH_FAILURE,
  retry n_2w1kn completed): both answered WORD-4d2e25d082c6c005b1f88b8b, one contract, 6 clause rows. Rerun reuses the
  key 6b0c923a91f33f70ab7e00cb. Unknown playbook stops before any write 6b0c9251a101da58109cfe35. v53 without the retry
  lost a race (6b0c918391f33f70ab7dd5f2), which is why the retry is there.

## Standard flags

Change, SharePoint and analyse_document are standard assets on QA. Engineering cleared the flag with the existing
helpers (`6af873796201ab116dd82039`, now v11, for Change and SharePoint; `6afb30065d7fcf776683ccb1` for
analyse_document), saved, deployed, and set Change and SharePoint back to standard (read back true). The next config
sync may undo these versions unless its source environment gets the same change (F-2026-11-30-473840).

## Open, for a person

- A failed erase now stops the delete before the row, where the PM's rule says the delete goes ahead
  (F-2026-11-30-927783). `e_artifact_doc` grants only its creator: a lawyer deleting someone else's document is untested.
- Copies of documents deleted before v34 stay readable, for example `e_6b0a086af17dd038cc92ea78` (RQ-2477); erasing
  them is a one-off data delete (F-2026-11-30-861134).
- The 3 s wait in SharePoint open is a Thread.sleep (CHECK_87); a slower first open still makes a renamed copy
  (F-2026-11-30-142222).
- `OBJ_lb_contract.legal_document_id` has no index (CHECK_86).
- UAT (orbit) has none of these versions.

## QA test data left (deleting it needs a person's yes)

- legal_document: e_6b0c928f021af44f1ed48825, e_6b0c9460366d006fdb48c8ae, e_6b0c9460366d006fdb48c8af,
  e_6b0c951a021af44f1ed510fa, e_6b0c951a021af44f1ed510fb, e_6b0c951a021af44f1ed510fc
- legal_request: e_6b0c9490366d006fdb48d03d (RQ-T1142)
- OBJ_lb_contract TEST-LB1178-B and its clause TEST-LB1178-B-1; OBJ_lb_contract WORD-ee5ab41bfe4dbf49e3e53b24 and
  WORD-4d2e25d082c6c005b1f88b8b with 6 clause rows each
- legal_activity: e_6b0c92bf021af44f1ed4946a
- e_artifact_doc: e_6b0c9283366d006fdb489116, e_6b0c9449366d006fdb48c3eb, e_6b0c9453021af44f1ed4e6de,
  e_6b0c9516021af44f1ed5103e, e_6b0c9517021af44f1ed51081, e_6b0c9518366d006fdb48e144
- SharePoint: 3 test .docx in `Clavia/QA/RQ-T1142 LB-1142 test request (Claude, delete me)/`
- test copies, not deployed: automations 6b0c92ada101da58109da49e, 6b0c943991f33f70ab7e772f
