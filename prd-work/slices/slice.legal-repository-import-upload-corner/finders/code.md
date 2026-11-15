---
finder: code
slice: slice.legal-repository-import-upload-corner
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | Cancel pressed while a file's add-files is on its way | the call lands after Cancel and would leave files In process in a cancelled batch; Cancel stops later parts and waits for the call on its way before it calls cancel | fe:clavia/repository/RepositoryUploads.tsx "const batch = (await sending.current.get(key))" |
| code.2 | a retry pressed before the server holds its new line | the server's file still reads "not yet retried" for a moment; the row spins from the press until the server gives it a result, so a second press cannot happen | fe:data/repositoryImport.ts "if (f.result === 'retrying'" |
| code.3 | a file the uploader could not send has no server line | status counts only the files it holds; such a file joins N, the failed count and Could not be read, with no retry, so the card's numbers match the files chosen | fe:data/repositoryImport.ts "const lost = local.filter((l) => l.state === 'not-added' && !known.has(l.fileName))" |
| code.4 | Retry all's mode is not a stored input of the Import data source | the data source's template carries op, files, source, skipped and batch; mode is sent in the parameters, and whether it reaches the automation is for the backend to confirm | fe:data/callables.ts "export const LEGAL_REPOSITORY_IMPORT = {" |
| code.5 | UAT runs an older Import than QA | the local app calls UAT, whose status has no stepNo, canCancel or summary heading; the card falls back to step 1 and works out the summary from added and total, and the new ops can be proven on QA only | legal-repository-import.r.cancel-adds-nothing |
| code.6 | a reload while a batch runs loses the card | status needs the batch, which only the page held; after a reload the card does not show again until the next upload, and add-files is refused while that batch runs | legal-repository-import.r.the-card-shows-on-the-list-only |
