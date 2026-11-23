---
slice: slice.legal-repository-document-certificate
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-926
made_at: 2026-11-19T07:28:29Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.repository-clavia-request-and-certificate
skill_version: git:746d10f06 files:882d9a07
---

# Today: a Clavia document keeps its envelope's certificate of completion, and the details page's Download offers it

## 1. The ask
> Document details → preview header → Download button, for documents signed through Clavia (DocuSign). Today the Repository keeps only DocuSign's signed copy. The certificate of completion stays on the Intake request, so it can't be downloaded from the document. Ask: 1. Download menu: on a document that has a certificate, the Download button in the preview header opens a small menu: "Download document" and "Download certificate". 2. Everywhere else: the button downloads the document straight away, as today. 3. File name: "<Document name> – Certificate of completion.pdf". 4. No backfill: only documents signed from now on get a certificate; older documents keep today's single download. Backend: when a signed Clavia document lands, also fetch and keep its envelope's certificate of completion, and say on Get whether the document has one. Anyone who can open the document can download it.

Atlas LB-926. The book already holds the rows (write-prd's change note chg.2026-11-19.repository-clavia-request-and-certificate, decision dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate, agreed by Hitansh Chandra). This slice builds only the certificate part. The Request field and link of the same change note are another ticket.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-repository-document.f.certificate, legal-repository-document.download.r.download-offers-the-certificate, legal-repository-document.download.r.download-without-a-certificate-is-direct, legal-repository-document.r.the-read-says-what-the-request-is, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate | decisions/dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate.md | reads | the agreed one-way door that settles the certificate field, the menu, who may download and no backfill | n/a: a decision, the code has nothing to say about it |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing whose record gains the certificate | t.05 |
| legal-repository-document.add | part-6-vault/legal-repository-document/add.md | reads | the action whose Clavia path must store the certificate | t.01, t.03 |
| legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | part-6-vault/legal-repository-document/add.md | changes | its certificate part: the Import fetches only the signed copy and Check stores no certificate (its request part is built by slice.legal-repository-document-request) | t.01, t.02, t.03 |
| legal-repository-document.download | part-6-vault/legal-repository-document/download.md | reads | the action the menu's two items start | t.07, t.08 |
| legal-repository-document.download.r.download-offers-the-certificate | part-6-vault/legal-repository-document/download.md | changes | no menu and no certificate download exist | t.07, t.08, t.09 |
| legal-repository-document.download.r.download-without-a-certificate-is-direct | part-6-vault/legal-repository-document/download.md | changes | already true for every document today; must stay true once some documents have a certificate | t.07 |
| legal-repository-document.download.t.certificate-file | part-6-vault/legal-repository-document/download.md | changes | no code names the certificate file of a Repository document | t.08 |
| legal-repository-document.download.x.a-numbered-docx-from-the-details-page | part-6-vault/legal-repository-document/download.md | reads | the example of the direct download, true today | t.07 |
| legal-repository-document.download.x.birch-labs-certificate | part-6-vault/legal-repository-document/download.md | changes | the example the menu must make true; the change note adds it | t.08, t.09 |
| legal-repository-document.f.certificate | part-6-vault/legal-repository-document/00-about.md | changes | the object has no such field, and the erase takes only `file` | t.05, t.11 |
| legal-repository-document.f.name | part-6-vault/legal-repository-document/00-about.md | reads | the certificate's file name starts with it | t.08 |
| legal-repository-document.f.request | part-6-vault/legal-repository-document/00-about.md | reads | named by the add rule; built by slice.legal-repository-document-request (the Request field is another ticket) | n/a: the request part is another slice's |
| legal-repository-document.f.source | part-6-vault/legal-repository-document/00-about.md | reads | only a Clavia document takes a certificate | t.03 |
| legal-repository-document.r.the-read-says-what-the-request-is | part-6-vault/legal-repository-document/00-about.md | changes | its certificate part: Get says nothing of a certificate (its request part is built by slice.legal-repository-document-request) | t.06 |
| legal-repository-import.x.an-envelope-with-two-documents | part-6-vault/legal-repository-import/00-about.md | changes | its certificate lines; the change note changed it | t.01, t.03 |
| screen.repository-details.download | screens/part-6-vault.md | changes | added by reader: the control becomes a menu while the document has a certificate; the change note changed it | t.07 |
| screen.repository-details.download-document | screens/part-6-vault.md | changes | added by reader: the menu's first item; the change note adds it | t.08 |
| screen.repository-details.download-certificate | screens/part-6-vault.md | changes | added by reader: the menu's second item; the change note adds it | t.08 |
| legal-repository-document.r.every-call-is-checked-at-the-server | part-6-vault/legal-repository-document/00-about.md | changes | added by reader: "anyone who can open the document" is this rule's per-document check, and the Download on disk does not make it | t.09 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | yes | the document object, UAT copy of 13 Nov: no certificate field (grep "certificate": 0) |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | yes | the import object, UAT copy: no certificate field (grep "certificate": 0) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | Legal Repository List, UAT copy; the row it returns has no certificate (grep "certificate": 0); the row menu and group ZIP stay signed copy only, as the book wants |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | yes | Legal Repository Get, UAT copy of 13 Nov; older than the QA export v30, which is cited instead |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | Legal Repository Update, UAT copy; writes no certificate and may not set one (grep "certificate": 0) |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | yes | Legal Repository Delete, UAT copy; older than the QA export v28, which is cited instead |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | Legal Repository Download, UAT copy of 13 Nov, the only copy on disk; op one gives the stored file under the document's name |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | Legal Repository Import, op add-clavia (n_clQ branch): n_dl downloads one signed document, n_up keeps it, n_rec builds the import, n_ck starts Check |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | yes | Legal Repository Check: n_add builds the document from the import; a Clavia document takes the envelope ids only |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | Legal Repository Timer, UAT copy; older than the QA export v27, which is cited instead |
| pm:request-2026-11-19-repository-clavia-request-and-certificate.md | n/a | n/a | yes | the PM brief behind the change note, not code; listed by find_touched.py as a rule's source |
| be:docs/automations/exports/legal_repository_document_16.QA.json | 16 | 16 | yes | added by reader: the QA document object, newer than the UAT copy; no certificate and no request field |
| be:docs/automations/exports/6af6f0d72b51f02afcc908f1_30.QA.json | 30 | 30 | yes | added by reader: QA Get (deployed 25); n_plan returns the document's view, file, link and access only |
| be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json | 28 | 28 | yes | added by reader: QA Delete; the erase deletes the one stored file (n_fdel) |
| be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json | 27 | 27 | yes | added by reader: QA Timer; n_cl calls the Import's add-clavia for every signed envelope not in yet |
| be:docs/automations/exports/6af6f0d52b51f02afcc9084b_39.QA.json | 39 | 39 | yes | added by reader: QA List; no certificate (grep: 0) |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | yes | added by reader: Legal Intake DocuSign, UAT copy of 12 Nov; passes its parameters to DocuSign actions (n_work). Older than what Import v13 calls (op download, op read) |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | added by reader: Legal Intake DocuSign actions, UAT copy of 12 Nov; op sync downloads DocuSign's documentId certificate and keeps it on the request's signed version. Has ops send, sync, remind and void only: the download and read ops Import v13 calls are newer than this copy |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | yes | added by reader: Legal Intake DocuSign Sync, every 20 minutes calls Legal Intake DocuSign op sync per request; it holds no certificate step itself |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details page; the header's Download button and downloadDoc |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: RepositoryDocument, the Get parse and the Download call |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: Intake's own Download certificate, on a signed document's menu |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | For each signed document of a completed envelope, the Import asks Legal Intake DocuSign for that one document (op download, its documentId), keeps that file and deletes DocuSign's download; nothing asks DocuSign for the envelope's certificate (grep "certificate" in the file: only the node's title). | legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "\"documentId\": \"{{ n_ceach.outputs.item.documentId }}\"" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "\"op\": \"download\"" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "\"fileObject\": \"{{ n_dl.outputs.file }}\"" | no |
| t.02 | DocuSign gives an envelope's certificate of completion as the document id "certificate": Intake's own sync downloads it beside the combined signed copy and keeps it on the request's signed version. The platform can do what the Import needs; no new call was made. | legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "\"documentId\": \"certificate\"" · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "\"certificate\": \"{{ n_di0lc.outputs.file }}\"" | yes |
| t.03 | Check builds the Repository document from the import; a Clavia document takes only the envelope id and the envelope document id from it, and no certificate (grep "certificate" in the file: 0). | legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.envelopeDocumentId = str(imp.envelopeDocumentId)" | no |
| t.05 | The document object has no certificate field, in the QA export v16 or in the UAT copy v3; its stored file is the one `file` field (grep "certificate" in both: 0). | legal-repository-document.f.certificate | be:docs/automations/exports/legal_repository_document_16.QA.json "\"envelopeDocumentId\": {" · be:entities/ENTITY_TYPE/legal_repository_document_3.json "\"envelopeDocumentId\": {" | no |
| t.06 | Get returns the document's view, its file, a link to it and the reader's access, and nothing about a certificate (grep "certificate" in the file: 0). | legal-repository-document.r.the-read-says-what-the-request-is | be:docs/automations/exports/6af6f0d72b51f02afcc908f1_30.QA.json "Map doc = view(d, today) + [file: fileOut(d.file), fileUrl: str(v('fileUrl'))" | no |
| t.07 | The details page's Download is one icon button in the header, beside Close; one press downloads the document at once (Download op one) and saves it, for every document. | legal-repository-document.download.r.download-without-a-certificate-is-direct | fe:clavia/repository/RepositoryDocumentPage.tsx "onClick={() => void downloadDoc()}" · fe:clavia/repository/RepositoryDocumentPage.tsx "const res = await runDownload({ op: 'one', documentId, today })" | yes |
| t.08 | There is no Download menu and no certificate download: the page's document type has no certificate, Download takes only op one or group, and op one gives the stored file named "<name>.<format>" (grep "certificate" in the page and in data/repository.ts: 0). | legal-repository-document.download.r.download-offers-the-certificate | fe:data/repository.ts "export interface RepositoryDocument {" · fe:data/repository.ts "export type RepositoryDownloadOp =" · be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "String fn = str(d.name) + '.' + ext" | no |
| t.09 | Download op one checks only that the caller is on the legal team and that the document is not gone; it does not check whether the caller may open that document (grep "accessOf" and "sharedWith" in the file: 0), while Get refuses a reader with no access. This is the UAT copy of 13 Nov, the only Download on disk. | legal-repository-document.r.every-call-is-checked-at-the-server | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "return [ok: false, deleted: true, error: 'This document was deleted.'" · be:docs/automations/exports/6af6f0d72b51f02afcc908f1_30.QA.json "String lv = accessOf(d, str(v('uid')), v('admin'))" | no |
| t.10 | Every signed envelope that is not in yet reaches the Import's add-clavia from the Timer too, so a certificate fetched in the Import covers both the event path and the timer path. | legal-repository-import.r.signed-documents-are-fetched-like-intake | be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json "\"op\": \"add-clavia\"" | yes |
| t.11 | The erase of a document deletes its one stored file (`file`) and nothing else; a second stored file would stay behind. | legal-repository-document.f.certificate | be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json "\"fileObject\": \"{{ n_eplan.outputs.result.file }}\"" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; grepped the document and import objects and the Repository automations for certificate and requestId; the import keeps requestId as a plain id, the request slice's link | 0 |
| used-by | grepped Delete (QA v28) and Timer (QA v27) for the stored file they erase; the erase reads the document's one `file` | 1 |
| history | grepped Download and Import for legal_activity writes; a download writes no history, and the Clavia import writes none for the file | 0 |
| timer | read Timer QA v27: n_cl calls the Import op add-clavia for every signed envelope not in yet; Legal Intake DocuSign Sync runs every 20 minutes on the request side | 1 |
| shared-code | grepped app/src for certificate and saveFromUrl; Intake's Download certificate uses the same saveFromUrl and its own file name | 1 |
| copy | read DocuSign actions op sync: the request's signed version already keeps its own certificate file; the Repository's certificate is a second copy of it | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | legal-repository-document | its stored files | `file` only | a delete or the retention erase would leave the certificate, a personal file, in the file store; the book's delete and erase rows take it, but this slice does not build them | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json "\"fileObject\": \"{{ n_eplan.outputs.result.file }}\"" |
| h.02 | timer | Legal Repository Timer | Legal Repository Import, op add-clavia | the Timer's plan of signed envelopes not in yet | none, if the certificate is fetched inside add-clavia; a fetch placed in the event path only would miss the envelopes the Timer brings in | legal-repository-import.r.signed-documents-are-fetched-like-intake | be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json "\"op\": \"add-clavia\"" |
| h.03 | shared-code | Repository details page | Intake request page | `saveFromUrl` in lib/saveFile | none if reused; copying Intake's name pattern would save the wrong file name | legal-repository-document.download.t.certificate-file | fe:clavia/intake/RequestPage.tsx "certificate of completion.pdf" |
| h.04 | copy | legal-request (its signed document's version) | legal-repository-document | the request version's `certificate` | two copies of one personal file: a request delete takes both (the request delete also deletes its Repository document), but a Repository delete or erase leaves the request's copy, as the book says | legal-repository-document.f.certificate | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "\"certificate\": \"{{ n_di0lc.outputs.file }}\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.03 | legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | a Clavia document stores the envelope's certificate when it lands | the Import fetches only the signed copy; Check stores no certificate | wrong-fact |
| d.02 | t.05 | legal-repository-document.f.certificate | the document has a certificate field | the object has no such field | wrong-fact |
| d.03 | t.06 | legal-repository-document.r.the-read-says-what-the-request-is | Get says whether the document has a certificate | Get says nothing of a certificate | wrong-fact |
| d.04 | t.08 | legal-repository-document.download.r.download-offers-the-certificate | Download offers a menu of the document and its certificate | Download is one button, one file | wrong-fact |
| d.05 | t.09 | legal-repository-document.r.every-call-is-checked-at-the-server | every read checks the caller may see the document | Download op one checks the legal team only (UAT copy) | wrong-fact |
| d.06 | t.11 | legal-repository-document.f.certificate | a delete or the retention erase takes the certificate with the document | the erase deletes the one stored file | wrong-fact |

## 7. Already true?
Answer: part
- Already true: the direct download for a document with no certificate (t.07), which is every document today. The platform already downloads an envelope's certificate on the Intake side (t.02), and the Timer path reaches the same add-clavia (t.10).
- Not true: nothing fetches or stores the certificate (t.01, t.03, t.05), Get says nothing of one (t.06), and there is no menu or certificate download (t.08). The Download on disk checks no per-document access (t.09).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The delete and retention erase rows that take the certificate (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention) are settled by the decision but not in this slice's scope. Until they are built, a deleted or erased document leaves its certificate in the file store. Should this slice build them, or must a follow-up ship with it? Now in scope: this slice builds both rows, so no certificate is left behind (chg.md lists them as changed, privacy). | no | t.11 |
| o.02 | The Download, Legal Intake DocuSign and DocuSign actions on disk are UAT copies older than QA (Import v13 calls DocuSign op download and op read, which the v7 copy of DocuSign actions lacks). Re-read the live QA versions before the build: whether QA's Download already checks per-document access (t.09), and the exact parameters of op download for documentId certificate. | no | t.01, t.02, t.09 |
| o.03 | How the certificate is fetched: a second DocuSign download (documentId certificate) per signed document in the Import, or a copy of the request's own kept certificate (h.04). One envelope has one certificate, so a two-document envelope stores it twice either way. | no | t.01, t.02 |
| o.04 | Not this slice's: skill-todo lines already open on main (W1 224 and W4 67 at this run; 222 W1 lines were reported before it) stay open. They are not this slice's to fix. | no | t.07 |
