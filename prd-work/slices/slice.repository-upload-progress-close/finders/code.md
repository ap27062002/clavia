---
finder: code
slice: slice.repository-upload-progress-close
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | a card closed while checked whose files were all added never comes back (d.01): the batch is let go silently, so the result and "Upload finished. Documents are ready in the repository." never show for it | the book brings the card back with its result whatever the outcome; the only place the ready line shows is the card | fe:clavia/repository/RepositoryUploads.tsx "if (at.hidden && !failedAny) {" · fe:data/repositoryImport.ts "export const READY_LINE = 'Upload finished." |
| code.2 | Close reads the batch's phase at the click: a Close meant to hide, landing just after the 3 s status read turned the batch done, runs the drop instead, sends ack and loses the failed files and their Retry | the status read and the click are not held together; the hide and the drop are one handler chosen by phase | fe:clavia/repository/RepositoryUploads.tsx "else if (b.phase === 'done') finish(key, b.batch)" · fe:clavia/repository/RepositoryUploads.tsx "patch(key, (x) => ({ ...x, status: answer, phase: 'done', hidden: false }))" |
| code.3 | after five failed status reads the card is marked done with the error while its files are still checked; Close then drops it and sends ack, which deletes only the not-added rows so far, and every file that fails later is shown to no one and never acked | the card's phase says done when the server's batch is not; Close on that card behaves as on a finished batch | fe:clavia/repository/RepositoryUploads.tsx "const STATUS_FAILS_ALLOWED = 5" · fe:clavia/repository/RepositoryUploads.tsx "phase: 'done', hidden: false, error: answer.error" |
| code.4 | not-added rows (file name, reason, uploader) stay on the server until Close, Skip or Retry sends ack, which is sent and forgotten; a failed ack, a reload or a closed tab leaves them until the 6-hourly timer drops lines older than a day | the book keeps nothing of a file not added, so Close is now the step that erases personal data on the server, and it can silently not happen | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "The card was closed: its not-added lines go" · fe:clavia/repository/RepositoryUploads.tsx "if (batch) void calls.ack(batch)" · be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json "a not-added line nobody read for a day" |
| code.5 | the batches are kept around the Shell's pages but the cards are drawn only on the Repository list, so a closed card that comes back with failures shows only when the person returns to the Repository (d.03) | a person who closes the card and goes to Intake while the checks run sees nothing when the batch ends | fe:clavia/repository/RepositoryListScreen.tsx "{uploads && <UploadCards api={uploads}" |
