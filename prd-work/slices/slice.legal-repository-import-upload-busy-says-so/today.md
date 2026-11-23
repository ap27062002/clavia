---
slice: slice.legal-repository-import-upload-busy-says-so
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-upload-busy
made_at: 2026-11-23T07:59:05Z
status: draft
slice_kind: bug
skill_version: git:746d10f06 files:882d9a07
---

# Today: a second upload while one runs says so, in words that fit another tab

This slice is written after the fix was coded. The code was read on branch
fix/lb-996-upload-busy (HEAD 61b08f71, "LB-996: the decision's code quote follows the new Upload
tooltip"), whose merge base is origin/main fbd6ca7c. Every quote below is from the branch. Where a
claim says "before this fix", it describes origin/main, read with `git diff origin/main...HEAD`.

## 1. The ask
> Hitansh Chandra, QA, Atlas LB-996 (severity Normal, type Bug, area Repository): in the Repository,
> Upload while another upload of the same person already runs (another tab or another device). The
> file was dropped with no clear message; the corner card switched to the other upload, with the
> server's words in small red text; and Upload's tooltip while a batch runs read "Wait until your
> upload finishes, or cancel it." Expected: while any upload runs, Upload is off with the tooltip
> "Another upload is in progress. Try again once it's done."; if a click still gets through,
> nothing is uploaded and the same words show as a toast.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-import.add-from-device.r.a-second-upload-while-one-runs.upload-busy-says-so | rule-differs | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | keeps Upload off while the card shows a running batch, with the tooltip "Another upload is in progress. Try again once it's done."; a pick that still reaches the engine, or an add-files refused with busyBatch, sends nothing more and shows the same words as a toast |

Seeds given to find_touched.py: legal-repository-import.add-from-device.r.a-second-upload-while-one-runs
(the rule that keeps Upload off while a batch runs).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | part-6-vault/legal-repository-import/add-from-device.md | changes | seed; keeps Upload off, but names no tooltip and no case for a refusal that reaches a tab that has not caught up | t.01, t.02, t.04, t.06, t.07 |
| legal-repository-import.add-from-device | part-6-vault/legal-repository-import/add-from-device.md | reads | the action the rule sits on; a device pick goes through `choose` into `start` | t.04 |
| legal-repository-import.add-from-device.k.input-while-busy | part-6-vault/legal-repository-import/add-from-device.md | reads | the case row that points at the seed rule | t.01, t.04 |
| legal-repository-import.add-from-connection.k.input-while-busy | part-6-vault/legal-repository-import/add-from-connection.md | reads | a SharePoint pick meets the same rule through the same `start` | t.08 |
| legal-repository-import.add-from-device.x.a-second-batch | part-6-vault/legal-repository-import/add-from-device.md | reads | the example says Upload is off, so nothing can be picked; it has no line for a refusal | t.01 |
| legal-repository-import.f.batch | part-6-vault/legal-repository-import/00-about.md | reads | the refusal names the running upload by its batch (`busyBatch`), and the card switches to it | t.05, t.06 |
| legal-repository-import.s.in-process | part-6-vault/legal-repository-import/00-about.md | reads | the server refuses while the person has imports in this state | t.05 |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | not touched | the thing of the seed rule; no field or state of it changes | n/a: the slice changes only screen words and a toast |
| dec.2026-11-15.upload-in-the-corner-with-upload-details | decisions/dec.2026-11-15.upload-in-the-corner-with-upload-details.md | reads | the decision the seed rule names; it put Upload off while a batch runs | t.01 |
| dec.2026-11-19.upload-off-while-the-card-is-hidden | decisions/dec.2026-11-19.upload-off-while-the-card-is-hidden.md | reads | added by reader: it sets Upload's own tooltip while the card is hidden, which this fix leaves as it was | t.03 |
| screen.repository-list.upload | screens/part-6-vault.md | reads | added by reader: the Upload button, "off while the person's own upload is processing"; the tooltip is on it | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | add-files: reads the person's imports still in process (`startedBy` = the caller, state `in-process`), and refuses a choice while one of another batch is not quiet, with `busyBatch` and the words "Your upload of ... is still in process. Wait until it finishes, or cancel it." |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | the Legal Repository Timer: moves on an import stuck In process for a day, which ends the server's refusal for its uploader |
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | no | skipped: names the import table, but holds no refusal or tooltip; the fix writes no document |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: the import's fields; the fix adds, changes and reads no field beyond `batch`, `startedBy` and `state`, read in add-files |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: names the import table; not add-files and not the timer, so it plays no part in a refusal |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | no | skipped: names the import table; not add-files and not the timer, so it plays no part in a refusal |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | no | skipped: names the import table; not add-files and not the timer, so it plays no part in a refusal |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_6.json | 6 | 6 | no | skipped: names the import table; not add-files and not the timer, so it plays no part in a refusal |
| fe:data/repositoryImport.ts | n/a | n/a | yes | added by reader: new `UPLOAD_BUSY`, the tooltip and toast words; `UPLOAD_OFF_WHILE_HIDDEN` unchanged (changed this branch) |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: `start()` now toasts `UPLOAD_BUSY` when a pick arrives while a batch runs; a busyBatch refusal toasts `UPLOAD_BUSY` and switches the card with no `error` words (changed this branch) |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: Upload's tooltip while busy and the card shows is `UPLOAD_BUSY` in place of "Wait until your upload finishes, or cancel it." (changed this branch); the SharePoint picker hands its files to `importFrom` |
| fe:clavia/repository/uploadsContext.ts | n/a | n/a | yes | added by reader: `isProcessing`, a card whose phase is not done; unchanged |
| fe:clavia/repository/RepositoryUploads.hide-notice.dom.test.ts | n/a | n/a | yes | added by reader: asserts the toast words, that the card no longer shows "still in process", and a new test for a pick that gets through while a batch runs (changed this branch) |
| fe:clavia/repository/RepositoryListScreen.resume-upload.dom.test.ts | n/a | n/a | yes | added by reader: the busyBatch refusal now shows as a toast (changed this branch) |
| fe:clavia/repository/RepositoryListScreen.upload-hidden.dom.test.ts | n/a | n/a | yes | added by reader: Upload's tooltip while the card shows is the new words (changed this branch) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Upload is off in a tab whose card shows an upload that is not finished. A tab that has not yet read the person's running upload (started in another tab or on another device after this list was opened) has no such card, so its Upload is on. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:clavia/repository/RepositoryListScreen.tsx "const busy = isProcessing(uploads?.card)" | yes |
| t.02 | While the card shows and its batch runs, Upload's tooltip reads "Another upload is in progress. Try again once it's done." Before this fix it read "Wait until your upload finishes, or cancel it." No book row names either. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:data/repositoryImport.ts "Another upload is in progress. Try again once it's done." | not-in-book |
| t.03 | While the card is hidden with its × and the batch runs, the tooltip is still "An upload is still running. A notice will say when it ends."; this fix does not change it. | dec.2026-11-19.upload-off-while-the-card-is-hidden | fe:data/repositoryImport.ts "An upload is still running. A notice will say when it ends." | yes |
| t.04 | A pick that reaches the upload engine while any card of this tab is not finished sends nothing and shows "Another upload is in progress. Try again once it's done." as a toast. Before this fix the same guard returned with no word at all. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:clavia/repository/RepositoryUploads.tsx "if (now.current.some((b) => b.phase !== 'done')) {" | not-in-book |
| t.05 | add-files refuses a choice while the same person has an import in process in another batch that is not quiet. The refusal names the newest such batch as `busyBatch` and carries the server's words "Your upload of ... is still in process. Wait until it finishes, or cancel it." | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "the parts of one choice share its batch" | yes |
| t.06 | On a busyBatch refusal the tab ends the choice, shows "Another upload is in progress. Try again once it's done." as a toast, and switches its card to the running upload with no error words, so Upload goes off and Cancel stops that upload. Before this fix the card drew the server's words in red and no toast showed. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:clavia/repository/RepositoryUploads.tsx "error: undefined, batch: answer.busyBatch" | not-in-book |
| t.07 | A busyBatch refusal can come on a later part, after earlier parts of the same choice were added under its own batch. The card then switches to the other upload, and nothing in the tab follows or cancels the earlier parts' batch: its files go on through the checks with no card in this tab. Joined from add-files comparing each busy row's batch with the choice's own, and the switch overwriting the card's `batch` (`error: undefined, batch: answer.busyBatch`, RepositoryUploads.tsx). Unchanged by this fix. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "str(it.batch) != str(p.batch)" | not-in-book |
| t.08 | A SharePoint pick goes through the same `start` as a device pick, so the same guard and toast apply to it; the picker closes before the files are handed on. | legal-repository-import.add-from-connection.k.input-while-busy | fe:clavia/repository/RepositoryUploads.tsx "=> start(source, files, skipped, failed)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names 0 JSON id paths; grep of add-files for a batch id kept inside a JSON value: `busyBatch` is an answer field, never stored | 0 |
| used-by | grep for every caller of `start` in RepositoryUploads.tsx (`choose`, `importFrom`) and of `UPLOAD_BUSY` in app/src | 1 |
| history | grep add-files and RepositoryUploads.tsx for an Activity or history write on a refusal: the refusal returns `stop` with `records: []` and writes nothing | 0 |
| timer | read the Legal Repository Timer for imports in process: it moves on one stuck for a day, which ends the refusal | 1 |
| shared-code | grep app/src for `isProcessing` and `UPLOAD_BUSY`: the list header and Upload details read `isProcessing`; only the list header and the engine read `UPLOAD_BUSY` | 0 |
| copy | n/a: the refusal copies no record | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | SharePoint picker (`importFrom`) | the engine's `start` guard | none: a call in the page | a SharePoint pick that finished downloading while a batch runs is refused with the same toast, and its downloaded files are dropped | legal-repository-import.add-from-connection.k.input-while-busy | fe:clavia/repository/RepositoryUploads.tsx "=> start(source, files, skipped, failed)" |
| h.02 | timer | Legal Repository Timer | add-files' busy read | `legal_repository_import.state` | an import stuck In process keeps every new upload of its uploader refused until the timer moves it on, a day later | legal-repository-import.s.in-process | be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json "a file stuck In process for a day" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | Upload is off while a batch runs; no tooltip words | the tooltip reads "Another upload is in progress. Try again once it's done." | missing-in-book |
| d.02 | t.04, t.06 | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | a second upload cannot start; no case for one that still reaches the engine or the server | the pick sends nothing more and a toast says "Another upload is in progress. Try again once it's done."; on a busyBatch refusal the card switches to the running upload | missing-in-book |
| d.03 | t.07 | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | no case for a refusal on a later part of one choice | the earlier parts' files go on through the checks with no card in this tab | missing-in-book |

## 7. Already true?
Answer: yes
- On this branch the ask is already true: t.02 (the tooltip words), t.04 (a pick that gets
  through sends nothing and shows the toast) and t.06 (a busyBatch refusal shows the toast and no
  red server words). On origin/main it was not. The slice goes on only to bring the book up to
  the code, through chg.md, and to have the PM team confirm the words (o.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The words "Another upload is in progress. Try again once it's done." come from the QA ticket (Atlas LB-996), not from the PM team. The PM team must confirm these words, for the tooltip and for the toast. | no | t.02, t.04, t.06 |
| o.02 | The ticket says "while any upload runs" Upload's tooltip is the new words. The code keeps "An upload is still running. A notice will say when it ends." while the card is hidden (dec.2026-11-19.upload-off-while-the-card-is-hidden). Should the hidden case keep its own words? | no | t.03 |
| o.03 | A refusal on a later part leaves the earlier parts' files going on through the checks, with no card in this tab (t.07). Unchanged by this fix; should the book name it? | no | t.07 |
