---
slice: slice.legal-repository-import-add-from-device
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-upload
made_at: 2026-11-14T08:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: upload signed files from the computer into the Repository

Read on branch feat/repository-upload (commit 20a47aad). Upload on the Repository list opens a menu whose first item, Upload Files, opens the computer's own file chooser (PDF, DOC, DOCX, many at once). The chosen files go through the app's uploader; once the whole choice is sent, one `Legal Repository | Import` add-files call makes one In process import per file in one batch, and the start message shows. Each choice is its own batch and its own card. The browser warns before leaving while bytes are still being sent. SharePoint and Google Drive show under the menu only once their company connection exists, turned off; they are slice.legal-repository-import-add-from-connection's (LB-803, LB-730) and no claim here covers them. The progress card itself is slice.repository-upload-progress-close's and the checks are slice.legal-repository-import-check's.

## 1. The ask
> Gap rows of this slice (scan-gaps): the Upload button, the Upload Files action and its three edge rules are missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-import.add-from-device | missing-action | legal-repository-import.add-from-device | on main the Vault upload kept only names in the browser; on this branch Upload Files sends the chosen files and Import add-files makes one In process import per file in one batch |
| missing-action:legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | missing-action | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | on this branch a second choice while one runs is a batch and a card of its own |
| missing-action:legal-repository-import.add-from-device.r.leaving-while-files-are-sent | missing-action | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | on this branch the browser warns while bytes are sent; leaving anyway drops the whole choice, sent files included |
| missing-action:legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | missing-action | legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | on this branch one file reads "Uploading 1 file. It shows as In process until done." and the card "Uploading 1 file" |
| missing-screen-control:screen.repository-list.upload | missing-screen-control | screen.repository-list.upload | on this branch Upload is the header's primary button and opens the Upload menu |

