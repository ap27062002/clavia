---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 1
reviewer: decision-reviewer-fresh-2026-11-17-r1 (wrote no decision and no question of this slice)
judged: 88b11f4e3464478644c7ff2e90a16bdacb9081a573edbca6a7fd484378d2d4c3
---

# Decision review, round 1: slice.legal-repository-import-upload-progress

Round 1 of a fresh review: `blind_doors.py` had closed the third passed review into
`agreed/decisions-review.2026-11-17.3/` and written the one blind copy, so no file was renamed here.
Read for this round: the highest automation versions (Import `6af6f0e9f3a78544d06d173a_13`, Check
`6af6f0ea2b51f02afcc91098_14`, Delete `6af6f0ddf3a78544d06d13b3_11`, List `6af6f0d52b51f02afcc9084b_12`),
`app/src/clavia/repository/RepositoryUploads.tsx`, `UploadCornerCard.tsx`, `app/src/data/repositoryImport.ts`
(`finishedOf`), `cases.md`, `hard-parts.md`, the PM requests the outcomes list, and `pm:answers.md`.

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 2 |
| two-way doors re-tested | 1 |
| pre-mortems written | 4 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-17.the-upload-card-counts-from-its-latest-read | no, the count is worked out from each status read; nothing new is stored and no stored row changes shape | no, an uploader with an open card sees N follow the list at the next read; it is a display that a later pick can change back, and nobody's run, queue or saved state is changed | no, the pick erases nothing; the erase of the import is the delete's own rule, which this choice does not touch | no, nothing leaves the app; the card is on screen only | no, no price, plan or charge | no, a count of files, no name of who deleted and no document content; no law cited by the book applies to a count | no, who may delete or upload is unchanged; the card shows only the uploader's own batch |

Compared with the maker's door tests after: all 7 are `no` on both sides. No wrong-door.

## What was checked, per outcome

**dec.2026-11-17.the-upload-card-counts-from-its-latest-read** (two-way, silent).
- Code quotes all found in the highest versions: Import v13 "List lines = mineAll.findAll { str(it.batch) == want }" and "else their newest card not yet closed"; Check v14 "doc.batch = str(imp.batch); doc.waiting = true"; Delete v11 "at: now + (secs + 2) * 1000L"; `RepositoryUploads.tsx` "on open, and again after a reload" and the `retrying ?? 0` line.
- The erase does take the file out of N: Delete v11's plan sets `importDel` to the import found by `repositoryDocumentId`, and `n_idel` deletes it; for a Clavia document `n_igone` keeps the import but sets `state: gone` and unsets `batch` and `startedBy`, so it leaves the batch's lines too. Undo still works between the end of the Undo time and the erase (the undo branch checks only that the hold exists), which agrees with "Undo before the erase keeps it".
- A finished live card does not read again unless a retry is unanswered (`wantsStatus`), so "the next read" after the end is a reload or a retry, as proofs 1, 3 and 5 say.
- Silent claim: the three PM requests in `read` name a delete only for Cancel (request-2026-11-17 item 6, request-2026-11-15 line 30); `answers.md` has no row on an upload card's count. Silent holds.
- Lands: `changes: []` with `keeps_today`; the five proofs are in `prd/proofs.md` (proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file and four more). No new link use: the card reads the import lines that `legal-repository-document.delete~legal-repository-import.l.document` already cascades.
- Gap found: N reaching 0 (rv1.01).

**q.legal-repository-import-waiting-documents-at-release** (one-way, silent; not decided here).
- Quotes found: List v12 "if (isOn(d.waiting)) return true"; Import v13 "reveal: !again && waits ? b : 'none'"; Check v14 `n_bDocs` "Its batch's documents show together", `n_bImps` "Their imports: Added" and `n_impA` all run with `fallbackMode: CONTINUE`, as step 5 says.
- Silent claim: no PM file names a release or a waiting document. Holds.
- Option left out, judged not to matter: a code-only reveal (the new List ignores `waiting`) shows old documents at once with no stored change, but still needs the batch-end step to set their imports Added, so it is the first option with an earlier show. Not a finding.

