# Rules in code: upload from the computer

| code | what it does | source |
|---|---|---|
| app/src/data/repositoryImport.ts `ACCEPTED`, `splitAccepted`; RepositoryListScreen.tsx file input `accept` | only PDF, DOC and DOCX are sent; other files are skipped and counted | legal-repository-import.r.only-single-pdf-doc-or-docx-files |
| RepositoryListScreen.tsx file input `multiple`, no size or count check | any number of files of any size | legal-repository-import.r.no-limit-on-files-or-size |
| repositoryImport.ts `startMessage` | the start message counts the accepted files chosen, singular for one | legal-repository-import.add-from-device.r.the-start-message |
| repositoryImport.ts `SEND_PART`, `sendInParts` | files are sent in parts of 3 and each part is imported as soon as it arrives, so files already sent go on if the person leaves | legal-repository-import.add-from-device.r.leaving-while-files-are-sent |
| RepositoryUploads.tsx `beforeunload` while bytes are sending | the browser warns before leaving while files are still sent | legal-repository-import.add-from-device.r.leaving-while-files-are-sent |
| RepositoryUploads.tsx `choose` | a second upload while one runs is its own card and batch | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs |
| RepositoryUploads.tsx `send` `removeFile`, `freshCopies` | each sent file is let go by the uploader, and a retried file is a fresh copy, so the uploader sends it again | legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start |
