---
finder: code
slice: slice.legal-repository-import-upload-progress
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The status call sends no failed files while the batch runs | Upload details must move each failed file under its reason as it fails, so the browser builds the sections from the not-added lines and swaps to the server summary at the end; both must agree | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "List failedFiles = done ?" |
| code.2 | Cancel works on the server today | Import v13's cancel deletes the batch's files, documents and lines; once files are added one by one it will delete documents people may already see | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}" |
| code.3 | The list read still returns in-process rows that nothing draws | the backend reads and sends them on every list call though no screen shows them | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_12.json "List inproc = off > 0 ? []" |
| code.4 | The time left counts 15 seconds a file | in the LB-906 browser test one file took over 2 minutes while the card said Less than a minute left | fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15" |
| code.5 | The upload code's comment says the files are added together when the batch ends | it is right for today's backend (Check v14 holds documents as waiting); it must change when each file is added as it passes | fe:clavia/repository/RepositoryUploads.tsx "The files are added together when the batch ends" |
| code.6 | Batches running at release hold waiting documents | once each file is added as it passes, the documents the old check wrote as waiting must still show; nothing says how | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" |
| code.7 | Cancel finds a batch's documents by their batch field | Check v14 sets batch only on a waiting document; a build that stops writing waiting by dropping that branch also stops writing batch, and Cancel then finds nothing to take back | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" |
| code.8 | The code clears startedBy only when the card closes | the card reads a person's lines by startedBy; the book clears it on Added, so a build following the book takes passed files off the card mid-batch | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person" |