**q.legal-repository-import-started-by-cleared-at-card-close** (one-way, privacy; not decided here).
- Quotes found: Import v13 `n_rtAck` "Retry all closed the old card: its added lines no longer name the person"; `n_ackU` "Who started its Added files is no longer kept" (card close) and `n_ack` (close deletes the Not added lines).
- Gaps found: rv1.02 (startedBy is also the "caller's own" check of Cancel, Retry, a file's retry and close) and rv1.03 (the "no time limit" words).

**q.legal-repository-import-cancel-takes-back-a-used-document** (one-way; not decided here).
- Reference quote opened: pm:request-2026-11-17-repository-upload-one-by-one.md "Cancel also removes the documents this upload had already added." (item 6). It says what step 3 says, and step 3 is right that it is silent on a share, a corrected field, history and Undo.
- Second quote opened: pm:answers.md "ask first, then the cancel voids" (row q.legal-request-signing-cancel-voids). It is about cancelling a request with live envelopes, used only as a likeness for the fourth option. Fair.
- Cancel's code read: `n_cnDoc` finds documents by `batch` only; `n_cnImp` finds lines by `batch` and `startedBy`; `n_cnPlan` takes `docIds` from the documents and `impIds` from the lines; `n_cnDelD` deletes documents directly, not through a person's Delete hold. Sharing sends nothing (share.md "no one is emailed when a document is shared with them"), so the `sends` test `no` holds.
- The startedBy dependency of `n_cnImp` is filed under rv1.02, the question whose options cause it.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-17.the-upload-card-counts-from-its-latest-read | part-way-missed | The rule says the deleted file "drops out of N at the next read", but not what the card does when every file of the batch is deleted and erased, so N reaches 0. The code then does two different things. After a reload, Import v13 picks the card from the batches still in `mineAll` ("else their newest card not yet closed"); a batch with no lines left is not there, so its card does not come back, and the uploader's newest earlier card not yet closed comes back in its place. A live card whose server total is 0 falls back to the number of files picked (`app/src/data/repositoryImport.ts` `finishedOf` "const total = (status?.total ?? 0) + lost.length" then "or n"; `UploadCornerCard.tsx` "cardTitle(b.status?.total" then "or b.n"), and the server answers `done` false for 0 lines (Import v13 "boolean done = n > 0 && !open"), so its words would come from the local count of files picked, not from the reads. Example: Priya uploads 1 signed file, it is added, Lena deletes it and the delete is erased, Priya reloads: her card is gone, and an older unclosed card may show instead. None of proofs 1 to 5 covers it. Step 9 must say what the card shows at N = 0 (it closes, or reads something), and step 10 needs a proof for it. | yes | open |
| rv1.02 | q.legal-repository-import-started-by-cleared-at-card-close | missing-option | The question treats startedBy only as how the card finds the uploader's files (step 8: "its purpose is finding the uploader's files for their card"; door test permissions: "no, the same person sees the same card"). In Import v13 startedBy is also the "caller's own" check of every op on a batch: Cancel's lines `n_cnImp` "The batch's files, the caller's own" (batch and startedBy), a retry's lines `n_rtImp` "The batch's lines, the caller's own" and `n_rtDrop` (startedBy and not-added), and the close `n_ack` / `n_ackU` (startedBy). So options 2, 3 and 4 each break something they do not name. (a) Clear on Added (options 3 and 4): an uploader who presses Cancel after 2 of 5 files were added gets the 2 documents deleted (`n_cnDoc` finds them by batch) but their 2 import lines kept (`n_cnImp` no longer finds them, `n_cnPlan` "impIds: imps.collect { it.id }"), so those lines point at deleted documents; the cancel question's step 4 names only the document's batch field (hp.cancel-finds-documents-by-batch), not this. (b) Clear at batch end (option 2): a file's own retry and the footer Retry after the end find no line of the caller's (`n_rtImp`), and close finds nothing to clear. Each option needs its replacement owner check written in it (for example, the batch's owner kept apart from each line), or the PM picks an option that cannot be built as written. The permissions door test should say that startedBy is the owner check. | yes | open |
| rv1.03 | q.legal-repository-import-started-by-cleared-at-card-close | unclear | The ask, the recommended option and step 8 say an unclosed card keeps the uploader's id "with no limit" / "no time limit". In Delete v11 a made delete deletes the document's import (`n_idel`), and the 7-year retention erase runs the same plan (`why == 'retention'`), so the id goes when the document goes, at the latest after 7 years. "Kept as long as the document, unless the card is closed" is the exact claim for the PM. Not blocking: the question stays one-way either way. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-17.the-upload-card-counts-from-its-latest-read failed. The likely reason: a Legal Admin deletes the only file of a person's upload, the person reloads, their card is gone and a week-old card comes back instead, and they file it as a bug. Guarded? No: rv1.01.
- It is 3 months later and q.legal-repository-import-waiting-documents-at-release failed. The likely reason: the PM picks the recommended option, and the build still drops Check v14's batch-end steps, so a batch running at release keeps its passed imports In process and its documents waiting for good. Guarded? Yes, as far as a question can: step 9 names this pre-mortem and step 10's proof fails if the batch-end steps are gone; S5 must turn it into a task.
- It is 3 months later and q.legal-repository-import-started-by-cleared-at-card-close failed. The likely reason: the PM picks "read by batch, clear on Added" for privacy, and Cancel then leaves import lines that point at deleted documents, and a retry after the end finds nothing. Guarded? No: rv1.02.
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely reason: under the recommended option, a Legal Admin corrects a counterparty on a document mid-batch, the uploader cancels, and the correction is gone with no trace and no history row (legal-repository-document.history.none). Guarded? Yes: the question names this exact case in step 9 and offers three options that keep the work; the PM decides.
