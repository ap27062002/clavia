# Rules in code: the upload progress card

| code | what it does | source |
|---|---|---|
| RepositoryUploads.tsx `UploadCard` | one card per batch with the bar, the six steps and a line per file; the result and summary only once every file is checked | legal-repository-import.r.progress-is-one-card-per-batch |
| repositoryImport.ts `STATUS_POLL_MS` | the card reads the batch's progress every 3 s while it is open | legal-repository-import.r.progress-is-one-card-per-batch |
| RepositoryUploads.tsx `poll` `readError` | a failed read stops nothing: the card shows why and reads again | legal-repository-import.r.progress-is-one-card-per-batch |
| RepositoryUploads.tsx `close` while sending or checking | Close hides the card, the imports go on, and the card comes back with the result | legal-repository-import.r.progress-is-one-card-per-batch |
| RepositoryUploads.tsx `close` once done | Close on a finished card drops the failed files, as Skip does | legal-repository-import.r.progress-is-one-card-per-batch |
| RepositoryUploads.tsx `Group` Retry only when `retry` | only the Could not be read group can be retried; Not signed by all parties never | legal-repository-import.retry.r.no-retry-for-a-file-not-signed |
| RepositoryUploads.tsx `retry` closes the card for good | the first press closes the card; a second press cannot happen | legal-repository-import.retry.r.a-second-press-starts-nothing |
| RepositoryUploads.tsx Retry all when `retryAll` | Retry all shows whenever a file can still be retried, and closes the card | legal-repository-import.retry.r.retry-all |
| repositoryImport.ts `retryMessage` | one message reports how the retried files did | legal-repository-import.retry.r.the-message-after-a-retry |
| RepositoryUploads.tsx focus back to Upload | focus goes back to the list once Close, Skip or Retry closes the card | legal-repository-import.retry.r.focus-after-a-retry |
