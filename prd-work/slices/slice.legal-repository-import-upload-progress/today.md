---
slice: slice.legal-repository-import-upload-progress
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb906-line-fork
made_at: 2026-11-17T09:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-17.repository-upload-one-by-one
skill_version: git:746d10f0 files:882d9a07
---

# Today: the upload's card, Upload details and list, as the 16 Nov board has them

The code was read on the PR branch fix/lb-906-upload-flow (PR #749, 4d0e15d8: origin/main 4a43217f with #754, plus the app change). origin/main itself still draws In process rows and "Step n of 6".

## 1. The ask
> In the attached video, we see the current live behaviour. A few changes are proposed as follows: 1.

(Atlas LB-906, Hitansh Chandra, with a screen recording and a link to the 16 Nov design. The book took the design through #754: pm:request-2026-11-17-repository-upload-one-by-one.md "Okay understood, let it be 1 by 1 and write to PRD".)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.retry.r.retry-all, legal-repository-import.r.each-file-is-added-as-it-passes, legal-repository-import.r.cancel-adds-nothing.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-17.upload-adds-files-one-by-one | decisions/dec.2026-11-17.upload-adds-files-one-by-one.md | reads | named by legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | thing of legal-repository-import.r.a-file-in-process-shows-in-no-row; thing of legal-repository-import.r.progress-is-one | n/a: read only, this slice leaves it as it is |
| legal-repository-import.f.batch | part-6-vault/legal-repository-import/00-about.md | reads | named by legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |
| legal-repository-import.f.state | part-6-vault/legal-repository-import/00-about.md | reads | named by legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |
| legal-repository-import.r.a-file-in-process-shows-in-no-row | part-6-vault/legal-repository-import/00-about.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.01, t.02 |
| legal-repository-import.r.cancel-adds-nothing | part-6-vault/legal-repository-import/00-about.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.14 |
| legal-repository-import.r.each-file-is-added-as-it-passes | part-6-vault/legal-repository-import/00-about.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.13 |
| legal-repository-import.r.progress-is-one-card-per-batch | part-6-vault/legal-repository-import/00-about.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.03, t.04, t.05 |
| legal-repository-import.r.the-failed-files-summary-words | part-6-vault/legal-repository-import/00-about.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.06, t.07, t.08, t.09, t.10 |
| legal-repository-import.retry | part-6-vault/legal-repository-import/retry.md | reads | action of legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |
| legal-repository-import.retry.k.empty-input | part-6-vault/legal-repository-import/retry.md | reads | names legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |
| legal-repository-import.retry.r.retry-all | part-6-vault/legal-repository-import/retry.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.11, t.12 |
| legal-repository-import.retry.t.retry-all | part-6-vault/legal-repository-import/retry.md | changes | seed; chg.2026-11-17.repository-upload-one-by-one changes it | t.11, t.12 |
| legal-repository-import.retry.x.two-scans-retried-together | part-6-vault/legal-repository-import/retry.md | reads | named by legal-repository-import.retry.r.retry-all | n/a: read only, this slice leaves it as it is |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_4.json | 4 | 4 | yes | the document object |
| be:entities/ENTITY_TYPE/legal_repository_import_4.json | 4 | 4 | yes | the import object |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 9 | no | skipped: an older version; version 9 is read |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_9.json | 9 | 9 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 22 | no | skipped: an older version; version 22 is read |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_22.json | 22 | 22 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 32 | no | skipped: an older version; version 32 is read |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 9 | no | skipped: an older version; version 9 is read |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 9 | no | skipped: an older version; version 9 is read |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 38 | no | skipped: an older version; version 38 is read |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 16 | no | skipped: an older version; version 16 is read |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 7 | no | skipped: an older version; version 7 is read |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 23 | no | skipped: an older version; version 23 is read |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_23.json | 23 | 23 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 5 | no | skipped: an older version; version 5 is read |
| be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json | 0 | 2 | no | skipped: an older version; version 2 is read |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 2 | no | skipped: an older version; version 2 is read |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 2 | no | skipped: an older version; version 2 is read |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 5 | no | skipped: an older version; version 5 is read |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 11 | no | skipped: an older version; version 11 is read |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 5 | no | skipped: an older version; version 5 is read |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 16 | no | skipped: an older version; version 16 is read |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 7 | no | skipped: an older version; version 7 is read |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 12 | no | skipped: an older version; version 12 is read |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 8 | no | skipped: an older version; version 8 is read |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 43 | no | skipped: an older version; version 43 is read |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 5 | no | skipped: an older version; version 5 is read |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 14 | no | skipped: an older version; version 14 is read |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 6 | no | skipped: an older version; version 6 is read |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 13 | no | skipped: an older version; version 13 is read |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 9 | no | skipped: an older version; version 9 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_12.json | 12 | 12 | yes | the list read: still returns the uploader's in-process files as inProcess; hides a waiting document |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 12 | no | skipped: an older version; version 12 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 12 | no | skipped: an older version; version 12 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | yes | the check run |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json | 8 | 11 | no | skipped: an older version; version 11 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_10.json | 10 | 10 | yes | reads repository imports |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 13 | no | skipped: an older version; version 13 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | Legal Repository Import: add-files, status (summary only once the batch is done), retry, ack, cancel (deletes the batch's documents), stall |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 14 | no | skipped: an older version; version 14 is read |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | yes | the checks of one file; writes a passed file's document as waiting until its batch ends |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_10.json | 10 | 10 | yes | writes import rows |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 10 | no | skipped: an older version; version 10 is read |
| be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json | 1 | 1 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6afb2dada915bd357e152e63_0.json | 0 | 0 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_0.json | 0 | 0 | no | skipped: reached through writes legal_request or legal_document; grep finds no legal_repository_import in it |
| fe:data/callables.ts | n/a | n/a | yes | names the Import automation; unchanged |
| fe:data/repositoryImport.ts | n/a | n/a | yes | the import calls; timeLeft, inProcessSubtitle, filesInProcess, sectionsSoFar, SIGNING_TIP, parseCancel |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the list draws no In process row |
| fe:clavia/repository/UploadCornerCard.tsx | n/a | n/a | yes | added by reader: the running card |
| fe:clavia/repository/UploadDetailsDialog.tsx | n/a | n/a | yes | added by reader: Upload details, while it runs and once done |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: sends the files, Cancel, and when the card reads status |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: parses the list answer, inProcess included |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The list read still returns the uploader's in-process files, apart from the rows. | legal-repository-import.r.a-file-in-process-shows-in-no-row | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_12.json "List inproc = off > 0 ? []" | yes |
| t.02 | The list draws no row for a file being checked: the table shows only when there are rows. | legal-repository-import.r.a-file-in-process-shows-in-no-row | fe:clavia/repository/RepositoryListScreen.tsx "const showTable = body === 'rows'" | yes |
| t.03 | The running card shows the time left with "We'll notify you when it's done". | legal-repository-import.r.progress-is-one-card-per-batch | fe:data/repositoryImport.ts "· We'll notify you when it's done`" | yes |
| t.04 | The time left counts 15 seconds per file still to check. | legal-repository-import.r.progress-is-one-card-per-batch | fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15" | yes |
| t.05 | The card shows the step's name and a Show progress link, with no "Step n of 6". | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/UploadCornerCard.tsx "<span className=\"rp-up-eta\">{timeLeft(left)}</span>" | yes |
| t.06 | Show progress opens Upload details while the batch runs. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "const running = isProcessing(b)" | yes |
| t.07 | While it runs the subtitle reads "N files upload in process". | legal-repository-import.r.the-failed-files-summary-words | fe:data/repositoryImport.ts "`${files(left)} upload in process`" | yes |
| t.08 | A "Files in process" list shows each file still being checked, with a spinner. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "aria-label=\"Files in process\"" | yes |
| t.09 | A file that fails moves under its reason while the batch runs: the browser builds the sections from the not-added lines, since the status call sends its failed files only once the batch is done. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "running && !fin.sections.length ? sectionsSoFar(b.status, b.local)" | yes |
| t.10 | A reason's heading holds only its toggle; no Retry button. | legal-repository-import.r.the-failed-files-summary-words | fe:clavia/repository/UploadDetailsDialog.tsx "aria-expanded={isOpen} aria-controls={id}" | yes |
| t.11 | The footer's Retry is off while the batch runs or nothing is left to retry. | legal-repository-import.retry.r.retry-all | fe:clavia/repository/UploadDetailsDialog.tsx "disabled={running \|\| !all.length}" | yes |
| t.12 | Retry carries the signing tip while a file failed for a missing signature. | legal-repository-import.retry.r.retry-all | fe:data/repositoryImport.ts "export const SIGNING_TIP = 'Documents with signing errors cannot be retried." | yes |
| t.13 | A file that passes is not added at once: the one-file check writes its document as waiting, on no list, until its batch ends, and the batch's waiting documents then show together. | legal-repository-import.r.each-file-is-added-as-it-passes | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" | no |
| t.14 | Cancel works on the server: the Import automation's cancel deletes the batch's files, documents and lines and answers "Upload cancelled. Nothing was added.". Since the documents are still waiting, on no list, nobody can have used one before Cancel takes it back. | legal-repository-import.r.cancel-adds-nothing | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists 0 json paths; the card stores nothing | 0 |
| used-by | grep for InProcessRow, inProcess, stepOf, rp-proc and is-proc in app/src: only data/repository.ts parses inProcess, nothing draws it | 0 |
| history | the card and Upload details write no history row; adding a document as it passes would write the add's own history, as today | 0 |
| timer | the card polls status every STATUS_POLL_MS; unchanged | 0 |
| shared-code | UploadCornerCard and UploadDetailsDialog are drawn only by the list screen; MARK and Tile are shared and unchanged | 0 |
| copy | the prototype branch prototype-repository-v3 draws the 16 Nov board; the book reads it only for screens | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.13 | legal-repository-import.r.each-file-is-added-as-it-passes | each file is added as a document as soon as it passes, while the rest is still checked | a passed file's document waits, on no list, until its batch ends, and the batch's documents then show together; the target book is right, the backend is not built yet | wrong-fact |

## 7. Already true?
Answer: part (t.01 to t.12 and t.14 hold on the PR branch; t.13 does not)
- On origin/main none of the screen rows hold: the list draws In process rows, the card says "Step n of 6", a reason's heading has its own Retry and the footer reads Retry all. PR #749 builds every screen part of the change note (t.01 to t.12).
- Adding each file as it passes is not built (t.13, d.01): Check v14 writes a passed file's document as waiting, on no list, until the batch ends. It is a backend task. The comment in fe:clavia/repository/RepositoryUploads.tsx that says the files are added together when the batch ends is right for today's backend.
- Cancel works today (t.14): Import v13's cancel deletes the batch's files, documents and lines and says "Upload cancelled. Nothing was added.". A document used before Cancel takes it back can only exist once each file is added as it passes (q.legal-repository-import-cancel-takes-back-a-used-document, S2).
- The repo export's status builds a "<n> added · <n> not added" line in older versions; the live UAT finished card read "0 of 2 files added · 2 failed" and "0 of 1 file added · 1 failed" in the LB-906 browser tests (2026-11-17), the book's shape.
- Read at the highest versions on disk, synced 2026-11-17 13:39: Import v13, Check v14, List v12, Delete v11.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