Seeds given to find_touched.py: legal-repository-import.add-from-device, screen.repository-list.upload (the gap rows' own book ids, through `--gaps`).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| kind.legal-repository-source.device-upload | part-6-vault/kinds-legal-repository-source.md | changes | the source value this action writes on each import; target text kept | t.20 |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | the thing of the seed action; its record and table are made on orbit and its checks are built by slice.legal-repository-import-check | n/a: the action writes imports, the thing's page is not changed |
| legal-repository-import.add-from-device | part-6-vault/legal-repository-import/add-from-device.md | changes | the seed action; target text kept | t.03, t.07, t.08 |
| legal-repository-import.add-from-device.k.call-fails | part-6-vault/legal-repository-import/add-from-device.md | reads | names leaving-while-files-are-sent, which this slice changes | n/a: points at a rule this slice covers (t.14, t.15) |
| legal-repository-import.add-from-device.k.copy | part-6-vault/legal-repository-import/add-from-device.md | reads | n/a row: an import is never copied; nothing in the code copies one | n/a: no code copies an import |
| legal-repository-import.add-from-device.k.deleted-link | part-6-vault/legal-repository-import/add-from-device.md | reads | n/a row: the only link is the signed-in person | n/a: the action reads no other record |
| legal-repository-import.add-from-device.k.empty-input | part-6-vault/legal-repository-import/add-from-device.md | reads | closing the chooser with no file starts nothing | t.22 |
| legal-repository-import.add-from-device.k.input-while-busy | part-6-vault/legal-repository-import/add-from-device.md | reads | names a-second-upload-while-one-runs | n/a: points at a rule this slice covers (t.13) |
| legal-repository-import.add-from-device.k.outside | part-6-vault/legal-repository-import/add-from-device.md | reads | n/a row: nothing leaves the app here; the outside programs are the check's | n/a: the action calls no outside program |
| legal-repository-import.add-from-device.k.part-done | part-6-vault/legal-repository-import/add-from-device.md | reads | a file whose import cannot be made leaves no row; the code also draws a line for it (d.05, d.06) | t.16, t.17 |
| legal-repository-import.add-from-device.k.same-time | part-6-vault/legal-repository-import/add-from-device.md | reads | two people at once: each call its own batch | t.21 |
| legal-repository-import.add-from-device.k.server-check | part-6-vault/legal-repository-import/add-from-device.md | reads | Import checks the caller's Legal role on every call | t.19 |
| legal-repository-import.add-from-device.k.time | part-6-vault/legal-repository-import/add-from-device.md | reads | n/a row: imports are made at once; how long checks take is the check's | n/a: no timer in the action |
| legal-repository-import.add-from-device.k.who-may | part-6-vault/legal-repository-import/add-from-device.md | reads | Legal roles only | t.19 |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | part-6-vault/legal-repository-import/add-from-device.md | changes | a gap row's rule; target text kept | t.13 |
| legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | part-6-vault/legal-repository-import/add-from-device.md | changes | the action's main rule; target text kept | t.07, t.08, t.09, t.18 |
| legal-repository-import.add-from-device.r.leaving-while-files-are-sent | part-6-vault/legal-repository-import/add-from-device.md | changes | a gap row's rule; target text kept; the code drops sent files too (d.04) | t.14, t.15 |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | part-6-vault/legal-repository-import/add-from-device.md | changes | a gap row's rule; target text kept | t.12 |
| legal-repository-import.add-from-device.r.the-start-message | part-6-vault/legal-repository-import/add-from-device.md | changes | the start message; target text kept; the code shows it later and counts only files sent (d.03) | t.10, t.11 |
| legal-repository-import.add-from-device.t.started | part-6-vault/legal-repository-import/add-from-device.md | changes | the start message's screen text; target text kept, its match becomes yes at write-back | t.10 |
| legal-repository-import.add-from-device.t.started-one | part-6-vault/legal-repository-import/add-from-device.md | changes | the one-file screen text; target text kept | t.12 |
| legal-repository-import.add-from-device.t.upload-files | part-6-vault/legal-repository-import/add-from-device.md | changes | the Upload Files screen text; target text kept | t.03 |
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | part-6-vault/legal-repository-import/add-from-device.md | changes | the ripple row: each import names who chose the files; target text kept | t.08 |
| legal-repository-import.c.accepted-type | part-6-vault/legal-repository-import/00-about.md | reads | the condition the checks test; built by slice.legal-repository-import-check | n/a: tested by the check, not by this action |
| legal-repository-import.c.readable | part-6-vault/legal-repository-import/00-about.md | reads | the condition the checks test; built by slice.legal-repository-import-check | n/a: tested by the check, not by this action |
| legal-repository-import.c.signed-by-all | part-6-vault/legal-repository-import/00-about.md | reads | the condition the checks test; built by slice.legal-repository-import-check | n/a: tested by the check, not by this action |
| legal-repository-import.history.none | part-6-vault/legal-repository-import/00-about.md | reads | an import writes no history row; built by slice.legal-repository-import-check | n/a: the action writes no history (no activity call in the files read) |
| legal-repository-import.keep.until-checked-then-with-its-document | part-6-vault/legal-repository-import/00-about.md | reads | what is kept of an import; built by slice.legal-repository-import-check | n/a: the keep rule acts after the check |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | reads | written when a file is added; built by slice.legal-repository-import-check | n/a: this action writes no document id |
| legal-repository-import.l.envelope | part-6-vault/legal-repository-import/00-about.md | reads | written by a Clavia import; built by slice.legal-repository-import-add-signed-in-clavia | n/a: a device upload has no envelope |
| legal-repository-import.l.started-by | part-6-vault/legal-repository-import/00-about.md | changes | the link this action writes on each import; target text kept | t.08 |
| legal-repository-import.s.added | part-6-vault/legal-repository-import/00-about.md | reads | entered by the check; built by slice.legal-repository-import-check | n/a: this action makes In process imports only |
| legal-repository-import.s.in-process | part-6-vault/legal-repository-import/00-about.md | changes | the state each new import enters; target text kept | t.08 |
| legal-repository-import.s.mid-check | part-6-vault/legal-repository-import/00-about.md | reads | the step a file is on; built by slice.legal-repository-import-check | n/a: the check moves the step on |
| legal-repository-import.s.not-added | part-6-vault/legal-repository-import/00-about.md | reads | entered by the check; built by slice.legal-repository-import-check | n/a: this action never refuses a file the uploader sent (t.16 is a browser line, not a state) |
| legal-repository-import.r.only-single-pdf-doc-or-docx-files | part-6-vault/legal-repository-import/00-about.md | changes | added by reader: the chooser offers only the three types; the code also skips and counts other files (d.02); target text kept | t.04, t.05 |
| legal-repository-import.r.no-limit-on-files-or-size | part-6-vault/legal-repository-import/00-about.md | changes | added by reader: the uploader sets no count or size limit; target text kept | t.06 |
| screen.repository-list.upload | screens/part-6-vault.md | changes | a gap row's control; target text kept; the code also draws it off while the uploader starts (d.01) | t.01, t.02 |
| screen.repository-upload-menu.upload-files | screens/part-6-vault.md | changes | the control that starts the action; target text kept | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the list's header: Upload, its menu and the hidden file chooser |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: the uploader, the Import calls, the batches and their polling, the leave warning, the cards |
| fe:clavia/repository/uploadsContext.ts | n/a | n/a | yes | added by reader: what the uploads share with the list screen; the batch shape |
| fe:clavia/repository/LegalOnly.tsx | n/a | n/a | yes | added by reader: the Repository is drawn for Legal roles only |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the uploads provider sits around the Shell's pages |
| fe:data/repositoryImport.ts | n/a | n/a | yes | added by reader: the Import calls, the accepted types, the words, the answer readers |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | yes | added by reader: `Legal Repository \| Import`: add-files makes the In process imports of one batch |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Upload is the header row's primary button, on the right, and opens the Upload menu under it; a second press closes it. | screen.repository-list.upload | fe:clavia/repository/RepositoryListScreen.tsx "className=\"btn btn--primary pb-new rp-upload\"" · fe:clavia/repository/RepositoryListScreen.tsx "setAnchor((a) => (a ? null : el))" | yes |
| t.02 | Upload is drawn turned off until the app's uploader has started, titled "Upload is starting…", or "Upload is not available yet." when no Import is bound. | screen.repository-list.upload | fe:clavia/repository/RepositoryListScreen.tsx "const ready = !!uploads?.ready" · fe:clavia/repository/RepositoryListScreen.tsx "REPOSITORY_IMPORT ? 'Upload is starting…'" | not-in-book |
| t.03 | The menu's first item, Upload Files, opens the computer's own file chooser at once, for one file or many. | screen.repository-upload-menu.upload-files | fe:clavia/repository/RepositoryListScreen.tsx "{ label: 'Upload Files', icon: 'upload'" · fe:clavia/repository/RepositoryListScreen.tsx "run: () => input.current?.click()" | yes |
| t.04 | The chooser offers only PDF, DOC and DOCX files. | legal-repository-import.r.only-single-pdf-doc-or-docx-files | fe:data/repositoryImport.ts "export const REPOSITORY_ACCEPT =" · fe:data/repositoryImport.ts "export const REPOSITORY_FILE_TYPES = ['.pdf', '.doc', '.docx'] as const" | yes |
| t.05 | A file of another type chosen anyway (the chooser's "All files") is never sent: the card says "N files were skipped because they were not PDF, DOC or DOCX.", and when every file is skipped no card shows and a message says "Nothing to upload: N files skipped as they were not PDF, DOC or DOCX." | legal-repository-import.r.only-single-pdf-doc-or-docx-files | fe:data/repositoryImport.ts "const take = picked.filter((f) => isAcceptedFile(f.name))" · fe:data/repositoryImport.ts "`Nothing to upload: ${files(skipped)} skipped as" | not-in-book |
| t.06 | The uploader is made with no count and no size limit, only the three types. | legal-repository-import.r.no-limit-on-files-or-size | fe:clavia/repository/RepositoryUploads.tsx "useUppy({ referenceId: 'repository-upload', accessScope: REPOSITORY_FILE_SCOPE" | yes |
| t.07 | The chosen files are sent through the app's uploader first; once the whole choice is sent, one Import add-files call carries every sent file, with source device-upload. | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | fe:clavia/repository/RepositoryUploads.tsx "const { sent, failed } = await send(take)" · fe:data/repositoryImport.ts "send({ op: 'add-files', files, source })" | yes |
| t.08 | Import add-files writes one import per file, In process at the step reading, with the file's name, the source, one batch for the call, the caller as startedBy and the time. | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "batch: batch, state: 'in-process', step: 'reading'" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "file: file, startedBy: uid," | yes |
| t.09 | Each file goes in under the name it had on the person's computer, not the uploader's cleaned name. | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | fe:clavia/repository/RepositoryUploads.tsx "toImportFile(r, file.name)" | yes |
| t.10 | The start message is the server's own message, or else the app's, "Uploading N files. They show as In process until done.", shown through the app's one message area (the sonner toasts). | legal-repository-import.add-from-device.r.the-start-message | fe:clavia/repository/RepositoryUploads.tsx "toast(answer.message \|\| startMessage(sent.length))" · fe:data/repositoryImport.ts "`Uploading ${n} files. They show as In process until done.`" | yes |
| t.11 | The start message shows only once every file of the choice has been sent and Import has answered; until then the card already shows a "Sending" line per file. N counts the files sent, not those skipped or not sent; the book says the message shows when the files are chosen, N being the files chosen. | legal-repository-import.add-from-device.r.the-start-message | fe:clavia/repository/RepositoryUploads.tsx "local: take.map((f) => localLine(f.name, 'sending'))" · fe:clavia/repository/RepositoryUploads.tsx "return 'Sending'" | no |
| t.12 | With one file the message reads "Uploading 1 file. It shows as In process until done." and the card's title "Uploading 1 file"; any other number is plural. | legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | fe:data/repositoryImport.ts "n === 1 ? 'Uploading 1 file. It shows as In process until done.'" · fe:data/repositoryImport.ts "export const cardTitle = (n: number) => `Uploading ${files(n)}`" | yes |
| t.13 | A choice made while another batch runs gets its own key and its own card, newest on top, and the first batch goes on; its bytes are sent after the first choice's bytes. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:clavia/repository/RepositoryUploads.tsx "const key = `up-${++seq.current}`" · fe:clavia/repository/RepositoryUploads.tsx "setBatches((bs) => [card, ...bs])" | yes |
| t.14 | While any choice's bytes are still being sent, leaving or reloading the page brings the browser's own warning. | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | fe:clavia/repository/RepositoryUploads.tsx "window.addEventListener('beforeunload', warn)" | yes |
| t.15 | If the person leaves anyway, nothing of that choice is imported, the files already sent included: add-files is called only once the uploader has sent the whole choice. The book says the files already sent go on through the checks. | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | fe:clavia/repository/RepositoryUploads.tsx "results = await up.addFiles(picked)" · fe:clavia/repository/RepositoryUploads.tsx "const answer = await calls.addFiles(" | no |
| t.16 | A file the uploader could not send shows on the card as Not added, "Could not be uploaded", in a group of its own with no Retry; no import is made for it and the other files go on. | legal-repository-import.add-from-device.k.part-done | fe:data/repositoryImport.ts "export const SEND_FAILED = 'Could not be uploaded'" · fe:clavia/repository/RepositoryUploads.tsx "const notSent = failed.map((f) => localLine(f.name, 'not-added', SEND_FAILED))" | not-in-book |
| t.17 | When Import refuses the add-files call, its reason shows as an error message and on the card, and every file of the choice reads Not added, "Could not be uploaded". | legal-repository-import.add-from-device.k.part-done | fe:clavia/repository/RepositoryUploads.tsx "error: answer.error," · fe:clavia/repository/RepositoryUploads.tsx "local: [...sent.map((s) => localLine(s.legal.name, 'not-added', SEND_FAILED)), ...notSent]," | not-in-book |
| t.18 | Once Import answers, every page of the list is read again, so the person's new In process rows show at the top. | legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import | fe:data/repositoryImport.ts "rereadList: () => void queryClient.invalidateQueries(" | yes |
| t.19 | Only a Legal user reaches Upload: the Repository page is drawn for Legal roles only, and Import checks the role on every call. | legal-repository-import.add-from-device.k.who-may | fe:clavia/repository/LegalOnly.tsx "isLegalUser(me.roleIds) ? children" | yes |
| t.20 | Every import of this action is sent with the source device-upload, labelled Device upload. | kind.legal-repository-source.device-upload | fe:clavia/repository/RepositoryUploads.tsx "source: 'device-upload'," · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "def SOURCES = ['device-upload': 'Device upload'" | yes |
| t.21 | Two people uploading at once make two calls, each with a batch of its own and its own startedBy. | legal-repository-import.add-from-device.k.same-time | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json "String batch = str(p.batch) ?: UUID.randomUUID().toString()" | yes |
| t.22 | Closing the chooser with no file chosen starts nothing. | legal-repository-import.add-from-device.k.empty-input | fe:clavia/repository/RepositoryListScreen.tsx "if (picked.length) uploads?.choose(picked)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the import's `file` holds the uploaded file's own descriptor (url, key, type, size), no id of another record; `startedBy` is the book's link row | 0 |
| used-by | grep in app/src for RepositoryUploads, uploadsContext and repositoryImport: Shell.tsx (the provider), RepositoryListScreen.tsx (Upload and the cards) and the two tests only | 0 |
| history | grep for activity and history in clavia/repository and data/repositoryImport.ts: none; add-files writes no history row | 0 |
| timer | the 3 s status read of each batch (STATUS_POLL_MS) is the progress card's (slice.repository-upload-progress-close); this action starts no timer | 0 |
| shared-code | WorkingCard's MARK is now exported (unchanged), PopMenu gains an upload glyph, repository.ts exports responseOf and refusalOf (unchanged); pickedFor from waitCards is reused as is | 0 |
| copy | the prototype's rpUpload (prototype/src/repository.js) is the screens source, not app code; no second upload path in app/src | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | screen.repository-list.upload | Upload is the page's only primary button and opens the Upload menu | it is drawn off, "Upload is starting…", until the uploader has started | missing-in-book |
| d.02 | t.05 | legal-repository-import.r.only-single-pdf-doc-or-docx-files | the chooser offers no other type | a file of another type chosen anyway is skipped and counted on the card, or "Nothing to upload: …" when all are | missing-in-book |
| d.03 | t.11 | legal-repository-import.add-from-device.r.the-start-message | the message shows when the files are chosen, N being the files chosen | the message shows once the files are sent and imported; the card shows Sending lines before; N is the files sent | wrong-fact |
| d.04 | t.15 | legal-repository-import.add-from-device.r.leaving-while-files-are-sent | if they leave, the files already sent go on through the checks | leaving before the whole choice is sent imports nothing of it | wrong-fact |
| d.05 | t.16 | legal-repository-import.add-from-device.k.part-done | a file whose import cannot be made leaves no row | the card shows it Not added, "Could not be uploaded", in a group with no Retry | missing-in-book |
| d.06 | t.17 | legal-repository-import.add-from-device.k.part-done | a file whose import cannot be made leaves no row | a refused add-files shows its reason and every file Not added, "Could not be uploaded" | missing-in-book |

## 7. Already true?
Answer: part
- On this branch t.01, t.03, t.04, t.06 to t.10, t.12 to t.14 and t.18 to t.22 do what the action, its rules and its two controls say. t.15 goes against the answered leave rule (d.04), and t.11 shows the start message later than the book says (d.03). t.02, t.05, t.16 and t.17 are screen states the book does not name. On main there was no upload (the gap rows).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Upload drawn off while the uploader starts (d.01): a screen state the book does not name; a question for the PM, screen words only | no | t.02 |
| o.02 | Files of another type chosen anyway (d.02): skipped, counted on the card, or "Nothing to upload" when all are; a question for the PM, screen words only | no | t.05 |
| o.03 | The start message after the files are sent, with Sending lines before it (d.03): an import needs the file's bytes, so the code cannot make it at the moment of choosing; a question for the PM on when the message shows and what N counts | no | t.11 |
| o.04 | Leaving before the whole choice is sent drops the sent files too (d.04): the answered rule says they go on; the code must follow it (send each file's import as soon as it is sent, or per part) | no | t.15 |
| o.05 | A file the uploader could not send, and a refused add-files (d.05, d.06): the code draws a "Could not be uploaded" line and group; the book says such a file leaves no row; a question for the PM, screen words only | no | t.16, t.17 |
| o.06 | The checks Import starts for each import, and its refusals of a file before the checks, are slice.legal-repository-import-check's; the add-files half is read here from the Import export (version 10) and re-checked in the browser on UAT on 14 Nov | no | t.08, t.21 |
