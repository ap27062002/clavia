---
slice: slice.legal-repository-document-certificate
kind: today-check
checker: today-checker-926
made_at: 2026-11-19T08:10:00Z
status: done
---

# Today check: a Clavia document keeps its envelope's certificate, and the details page's Download offers it

Sample from `check.py --sample`: t.01, t.02, t.03, t.05, t.06, t.08, t.09, t.11 (8 of 11 claims).

Versions: backend/entities holds the older UAT copies; backend/docs/automations/exports holds the newer QA exports. QA exports on disk exist only for List (v39), Get (v30), Update (v34), Delete (v28), Timer (v27) and the document object (v16). Import, Check, Download and Legal Intake DocuSign actions have no QA copy on disk, so the UAT copy is the highest on disk for those.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | Import v13 (UAT; no QA copy on disk) n_dl calls Legal Intake DocuSign with op download and documentId from n_ceach; n_pub/n_up keep n_dl's file, n_dldel deletes it; "certificate" appears only in n_dl's title, none in any code node |
| t.02 | yes | yes | yes | DocuSign actions v7 (UAT; no QA copy on disk): n_di0lc is docusign_download_document with documentId "certificate" beside n_ducs7 "combined"; n_krec's code copies params.certificate onto the new signed version. Older than the op download Import v13 calls, as o.02 says; the capability claim still holds |
| t.03 | yes | yes | yes | Check v14 (UAT; no QA copy on disk) n_add builds doc from imp; a Clavia document gets only envelopeId and envelopeDocumentId; grep certificate in the file: 0 |
| t.05 | yes | yes | yes | object QA v16 (newer than UAT v3) and UAT v3: grep certificate 0 in both; the only file-shaped field (mimeType/fileType) is `file`; the QA copy does not change the claim |
| t.06 | yes | yes | yes | Get QA v30 (newer than UAT v8, cited) n_plan returns view(d) + file, fileUrl, eraseNotBefore, access, canEdit, canShare; view() lists named fields only, no certificate; grep certificate 0 |
| t.08 | yes | yes | yes | RepositoryDocument and RepositoryDownloadOp = 'one' or 'group' in data/repository.ts; page and data file grep certificate 0; Download v7 (UAT, the only copy on disk) n_one names the file str(d.name) + '.' + ext and returns fileOut(d.file) |
| t.09 | yes | yes | yes | Download v7 (UAT; no QA copy on disk) nodes: n_gate legal-team check, n_doc reads by id with no access filter, n_one checks only !d.id or deleteHeldAt; grep accessOf/sharedWith 0. Get QA v30 n_plan does call accessOf and refuses noAccess. Whether QA's live Download differs is still o.02 |
| t.11 | yes | yes | yes | Delete QA v28 (newer than UAT v11, cited): erase branch n_eplan returns fileOut(d.file); n_fdel is the only file delete (one fileObject in the file); grep certificate 0 |
