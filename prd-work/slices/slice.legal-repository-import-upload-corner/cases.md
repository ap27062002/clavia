---
id: cases.legal-repository-import-upload-corner
kind: cases
slice: slice.legal-repository-import-upload-corner
change: chg.2026-11-15.legal-repository-import-upload-corner-ui
status: draft
---

# Cases: slice.legal-repository-import-upload-corner

## 1. What changes
target text kept; the code must follow it (request: Atlas LB-864 asks 4, 5 and 6)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-import.add-from-device | legal-repository-import | create | chg names legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | yes |
| legal-repository-import.check | legal-repository-import | domain | chg names legal-repository-import.check.r.the-six-steps-in-order | yes |
| legal-repository-import.retry | legal-repository-import | domain | chg names legal-repository-import.retry.r.one-file-in-the-window | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | the UI starts and reads the import; who started it is set by Import's add-files and retry on the server, and this slice changes no backend entity | none | two-way | fe:data/repositoryImport.ts "retry: (batch, files, all) =>" |
| legal-repository-import.check~legal-repository-import.l.document | ripple | legal-repository-import.l.document | keep | keep | the UI starts and reads the import; who started it is set by Import's add-files and retry on the server, and this slice changes no backend entity | none | two-way | fe:data/repositoryImport.ts "retry: (batch, files, all) =>" |
| legal-repository-import.retry~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | the UI starts and reads the import; who started it is set by Import's add-files and retry on the server, and this slice changes no backend entity | none | two-way | fe:data/repositoryImport.ts "retry: (batch, files, all) =>" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-import.add-from-device~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | an upload writes no history row; the UI adds none and stores nothing of a file but in the page's memory until its card closes | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "const kept = useRef(new Map<string, Map<string, File[]>>())" |
| legal-repository-import.check~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | an upload writes no history row; the UI adds none and stores nothing of a file but in the page's memory until its card closes | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "const kept = useRef(new Map<string, Map<string, File[]>>())" |
| legal-repository-import.retry~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | an upload writes no history row; the UI adds none and stores nothing of a file but in the page's memory until its card closes | none | two-way | fe:clavia/repository/RepositoryUploads.tsx "const kept = useRef(new Map<string, Map<string, File[]>>())" |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no questions yet.
