# Rules in code: slice.legal-repository-import-upload-card-hides-and-notifies

Written by the fresh reviewer of commit 0cc4f099 (frontend only, `app/`). One row per rule the diff
makes the app follow. Look values from the PM's LB-906 design comment (248px, 11.5px, colours) are
look, not rules, and are left out; they are a book gap for write-prd (findings part-6-vault).

| code | what it does | source |
|---|---|---|
| app/src/clavia/repository/RepositoryUploads.tsx:419 | the running card's × hides it until the batch ends and sends no call; a finished card cannot be hidden | legal-repository-import.r.hiding-the-card |
| app/src/clavia/repository/UploadCornerCard.tsx:29 | a hidden card draws nothing on the list, running or finished, until the hide is cleared | legal-repository-import.r.hiding-the-card |
| app/src/clavia/repository/UploadCornerCard.tsx:80 | the × is off while a Cancel is on its way (the batch is no longer processing) | legal-repository-import.r.hiding-the-card |
| app/src/clavia/repository/uploadsContext.ts:126 | keeps the running batch's id and a yes/no hide flag, no file name, in this tab's session storage under lb.repository-upload.watch, so a reload keeps a hidden card hidden | legal-repository-import.r.hiding-the-card; dec.2026-11-18.upload-card-hides-and-notifies |
| app/src/clavia/repository/RepositoryUploads.tsx:382 | a card rebuilt after a reload starts hidden only when the batch has not ended and this tab held the same batch hidden | legal-repository-import.r.hiding-the-card |
| app/src/clavia/repository/RepositoryUploads.tsx:146 | Cancel, Close and a new upload over a finished card take the kept batch away | legal-repository-import.r.hiding-the-card; legal-repository-import.r.cancel-adds-nothing |
| app/src/clavia/repository/RepositoryUploads.tsx:75 | a tab that keeps a batch it watches boots the uploader on any Shell page, so the end is seen there | legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/RepositoryUploads.tsx:326 | raises the notice only when this page watched the batch end after its last part was sent and the card was hidden or the list was not on screen; once per server batch | legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/RepositoryUploads.tsx:386 | a batch already ended when the page opens is rebuilt as the finished card with no notice | legal-repository-import.r.the-upload-notice; legal-repository-import.r.the-finished-card |
| app/src/clavia/repository/uploadsContext.ts:108 | the card counts as in sight only while the Repository list's own route is mounted, also under Upload details; a document page is not the list | legal-repository-import.r.the-card-shows-on-the-list-only; legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/RepositoryUploads.tsx:334 | a card hidden when its notice is raised stays hidden until the notice closes; with no notice it shows | legal-repository-import.r.hiding-the-card; legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/RepositoryUploads.tsx:430 | the notice's × or status clears the hide, so the finished card shows on the list | legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/UploadNotice.tsx:35 | status on the Repository list does not navigate again (filters stay), it only closes the notice and shows the card | legal-repository-import.r.the-upload-notice |
| app/src/clavia/repository/RepositoryUploads.tsx:198 | a new upload over a waiting finished card closes that card and its notice | legal-repository-import.r.the-upload-notice; legal-repository-import.add-from-device.r.a-second-upload-while-one-runs |
| app/src/clavia/repository/RepositoryUploads.tsx:524 | a Retry all run starts shown, as a new batch with its own × and notice | legal-repository-import.retry.r.retry-all; legal-repository-import.r.hiding-the-card |
| app/src/clavia/repository/RepositoryUploads.tsx:253 | a refused part, first or later, clears the hide and shows that answer's words; a busyBatch refusal switches the card, shown | dec.2026-11-19.an-error-while-the-card-is-hidden |
| app/src/clavia/repository/RepositoryUploads.tsx:307 | a hidden card comes back with the read error once status reads have failed for 60 s in a row, timed from the first failed read; a read that works resets it (HIDDEN_READ_FAILS_MS) | dec.2026-11-19.an-error-while-the-card-is-hidden |
| app/src/data/repositoryImport.ts:728 | a status read that has not answered within 10 s (STATUS_READ_LIMIT_MS) counts as a failed read with 'The upload could not be read.'; it applies to the open read as well as the poll | dec.2026-11-19.an-error-while-the-card-is-hidden |
| app/src/clavia/repository/RepositoryListScreen.tsx:265 | while the card is hidden and the batch runs, Upload is aria-disabled with the tooltip that a notice will say when it ends, and a press opens no menu | dec.2026-11-19.upload-off-while-the-card-is-hidden; legal-repository-import.add-from-device.r.a-second-upload-while-one-runs |
| app/src/clavia/repository/RepositoryListScreen.tsx:902 | after the × focus goes to the list's page heading | dec.2026-11-19.focus-after-the-card-hides |
| app/src/data/repositoryImport.ts:112 | the running card's line holds only the time left; the notify words move to the ×'s tooltip | legal-repository-import.r.progress-is-one-card-per-batch; legal-repository-import.r.hiding-the-card |
| app/src/data/repositoryImport.ts:388 | a status answer's source is kept only when it is device-upload, sharepoint or google-drive; a rebuilt card defaults to device-upload | legal-repository-import.r.progress-is-one-card-per-batch |
| app/src/data/repositoryImport.ts:128 | Upload details' running subtitle adds ' · M failed' only once M > 0 | legal-repository-import.r.the-failed-files-summary-words |
| app/src/clavia/repository/UploadDetailsDialog.tsx:75 | shows the first 5 files still being checked (IN_PROCESS_SHOWN), then View all N files; at 5 or fewer the link goes | legal-repository-import.r.the-failed-files-summary-words |
| app/src/clavia/repository/UploadDetailsDialog.tsx:105 | the 'Uploading · N files' label shows only when a reason sits above it | legal-repository-import.r.the-failed-files-summary-words |
| app/src/clavia/repository/UploadDetailsDialog.tsx:72 | only the reason heading first when the dialog opened takes focus; one that first shows during the run takes none | legal-repository-import.r.the-failed-files-summary-words |
| app/src/data/repositoryImport.ts:533 | a server line covers one local line of the same name, one for one, so two files with one name count as two | legal-repository-import.r.the-failed-files-summary-words |
| app/src/data/repositoryImport.ts:504 | within one batch the card's bar never shrinks and its step never goes back: a read reporting less keeps the last read's progress and step (commit 20a907fc) | legal-repository-import.r.progress-is-one-card-per-batch; legal-repository-import.check.r.the-six-steps-in-order |
| app/src/clavia/repository/RepositoryUploads.tsx:278 | a busyBatch refusal ends the choice: no later part is sent or added, late onSent/onAdded are ignored, and the card switches to the other upload with no local lines | dec.2026-11-19.an-error-while-the-card-is-hidden |
| app/src/clavia/repository/RepositoryUploads.tsx:264 | the leave warning ends when the last part has answered, not when the batch's checks end | legal-repository-import.add-from-device.r.leaving-while-files-are-sent |
| app/src/clavia/repository/RepositoryUploads.tsx:411 | a finished batch this tab closed (lb.repository-upload.closed in session storage) is not rebuilt after a reload that beats the ack | legal-repository-import.r.the-finished-card |
| `app/src/clavia/repository/RepositoryUploads.tsx:348` | ends a card in phase checking that had counted files when a read answers total 0, nothing in process, not done: Cancel's message, no notice, no ack | legal-repository-import.r.cancel-adds-nothing |
