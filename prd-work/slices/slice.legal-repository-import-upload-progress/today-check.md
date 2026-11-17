---
slice: slice.legal-repository-import-upload-progress
kind: today-check
checker: lb906-today-checker
made_at: 2026-11-17T14:10:00Z
status: done
---

# Today check: the upload's card, Upload details and list, as the 16 Nov board has them

Sample from `check.py --sample`: round 1 t.04, t.05, t.07, t.13, t.14 (5 of 14 claims); round 2 t.04, t.05, t.07, t.14 (4 of 14; t.13 left the sample after the reader's fix and is re-opened anyway); round 3 t.04, t.05, t.07, t.13 (4 of 14), plus t.09 and t.14 re-opened after the reader's round 2 fixes. Round 3 reads the highest versions on disk: Import 6af6f0e9f3a78544d06d173a_13, Check 6af6f0ea2b51f02afcc91098_14, List 6af6f0d52b51f02afcc9084b_12.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.04 | yes | yes | yes | re-check round 3: data/repositoryImport.ts l.90 SECONDS_PER_FILE = 15; timeLeft (l.95-98) multiplies the files left by it; UploadCornerCard l.58 takes left from filesInProcess, falling back to total minus added minus not-added; unchanged since round 2 |
| t.05 | yes | yes | yes | re-check round 3: UploadCornerCard.tsx l.73 is the quote; l.73-85 draw the eta, the bar, step.label with a spinner and Show progress; "of 6" is only in the l.5 comment, stepNo (l.17) only picks the label and is never shown |
| t.07 | yes | yes | yes | re-check round 3: data/repositoryImport.ts l.101 inProcessSubtitle; UploadDetailsDialog.tsx l.54 shows it while running (isProcessing, l.42), else fin.subtitle |
| t.09 | yes | yes | yes | re-check round 3 (reason rewritten by the reader): UploadDetailsDialog.tsx l.45 is the quote; sectionsSoFar (data/repositoryImport.ts l.544) groups the merged status and local lines that are not-added and not retried, one section per reason label, no Retry. Import v13 status code (n_st, l.4229) `List failedFiles = done ? lines.findAll { ... } : []` and `boolean done = n > 0 && !open`, so summary stays empty while a file is in process, while its lines still carry state and reasonLabel; finishedOf then has no sections, so the dialog takes sectionsSoFar |
| t.13 | yes | yes | yes | re-check round 3, claim now agree no: Check v14 (highest; _11 and _14 on disk) node n_add code l.4092 `boolean waits = !clavia && str(imp.batch); if (waits) { doc.batch = str(imp.batch); doc.waiting = true }`, then n_docC writes it; n_impA leaves the import In process for an upload's file. heldFor (`if (isOn(d.waiting)) return true`) in List v12 and every other automation hides it from every list. Only n_bDocs ("Its batch's documents show together", after n_bEnd "The batch's last file?") and Import v13's stall n_slRvD UNSET properties.waiting, both filtered by batch and waiting == true, limit 1000 per update. A Clavia document (no upload batch) does not wait; the claim is about uploads, so it holds. d.01 stands |
| t.14 | yes | yes | yes | re-check round 3, claim now agree yes: Import v13 (highest; _10 and _13 on disk) has n_cnQ op == cancel; n_cnImp reads the caller's own lines of the batch (startedBy = caller, limit 5000), n_cnDoc the batch's documents; n_cnPlan returns go: no with "This upload has already finished." when no line is In process and not quiet (n_cnNo, ok false), else files, docIds, impIds; n_cnFile deletes each file (stepError CONTINUE), n_cnDelD deletes docIds (the quote, l.3987), n_cnDelI the lines, n_cnStop answers ok true with "Upload cancelled. Nothing was added.". A check already running when Cancel lands finds its line gone: n_wOkQ ("The import was marked Added?") falls to n_undo, the document is taken back. The second sentence holds: a document shows only via n_bDocs or the stall, both once nothing of the batch is left to check, and then Cancel answers already finished. The round 2 note on sendInParts no longer matters: the server now stops too |

## Reader's fixes, round 1 (lb906-line-fork, 2026-11-17)
For the checker to re-open (check-today Step 3: the reader fixes today.md, the checker re-checks those rows):
- t.13: rewritten. It now says each file is added as it passes, quoting the one-file check's document write (6af6f0ea2b51f02afcc91098_11.json "\"rawPayload\": \"{{ n_add.outputs.result.doc }}\","), agree yes. d.01 removed. The stale comment is hard part hp.stale-comment-on-when-files-are-added.
- t.14: rewritten. It now says the Import automation has no cancel op, the browser reads the status answer as a done Cancel and shows "Upload cancelled. Nothing was added." while files go on being added, quoting fe:data/repositoryImport.ts "str(out.message) \|\| CANCELLED", agree no. d.02 rewritten to name the missing backend op and the false message, read from the repo export (Import v10), not the live tenant.
- Section 7 rewritten: part (t.01 to t.13 hold; t.14 does not).

## Re-check, round 2 (lb906-today-checker, 2026-11-17)
- t.13: holds. The rewritten claim matches the code in Check v11 and Import v10.
- t.14: holds. Import v10 has no cancel op, the status answer is read as a done Cancel and "Upload cancelled. Nothing was added." is shown while files go on being added. Note for the reader: the browser does stop sending parts not yet sent (sendInParts), worth naming in t.14 or d.02 so "stops nothing" is read as the server side.

## Reader's fixes, round 2 (lb906-line-fork, 2026-11-17, after the size check's send-back)
Re-read at the highest versions on disk (Import v13, Check v14, List v12, Delete v11, synced 13:39). For the checker to re-open:
- t.13: now agree no. A passed file's document waits, on no list, until its batch ends: be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true". d.01 is back.
- t.14: now agree yes. Import v13's cancel deletes the batch's files, documents and lines and answers "Upload cancelled. Nothing was added.": 6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}". d.02 removed.
- t.01: now cites List v12. t.09: its reason now says the status sends failed files only once the batch is done (Import v13 "List failedFiles = done ?").
- Sections 2, 3 and 7 rebuilt from the new touched.json; the code table marks older versions skipped.

## Re-check, round 3 (lb906-today-checker, 2026-11-17)
Read at the highest versions on disk: Import v13, Check v14, List v12; app/src on fix/lb-906-upload-flow.
- t.04, t.05, t.07: hold, the browser code is as in round 2.
- t.09: holds. The status call's summary is empty until no file is in process (Import v13 n_st), and the browser builds the sections so far from the not-added lines.
- t.13: holds as now written (agree no). Check v14 writes an upload's passed document with waiting = true; every list hides it; n_bDocs shows the batch's documents together once its last file is checked (or the stall does). d.01 stands.
- t.14: holds as now written (agree yes). Import v13's cancel deletes the batch's files, documents and lines and answers "Upload cancelled. Nothing was added."; a check still running when Cancel lands takes its document back (n_wOkQ to n_undo). One limit for the reader, not a fail: each cancel read is capped at 5000 rows and each reveal update at 1000.

