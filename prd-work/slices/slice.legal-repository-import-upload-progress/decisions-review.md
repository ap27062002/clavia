---
slice: slice.legal-repository-import-upload-progress
kind: decision-review
round: 2
reviewer: decision-reviewer round 2 (fresh agent; wrote no decision and no question of this slice)
judged: 9ab7e59e01293cc5ca8108043e743bfb2346b64287061bf3a6e4af2034ae6d5a
---

# Decision review, round 2: slice.legal-repository-import-upload-progress

Round 2, the last round. Round 1's file was renamed to `decisions-review-round-1.md`; `agreed/` is untouched.
The 7 door tests below were written from the two blind copies in `blind-doors/` before either decision page was opened.
Read for this round: the highest automation versions (Import `6af6f0e9f3a78544d06d173a_13`, Check
`6af6f0ea2b51f02afcc91098_14`, Delete `6af6f0ddf3a78544d06d13b3_11`, List `6af6f0d52b51f02afcc9084b_12`),
`app/src/clavia/repository/RepositoryUploads.tsx`, `UploadCornerCard.tsx`, `app/src/data/repositoryImport.ts`,
`questions.md`, the PM requests the outcomes list, `request-2026-11-14-repository-hitansh-answers.md` and
`request-2026-11-12-repository.md` (grepped for missed pages), `pm:answers.md`, and the proof rows in `prd/proofs.md`.

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 3 |
| two-way doors re-tested | 2 |
| pre-mortems written | 5 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-17.the-upload-card-counts-from-its-latest-read | no, changes is empty and the count is worked out from each status read; nothing is saved in a new shape | no, an uploader with a card open sees what today's code shows them (N from each read); the pick changes nothing for anyone already inside a batch | no, the pick erases nothing; the delete that erases the import is the delete's own rule (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file), not this pick | no, a count on a card; no email, SMS, webhook or write to another system | no, no money | no, a count of files with no personal data; who deleted is not shown | no, nobody gains or loses a right; who may delete is unchanged |
| dec.2026-11-17.a-deleted-batch-file-is-reachable-today | no, changes is empty; it fixes the words of another decision only | no, nothing changes for anyone in a batch | no, erases nothing | no, sends nothing | no, no money | no, no personal data | no, no right or role changes |

Compared with the maker's door tests after: all 7 are `no` on both sides, for both decisions. No wrong-door.

## What was checked, per outcome

**dec.2026-11-17.the-upload-card-counts-from-its-latest-read** (two-way, silent).
- Every code quote found again in the highest versions: Import v13 "List lines = mineAll.findAll { str(it.batch) == want }", "else their newest card not yet closed", "boolean done = n > 0 && !open"; Check v14 "doc.batch = str(imp.batch); doc.waiting = true", "Its batch's documents show together"; Delete v11 "importDel: (!clavia && imp.id) ? imp.id : 'none',", "at: now + (secs + 2) * 1000L"; `RepositoryUploads.tsx` "on open, and again after a reload" (line 297) and the `wantsStatus` line (line 80); `repositoryImport.ts` "const total = (status?.total ?? 0) + lost.length || n" (line 515); `UploadCornerCard.tsx` "cardTitle(b.status?.total || b.n" (line 54).
- The N = 0 claim of step 9 is right: with no batch asked, Import v13 groups `mineAll` by batch and picks a running batch, else the newest; a batch whose lines were all erased (or, for Clavia, set `gone` with `batch` unset by `n_igone`) is not in `mineAll`, so its card is skipped and an older unclosed card, if any, is picked.
- The part-way claim of step 9 is right: Delete v11 runs `n_idel` (the import) before `n_ddel` (the document), so a delete that stops after the import leaves the file out of N while its document comes back (pm:answers.md "the document comes back on the list").
- The server's result words: `'All ' + files(n) + ' added'` and `added + ' of ' + files(n) + ' added · ' + failedN + ' failed'`, so proof 3's "4 of 5 files added · 1 failed", then "All 4 files added" after the erase and the retry, follow.
- Silent claim: the three PM requests in `read` name a delete only for Cancel (request-2026-11-17 line 34); `request-2026-11-14-repository-hitansh-answers.md` and `request-2026-11-12-repository.md` name deletes of a request's signed copy and a document's own Delete, never an upload card's count. Silent holds.
- Lands: `changes: []` with `keeps_today`; proofs 1 to 6 are rows 238 to 243 of `prd/proofs.md`, proof 6 as proof.repository-upload-card-every-file-deleted-shows-no-card.

**dec.2026-11-17.a-deleted-batch-file-is-reachable-today** (two-way, silent).
- Quotes found: Check v14 "Its batch's documents show together"; Delete v11 `importDel`. The finished live card does not read again (`wantsStatus` is false for a done card with no retry), so the reload in its proof is needed, and is right.
- Lands: `changes: []` with `keeps_today`; its proof is proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file, whose note names this decision.
- Its proof rests on the finished card coming back after a reload, like proofs 1, 2, 5 and 6 of the count decision; this page does not say so, its proof row does (rv2.01).

**q.legal-repository-import-waiting-documents-at-release** (one-way; not decided here). Quotes found again: List v12 "if (isOn(d.waiting)) return true" (2 places), Import v13 "reveal: !again && waits ? b : 'none'". Default `wait`. Nothing new.

