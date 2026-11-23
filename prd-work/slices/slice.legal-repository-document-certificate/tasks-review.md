---
id: tasks-review.legal-repository-document-certificate
kind: tasks-review
slice: slice.legal-repository-document-certificate
reviewed_by: size-checker-lb926-r2
verdict: pass
goes_to: none
cost: 0 reader runs, about 110k tokens, about 15 minutes
task_count: 83
range: 45 to 158
judged: 64fc36273fd667d0a5e6c0c1d60ace5a19064104e3b75693f0ae19de597ef3be
skill_version: git:746d10f06 files:882d9a07
---

# Size check: slice.legal-repository-document-certificate

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth); cap 3 rows per build task | yes |
| c.rows | rows to cover | 45 | 30 in cases.md (ripple 8, history 11, other 11; part-way and step kind 0) + 11 rule-kind rows changed in chg.md (f.certificate, r.the-read-says-what-the-request-is, r.every-call-is-checked-at-the-server, add.r.a-clavia-document-takes-its-request-and-certificate, the two download.r rows, download.t.certificate-file, delete.r.takes-its-fields-its-import-and-its-file, erase-after-retention.r.erases-what-is-past-retention, keep.seven-years-after-expiry, legal-repository-import.l.document; x. and screen. rows are not rows to cover) + 4 rows of dec.2026-11-20.a-refused-certificate-download-says-why = 45 | yes |
| c.nobuild | rows that need no build | 15 | 15 rows in section 4 | yes |
| c.items | build items | 8 | 1 object, 6 automations (Import, Check, Get, Download, Delete, Timer), 1 code app; 0 data moves (dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands: no backfill) | yes |
| c.proofs | proofs | 35 | 35 agreed rows in prd/proofs.md; 33 have a screen part and a stored, api or run part, 2 are screen only (share-dialog-long-name-and-many-viewers-at-two-widths, list-row-shows-as-deleted-when-its-download-is-refused) | yes |
| c.range | range | 45 to 158 | build max(8, ceil(30/3)=10)=10 to max(8, 30x3=90)=90; proofs 35 to 35+33=68; data moves 0: 45 to 158. The move from 43 to 155 is the proof count 33 -> 35, with its why in size-first.json | yes |
| c.count | tasks | 83 | 15 build + 68 test (33 proofs x 2 agents + 2 screen-only proofs x 1) = 83, inside 45 to 158 | yes |
| c.per-row | tasks per row to build | 0.5 | 30 build rows on 15 build tasks, each naming 2 or 3 rows; no task cut below one row on one item | yes |
| c.new-tests | new test tasks vs oracle | 9 | share-invite-adds-a-viewer (screen, stored): run + screen; share-invite-with-no-one-picked (screen, stored): run + screen; share-an-invite-on-a-document-deleted-meanwhile (screen, api, stored): run + screen; share-dialog-long-name (screen only, setup by the tenant admin and on screen): screen only; details-a-clavia-document-shows-its-request-as-a-link (screen, api, run): run + screen. 9 tasks, each on the agent its oracle needs | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | P22 note: writer 6af9b6f1a8d78841dab06c2b (Legal Repository \| Share v12) | task:object-holds-each-documents-certificate | yes: the claim holds. Its only writes to legal_repository_document are 4 storage_by_unifyapps_update_records nodes (Add them as a Viewer: ADD_TO_SET properties.sharedWith; Everyone goes back to Restricted: SET properties.generalAccess; Take them off: REMOVE properties.sharedWith; General access: SET properties.generalAccess), each SINGLE by id; no create node, and the file has no "certificate" anywhere | be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_12.json "storage_by_unifyapps_update_records" |
| s.2 | writers of legal_repository_document in prd-work/inventory.json | task:object-holds-each-documents-certificate | yes: the writers are Check, Delete, Import (section 2 items), Share and Update (each with a writers: no change note); none is left out | prd-work/inventory.json writes of 6af6f0ea2b51…, 6af6f0ddf3a7…, 6af6f0e9f3a7…, 6af9b6f1a8d7…, 6af6f0d8f3a7… |
| s.3 | legal-repository-document.download.r.download-offers-the-certificate | task:page-download-menu-offers-the-certificate | yes: DownloadButton opens the ChoiceMenu of Download document and Download certificate only while hasCertificate | fe:clavia/repository/RepositoryDocumentPage.tsx "function DownloadButton(" |
| s.4 | legal-repository-document.download.r.download-without-a-certificate-is-direct | task:page-refused-certificate-reads-again | yes: with no certificate the button calls onDownload('document') at once, with no menu | fe:clavia/repository/RepositoryDocumentPage.tsx "hasCertificate ? toggle(e) : onDownload('document')" |
| s.5 | legal-repository-document.download.k.certificate-gone | task:page-refused-certificate-reads-again | yes: a refused certificate download shows the server's error and reads the document again | fe:clavia/repository/RepositoryDocumentPage.tsx "if (res.deleted \|\| what === 'certificate') void doc.refetch()" |
| s.6 | legal-repository-document.r.the-read-says-what-the-request-is (certificate part) | task:page-data-reads-has-certificate | yes: the page takes hasCertificate only from a plain true, with a unit test; the list screen's row and group downloads leave what out, as the callers part says | fe:data/repository.ts "hasCertificate: d.hasCertificate === true" |
| s.7 | legal-repository-document.f.certificate, legal-repository-document.add.k.certificate-is-its-own-copy | task:object-holds-each-documents-certificate, task:check-stores-each-documents-own-certificate | yes, as the record of work built on QA (Check v57); the saved copy Check _14 has no certificate step yet, as section 6 says (the session is bound to UAT, so no QA sync) | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.envelopeDocumentId = str(imp.envelopeDocumentId)" |
| s.8 | legal-repository-document.delete.k.takes-the-certificate, delete.k.stops-part-way-between-the-two-files | task:delete-takes-the-certificate-for-good, task:delete-part-way-finds-the-certificate-again | yes: two tasks on one item, each with its own rows (the erase order, and the part-way retry), not a write and check twin | be:docs/automations/exports/6af6f0ddf3a78544d06d13b3_28.QA.json "Its stored file" |
| s.9 | legal-repository-document.erase-after-retention.k.takes-the-certificate | task:retention-run-takes-the-certificate | yes: the Timer's paged 5000 read of documents is the limit this task names; the certificate adds one file delete per erased document | be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json "an erase that stopped part way is picked again" |
| s.10 | legal-repository-document.download.r.a-refused-certificate-download-says-why | task:download-checks-access-and-refuses-a-missing-certificate | yes: the task carries the decision's sentence; R01 reports it has no proof of its own, but proof.repository-only-legal-roles-and-where-it-sits proves the task's other row | dec.2026-11-20.a-refused-certificate-download-says-why |
| s.11 | section 4: legal-repository-document.share~legal-repository-document.l.shared-with | re-checked by task:test-share-invite-adds-a-viewer-and-sets-restricted-run | holds: Share writes only sharedWith and generalAccess (s.1); this change adds nothing to it. Source rule has status decided, so I opened the code | be:entities/WORKFLOW_DEFINITION/6af9b6f1a8d78841dab06c2b_12.json "properties.sharedWith" |
| s.12 | section 4: the 3 started-by rows (add-from-connection, add-from-device, retry) | re-checked by the drive, upload and retry run tasks | holds: these paths are uploads or picked files, never Clavia, so none reaches the certificate step; the only "certificate" in Import _13 is in the add-clavia path note ("through Legal Intake \| DocuSign") | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "certificate (through Legal Intake \| DocuSign)" |
| s.13 | section 4: the 11 history.none rows (import add/retry/check, document add/delete/erase/set-counterparty/set-end-date/set-type, field edit) | re-checked by the run tasks section 4 names | holds: Import, Check, Delete, Timer and Update write only legal_repository_import, legal_repository_document, legal_counterparty_name and their files; none writes a history, activity or audit object. Source rules have status decided, so I opened the code | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "legal_counterparty_name" |
| s.14 | tasks that wait on a q. id (5 tasks) | task:object-holds…, import-copies…, check-stores…, get-says…, delete-takes… | holds: the 4 questions they name each have an agreed decision (one-copy-per-document, copy-link, a-certificate-is-stored-only-when-a-document-lands, delete-erases-the-certificate); the open q.legal-repository-document-erase-stops-part-way is two-way and no task waits on it (R04) | prd/decisions/dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document.md "status: agreed" |
| s.15 | new test task: task:test-details-a-clavia-document-shows-its-request-as-a-link-run and -screen | test | yes: oracle screen, api, run; the run task reads the api and run parts (one read holds N, access and hasCertificate; no second call), the screen task the Request line, the menu and the new tab; both need the Get and page tasks that make hasCertificate come in the one read | prd/proofs.md proof.repository-details-a-clavia-document-shows-its-request-as-a-link "screen, api, run" |
| s.16 | new test tasks: the 4 Share proofs | test | yes: 3 with a stored or api part get a run and a screen task; the dialog widths proof is screen only and its setup (8 users named by the tenant admin, an upload) is made on screens, so one test-author task | prd/proofs.md proof.repository-share-dialog-long-name-and-many-viewers-at-two-widths "| screen | agreed" |

Too few: no item the rows reach is left without a task. The writers of the new field are all covered (s.2), and the read limits on the items that change are each handled or left out with a reason that holds.
Too many: no padding. The 15 build tasks each name 2 or 3 rows on one item; no build task has a verify twin; re-checks ride on the proof tests, which P05 fixes at one per proof per agent. Two test tasks per proof are needed where the screen part checks more than a value the API returns (the menu, the new tab, the dialog layout).

## 3. Send back
None: the counts match my own, the P22 note on Share holds against its v12 file, the 9 new test tasks go to the agents their oracles need, and no sample row fails.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
