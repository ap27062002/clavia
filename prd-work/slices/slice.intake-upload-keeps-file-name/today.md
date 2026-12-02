---
slice: slice.intake-upload-keeps-file-name
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1305
made_at: 2026-11-28T13:30:00Z
status: draft
slice_kind: bug
---

# Today: an intake upload's document name shows _ where the file name had spaces

The code was read on origin/main (03ff5ec62).

## 1. The ask
> Document names show _ where the file name had spaces.

(Atlas LB-1305 and LB-1307, from the automated QA run of 2026-11-28, cases qa.access.intake-documents.deep-link-doc-in-the-address and qa.access.intake-documents.ripple-upload-shows-in-overview-recent-documents, root case qa.flow.intake-documents.happy-upload-a-document. LB-1305's second ask, a ?doc= link also selecting the Documents tab, is not in this slice.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.upload-document.picked-file-name | rule-differs | screen.request-page.upload-document | the document is titled from the uploader's cleaned name |

Seeds: screen.request-page.upload-document (the gap row's book id), and the rule it breaks, legal-document.add.r.a-file-becomes-a-document-or-the-next-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.add.r.a-file-becomes-a-document-or-the-next-version | part-4-requests/legal-document/add.md | reads | seed: "make one document titled with the file's name less its extension" | t.01, t.02, t.03 |
| legal-document.f.title | part-4-requests/legal-document/00-about.md | reads | "for an uploaded file it is the file name with its extension taken off" | t.01 |
| screen.request-page.upload-document | screens/part-4-requests.md | reads | Upload a document on the Documents tab | t.01 |
| screen.request-page.version-upload-dialog | screens/part-4-requests.md | reads | Upload v<n>: the file named in the dialog and the toast after | t.02 |
| legal-document.propose-edits-by-chat | part-4-requests/legal-document/propose-edits-by-chat.md | reads | the chat names the document by the same title (LB-1307) | n/a: no change there |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeActions.ts | main | main | yes | toLegalFile names the LegalFile from the uploader's file name |
| fe:data/repositoryImport.ts | main | main | yes | toImportFile already takes the picked File's name (the Repository's fix) |
| fe:clavia/shared/waitCards.ts | main | main | yes | pickedFor pairs each uploaded row with its picked File by size |
| fe:clavia/intake/RequestPage.tsx | main | main | yes | Upload a document (addEach) and Upload a New Version (uploadVersion) call toLegalFile |
| fe:clavia/intake/RequestForm.tsx | main | main | yes | the New Request form lists their paper by the uploader's name and sends toLegalFile at submit |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json | main | main | yes | Add titles the document from file.name less its extension; no change needed |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Upload a document sends the uploader's cleaned name, so "My NDA.docx" becomes the document My_NDA. | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | fe:clavia/intake/RequestPage.tsx "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })" | no |
| t.02 | Upload a New Version sends the same cleaned name, though the picked File is in hand. | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | fe:clavia/intake/RequestPage.tsx "added = await addDocument({ documentId: d.id, file: toLegalFile(f), whose, name: v.name" | no |
| t.03 | The New Request form lists and submits their paper under the cleaned name. | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | fe:clavia/intake/RequestForm.tsx "...files.map((f): SubmitPaper => ({ file: toLegalFile(f), whose: 'theirs', name: f.name }))," | no |

## 5. Bug class
Code error: the book is right. The uploader hands back a cleaned name; the Repository already names its files from the
picked File (toImportFile + pickedFor). A new helper next to pickedFor, namedAsPicked, renames each uploaded row to its
picked File's name; Upload a document, Upload a New Version and the New Request form use it before toLegalFile, so the
document, the toasts and the form's file list all show the name as picked. The stored source and url stay as the uploader gave them.