**q.legal-repository-import-started-by-cleared-at-card-close** (one-way; not decided here). Re-read for rv1.02 and rv1.03. Page limits checked in Import v13: `n_ackU` and `n_rtAck` read 1000, `n_bimp`, `n_rtImp` and `n_cnImp` read 5000, `n_busy` 100, as step 4 says. Option 3's text has one claim that does not follow (rv2.02).

**q.legal-repository-import-cancel-takes-back-a-used-document** (one-way; not decided here). Reference quote opened again: pm:request-2026-11-17-repository-upload-one-by-one.md "Cancel also removes the documents this upload had already added." (line 34); pm:answers.md "ask first, then the cancel voids" (row q.legal-request-signing-cancel-voids, a request's cancel, used only as a likeness). `request-2026-11-14-repository-hitansh-answers.md` line 108 (a device document's viewers: "the person who uploaded it, Legal Admin, and whoever they share it with") agrees with the people step 6 names. Default `wait`. Nothing new.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-17.the-upload-card-counts-from-its-latest-read | part-way-missed | Round 1: N reaching 0 had no rule and no proof. Re-checked: step 4 and step 9 now say what the code does (after a reload the card is skipped because Import v13 picks only batches still in `mineAll`, and "boolean done = n > 0 && !open"; a live card falls back to the number of files chosen, `repositoryImport.ts` line 515, `finishedOf`, total "or n"), and proof 6 is in the book as proof.repository-upload-card-every-file-deleted-shows-no-card, which fails on a "0 files" or "0 of 0" card. | yes | fixed |
| rv1.02 | q.legal-repository-import-started-by-cleared-at-card-close | missing-option | Round 1: the options did not say startedBy is the owner check of every card action. Re-checked: the ask names the status read, a file's own retry, Cancel, Close, the footer's Retry and the one-upload gate; options 2 and 3 name "a new stored mark of a closed card and an owner check that is not startedBy", option 4 names "every card action loses its owner check"; the permissions door test is now `yes` ("options 2 and 3 replace the owner check on every card action"). | yes | fixed |
| rv1.03 | q.legal-repository-import-started-by-cleared-at-card-close | unclear | Round 1: "no time limit" was not exact. Re-checked: the recommended option now says "the id stays on the batch's imports for as long as the documents are kept unless the card is closed", and step 4 names the person's delete (Delete v11) and the 7-year erase. | no | fixed |
| rv2.01 | dec.2026-11-17.a-deleted-batch-file-is-reachable-today | unclear | Its proof ("Priya reloads the page / Then Priya's card reads All 4 files added") needs the finished card to come back after a reload, which the book contradicts and which is open as q.legal-repository-import-where-a-not-added-line-is-held (prd/part-6-vault/legal-repository-import/00-about.md). The count decision's step 4 and step 10 say this; this page's section 4 and 10 do not. Its proof row (proof.repository-upload-card-a-delete-after-the-end-then-a-reload-drops-the-file) does say it, so a tester is warned. Also, the half of proof 6 "if Priya had an older unclosed card, that card shows instead" is in no proof row: row 243's Given makes sure she has none. That half follows the general reload rule, the same open question, not a pick of this slice. Not blocking. | no | open |
| rv2.02 | q.legal-repository-import-started-by-cleared-at-card-close | unclear | Option 3 says it "needs the same new closed-card mark and owner check, and Cancel's lines would point at documents it already deleted". The second half holds only if Cancel keeps finding lines by startedBy (Import v13 `n_cnImp` "The batch's files, the caller's own"); with the new owner check option 3 already needs, Cancel could find its lines by batch and delete them with the documents. As written, the option reads worse than it must be, next to the recommended one. The PM should read it as "Cancel must also change its line lookup, or its lines point at deleted documents". Not blocking: the question stays one-way and open either way. | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-17.the-upload-card-counts-from-its-latest-read failed. The likely reason: the PM answers q.legal-repository-import-where-a-not-added-line-is-held the book's way (a finished card does not come back after a reload), and proofs 1, 2, 5 and 6 then fail or pass for the wrong reason. Guarded? Yes: step 10 and every one of those proof rows names that question and says the rows change if it is answered that way.
- It is 3 months later and dec.2026-11-17.a-deleted-batch-file-is-reachable-today failed. The likely reason: the same reload question is answered the book's way, and its one proof no longer runs. Guarded? Partly: its proof row says so, its page does not (rv2.01, not blocking).
- It is 3 months later and q.legal-repository-import-waiting-documents-at-release failed. The likely reason: the build drops Check v14's batch-end steps, and a batch running at release keeps its documents waiting for good. Guarded? Yes, as far as a question can: step 9 names it, step 10 fails if the steps are gone, and step 5 notes the stall branch and the CONTINUE steps are no full backstop.
- It is 3 months later and q.legal-repository-import-started-by-cleared-at-card-close failed. The likely reason: a privacy review finds uploaders' ids on imports months old from cards never closed, or on the lines past 1000 that Close did not clear. Guarded? Yes: step 4, step 8 (GDPR Art. 5(1)(e)) and step 9 name both, and the PM decides.
- It is 3 months later and q.legal-repository-import-cancel-takes-back-a-used-document failed. The likely reason: under the recommended option a Legal Admin's correction or share on a document mid-batch is lost with no trace when the uploader cancels. Guarded? Yes: step 6 names the three people part way and step 9 this exact pre-mortem; three options keep the work; the PM decides.
