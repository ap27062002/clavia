---
slice: slice.legal-repository-import-add-from-device
kind: today-check
checker: today-checker-repo-upload
made_at: 2026-11-14T07:20:31Z
status: done
---

# Today check: upload signed files from the computer into the Repository

Sample from `check.py --sample`: t.02, t.05, t.06, t.11, t.12, t.15, t.16, t.17, t.19, t.21 (10 of 22 claims). Read at commit 20a47aad; the Import export on disk is only version 10 (6af6f0e9f3a78544d06d173a_10.json), the highest.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | RepositoryListScreen Head: ready = !!uploads?.ready, button disabled={!ready}, title "Upload is starting…" when REPOSITORY_IMPORT is bound else "Upload is not available yet."; with no binding the engine never mounts so ready stays false; also off while the uploader reports an error (ready = isReady && !error), still titled "starting…"; book screen row names no off state, as d.01 says |
| t.05 | yes | yes | yes | choose() calls splitAccepted (isAcceptedFile, /\.(pdf\|docx?)$/i); only take goes to send; no take -> toast(nothingToUpload) and no card; card foot draws skippedNote when b.skipped > 0; book r.only-single-pdf-doc-or-docx-files says only that the chooser offers no other type, as d.02 says |
| t.06 | yes | yes | yes | useUppy gets only referenceId, accessScope and allowedFileTypes; the SDK's useUppy checks maxNumberOfFiles/maxFileSize only when set, and Uppy's own restrictions default to null |
| t.11 | yes | yes | yes | card starts with local lines in state sending (lineMeta default "Sending"); toast(answer.message \|\| startMessage(sent.length)) runs only after await send(take) and await calls.addFiles; N is sent.length (the server's own message counts records made); book r.the-start-message says "When the files are chosen ... N being the number of files chosen", so agree no is right |
| t.12 | yes | yes | yes | startMessage(1) and cardTitle use files(n) with n === 1 -> "1 file"; the Import's own message has the same one-file words; card title counts take.length, the message counts files sent |
| t.15 | yes | yes | yes | send() awaits up.addFiles(picked) for the whole choice, then calls.addFiles once; nothing is sent to Import per file, so leaving mid-send imports none of the choice; book r.leaving-while-files-are-sent says "the files already sent go on through the checks", so agree no is right |
| t.16 | yes | yes | yes | failed Files (not success, no url, unpaired, or the whole addFiles throwing) become localLine not-added SEND_FAILED; only sent go to addFiles; summaryGroups puts local not-added lines in a group with retry:false, drawn once phase is done; book k.part-done says such a file "leaves no row", so not-in-book stands |
| t.17 | yes | yes | yes | on !answer.ok: toast.error(answer.error), patch phase done, hidden false, error: answer.error (drawn role=alert on the card), every sent file plus notSent as not-added SEND_FAILED; book k.part-done names no such line, as d.06 says |
| t.19 | yes | yes | yes | LegalOnly wraps the Repository routes in App.tsx and redirects non-Legal to /; Import v10 n_gate computes legal from legalAccess.legalRoleIds (or the fallback ids) against the caller's userRoles and n_gateQ stops with forbidden:true when deny is yes |
| t.21 | yes | yes | yes | Import v10 code: batch = str(p.batch) ?: UUID.randomUUID(); the app's add-files call sends no batch (send({op:'add-files', files, source})), so each call gets a new batch; startedBy is uid of that call |
