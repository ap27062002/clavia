---
slice: slice.lb-1398-the-zip-says-how-many
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1398-reader
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: Download ZIP never says how many documents the .zip holds

## 1. The ask
> Download ZIP on a group says only "Downloading <group>.zip", never how many documents the .zip holds

Atlas LB-1398, filed from the automated QA run of 2026-11-28, case
qa.flow.repository-download-and-delete.collapsed-group-zip-equals-open-group-zip, severity Normal, Type Bug,
Dev Category UI. Reproduced on a local dev server against QA as hk: /repository?group=counterparty,
Acme ⋯ Download ZIP showed "Downloading Acme.zip" and nothing more; the server's answer carried the
count and its own message, which the screen dropped.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered.message-has-no-count | rule-differs | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | shows only "Downloading <group>.zip" and never the answer's message with the count |

Seeds given to find_touched.py: legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.t.downloading-n.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | part-6-vault/legal-repository-document/download-group.md | changes | seed; its message "Downloading N documents from <group> as one .zip file" is what the screen misses; the book text is kept, the code follows it | t.01, t.02, t.03 |
| legal-repository-document.download-group.t.downloading-n | part-6-vault/legal-repository-document/download-group.md | changes | seed; the screen text row of that message; the book text is kept, the code follows it | t.02, t.03 |
| legal-repository-document.download-group | part-6-vault/legal-repository-document/download-group.md | reads | the action of both seeds | t.01 |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing whose documents go into the .zip | n/a: the thing page is not changed |
| legal-repository-document.download-group.k.scope | part-6-vault/legal-repository-document/download-group.md | reads | the case row naming the seed rule; which documents go in is not changed, and the request does not depend on a collapsed group | t.04 |
| legal-repository-document.download-group.x.alpen-bank-with-a-status-filter | part-6-vault/legal-repository-document/download-group.md | reads | the rule's example; its first then-line is the message this slice puts on screen | t.02, t.03 |
| legal-repository-document.f.counterparty | part-6-vault/legal-repository-document/00-about.md | reads | the group a list grouped by Counterparty names | t.04 |
| legal-repository-document.f.type | part-6-vault/legal-repository-document/00-about.md | not touched | the group a list grouped by Type names; the message words do not change by grouping | n/a: the field is not changed |
| legal-repository-document.f.file | part-6-vault/legal-repository-document/00-about.md | not touched | the stored file each .zip entry is; this bug is the message, not the files | n/a: the files are not changed |
| dec.2026-11-17.upload-adds-files-one-by-one | decisions/dec.2026-11-17.upload-adds-files-one-by-one.md | not touched | the rule's decision; it is about uploads, and this slice changes no upload | n/a: no upload is changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_18.json | 18 | 18 | no | skipped: the object definition; it holds no message and no download code |
| be:entities/ENTITY_TYPE/legal_repository_import_14.json | 14 | 14 | no | skipped: the import object; a group .zip neither reads nor writes it beyond In process rows, which the List read already leaves out |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_53.json | 53 | 53 | no | skipped: Legal Repository, List; the .zip rows come from it, but this bug is the message on screen, not which rows |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_43.json | 43 | 43 | no | skipped: Legal Repository, Get; one document's page, no .zip |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_45.json | 45 | 45 | no | skipped: Legal Repository, Update; edits a document, no .zip |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_41.json | 41 | 41 | no | skipped: Legal Repository, Delete; no .zip |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json | 39 | 39 | yes | Legal Repository, Download: builds the group's file list and answers with count and the message "Downloading N documents from <group> as one .zip file" |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_58.json | 58 | 58 | no | skipped: Legal Repository, Import; adds files, no .zip |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_72.json | 72 | 72 | no | skipped: Legal Repository, Check; checks an upload, no .zip |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_39.json | 39 | 39 | no | skipped: Legal Repository, Timer; the retention erase, no message on screen |
| be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_26.json | 26 | 26 | no | skipped: Legal Repository, Share; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afb32195d7fcf7766854d96_0.json | 0 | 0 | no | skipped: a trimmed test copy of Import, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afb456e3f798f3a6f5f5042_8.json | 8 | 8 | no | skipped: Legal Repository, Filing; files a signed copy, no .zip |
| be:entities/WORKFLOW_DEFINITION/6afb81e4ae623e4378f9264b_1.json | 1 | 1 | no | skipped: the QA copy of Filing; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afbed43b9be8c4f63c68b2a_3.json | 3 | 3 | no | skipped: a test copy of Get, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afbed6ea59b9024aecbd079_3.json | 3 | 3 | no | skipped: a test copy of List, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afbf8fa5c264a184168cca7_2.json | 2 | 2 | no | skipped: a test copy of Update, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afbf9235c264a184168d8be_0.json | 0 | 0 | no | skipped: an admin test copy of Update, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afc1d82344ac14b392ab115_1.json | 1 | 1 | no | skipped: a test copy of Delete, marked delete me; no .zip |
| be:entities/WORKFLOW_DEFINITION/6afc1d88eae5b311f2f5d334_5.json | 5 | 5 | no | skipped: a test copy of Timer, marked delete me; no .zip |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: downloadGroup, the Download ZIP handler this slice changes, and downloadOne beside it |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: parseDownloadAnswer, which hands the screen the answer's count and message |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Download automation builds the group's file list and answers with the count and its own message, worded "Downloading N documents from <group> as one .zip file" (singular "document" for one). | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json "' as one .zip file'" | yes |
| t.02 | The screen reads the answer's count and message into the result it hands Download ZIP. | legal-repository-document.download-group.t.downloading-n | fe:data/repository.ts "count: num(out.count), message: str(out.message)" | yes |
| t.03 | Before the fix, downloadGroup showed one message before the call (LB-883), "Downloading <group>.zip", and after a good answer only saved the file: it never showed res.message or res.count, so the count never reached the screen. The line before the call is still there; the fix keeps its id and replaces the message with the answer's. | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | fe:clavia/repository/RepositoryListScreen.tsx "toast(`Downloading ${groupName(group, g)}.zip`)" | no |
| t.04 | The group request carries the group's value, the filters and the search, never the loaded or shown rows, so a collapsed group asks for the same .zip as an open one. | legal-repository-document.download-group.k.scope | fe:clavia/repository/RepositoryListScreen.tsx "op: 'group', groupBy: group, group: g.value, filters, search: query" | yes |
| t.05 | A refusal carries the server's own error, which downloadGroup shows with toast.error; before the fix the early "Downloading <group>.zip" message stayed on screen beside it. | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | fe:data/repository.ts "error: str(out.error).trim()" | yes |
| t.06 | A single document's Download already shows the answer's own message, with its file name as the fallback; the group path was the one that did not. | legal-repository-document.download-group.t.downloading-n | fe:clavia/repository/RepositoryListScreen.tsx "`Downloading ${res.fileName}`" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; a .zip writes nothing, so no id is stored anywhere | 0 |
| used-by | grep app/src for downloadGroup and onDownloadGroup: the list's own group header menu (Download ZIP) is the one caller | 0 |
| history | the action writes no history (writes_history is empty); the Download automation writes no row | 0 |
| timer | grep downloadGroup for setTimeout or a timer: none; the message's own time on screen is the toast library's | 0 |
| shared-code | useRepositoryDownload and parseDownloadAnswer are shared with the one-document download; this slice changes neither | 0 |
| copy | grep app/src for "as one .zip file": only the group handler; the one-document download already shows res.message (t.06) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: a .zip writes nothing, so nothing keeps an id of it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | show "Downloading N documents from <group> as one .zip file", N being the documents in it | shows only "Downloading <group>.zip" and drops the answer's message and count | wrong-fact |

d.01 is a code error: the book is right, and its text is kept. The code follows it.

## 7. Already true?
Answer: no
- t.03: the answer's message and count (t.01, t.02) never reach the screen on the group path.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The action page still says ours: no-code-yet and its .t.downloading-n match cell says n/a: no code yet, though Download ZIP is built; write-back should set them. | no | t.01, t.06 |
