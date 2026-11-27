---
slice: slice.lb-925-repository-clavia-request
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb925
made_at: 2026-11-19T11:10:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-19.repository-clavia-request-and-certificate
skill_version: git:746d10f06 files:882d9a07
---

# Today: a Clavia document's Request line on the Repository details page

The code was read on branch feat/lb-925-clavia-request-field (PR #806). The backend was built by
Pranshu Lakhotia and is live on QA since 19 Nov 2026 (uacode PR #63763): object
legal_repository_document gained the field `request`; Legal Repository | Import v41 and Check v55
store it when a signed Clavia document lands; Legal Repository | Get v31 returns requestNumber,
requestExists and requestCanOpen on `document`, for Clavia documents only. Those versions are not
saved in `backend/entities/` on this branch: the highest saved exports are Import v13, Check v14 and
Get v8 (t.07).

## 1. The ask
> Atlas LB-925: Request line on a Clavia document's Repository details page.

The book change chg.2026-11-19.repository-clavia-request-and-certificate (decision
dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate, PM Hitansh Chandra)
wrote the rows first. This slice builds the Request part only; the certificate and its download are
another ticket's.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-repository-document.r.a-clavia-document-shows-its-request,
legal-repository-document.r.no-access-to-the-request-shows-a-message,
legal-repository-document.r.an-older-clavia-document-has-no-request,
legal-repository-document.r.the-read-says-what-the-request-is, legal-repository-document.f.request,
legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate | decisions/dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate.md | reads | the decision every seed rule names; decided by Hitansh Chandra | n/a: decided, not changed |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | thing of the seeds | n/a: no thing row changes |
| legal-repository-document.add | part-6-vault/legal-repository-document/add.md | reads | action of the add rule; the Import and Check automations run it | n/a: built by slice.lb-925-repository-clavia-landing |
| legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | part-6-vault/legal-repository-document/add.md | reads | seed; the request half is built on QA (Import v41, Check v55), the saved export is older; the rule as a whole (request and certificate together) is built by slice.lb-925-repository-clavia-landing, whose proof needs both halves | n/a: built by slice.lb-925-repository-clavia-landing |
| legal-repository-document.f.certificate | part-6-vault/legal-repository-document/00-about.md | not touched | named by the add rule; built by slice.lb-925-repository-clavia-landing (what a Clavia document stores when it lands, not cut yet) | n/a: not built here |
| legal-repository-document.f.request | part-6-vault/legal-repository-document/00-about.md | reads | seed; the stored field, set when a document lands; built by slice.lb-925-repository-clavia-landing (live on QA, object field `request`); this slice reads it through Get | t.05 |
| legal-repository-document.f.source | part-6-vault/legal-repository-document/00-about.md | reads | the Request line shows only when Source is Clavia | t.01, t.05 |
| legal-repository-document.r.a-clavia-document-shows-its-request | part-6-vault/legal-repository-document/00-about.md | changes | seed | t.01, t.02 |
| legal-repository-document.r.an-older-clavia-document-has-no-request | part-6-vault/legal-repository-document/00-about.md | changes | seed | t.04 |
| legal-repository-document.r.no-access-to-the-request-shows-a-message | part-6-vault/legal-repository-document/00-about.md | reads | seed; built on the page, but no rule makes the state reachable (F-2026-11-19-925101, o.01); its proof and any change are built by slice.lb-925-repository-request-no-access, cut once the PM answers | t.03, t.06 |
| legal-repository-document.r.the-read-says-what-the-request-is | part-6-vault/legal-repository-document/00-about.md | changes | seed | t.05, t.06, t.07 |
| legal-repository-import.x.an-envelope-with-two-documents | part-6-vault/legal-repository-import/00-about.md | reads | example of the add rule; each document holds its request and the certificate, so it is built by slice.lb-925-repository-clavia-landing with the rule | n/a: not built here |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | yes | the saved object export; it has no `request` field yet; built by slice.lb-925-repository-clavia-landing |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | yes | the import row, which already keeps `requestId` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | Legal Repository List; the Request is no list column, so not changed |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | yes | Legal Repository Get, saved export; sends no request fields (t.07) |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | yes | Legal Repository Update; no op for `request`: nobody edits it |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | yes | Legal Repository Delete; not changed by this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | Legal Repository Download; the certificate download is another ticket's |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | yes | Legal Repository Import, saved export; keeps the request id on the import row only; built by slice.lb-925-repository-clavia-landing |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | yes | Legal Repository Check, saved export; passes the import's requestId on |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | yes | Legal Repository Timer; reads no request field |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: `requestOf` and `documentOf` read Get's request fields (t.05, t.06) |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: `RequestLink` and the Request Row above Source (t.01 to t.04) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The details page draws a Request row only for a Clavia document, directly above the Source row. | legal-repository-document.r.a-clavia-document-shows-its-request | fe:clavia/repository/RepositoryDocumentPage.tsx "{d.source === 'clavia' && (" | yes |
| t.02 | When the reader may open the request, Request is the number with a clip, as a link to the request in Intake that opens in a new tab. | legal-repository-document.r.a-clavia-document-shows-its-request | fe:clavia/repository/RepositoryDocumentPage.tsx "href={`/intake/${encodeURIComponent(number)}`} target=\"_blank\"" | yes |
| t.03 | When the reader may not open it, the number looks the same, but a press shows "You don't have access to <number>." and opens nothing. | legal-repository-document.r.no-access-to-the-request-shows-a-message | fe:clavia/repository/RepositoryDocumentPage.tsx "toast.error(`You don't have access to ${number}.`)" | yes |
| t.04 | With no number (a document that landed before 19 Nov), or a request Get says is gone, Request reads "—" with no link. | legal-repository-document.r.an-older-clavia-document-has-no-request | fe:clavia/repository/RepositoryDocumentPage.tsx "return <span className=\"rqv-none\">{BLANK}</span>" | yes |
| t.05 | The page reads the request number from Get's `document` only when its source is Clavia; anything sent for another source is dropped. | legal-repository-document.r.the-read-says-what-the-request-is | fe:data/repository.ts "str(d.source) === 'clavia' ? str(d.requestNumber).trim() : ''" | yes |
| t.06 | The page treats the request as openable only when Get says it exists and the reader may open it; a missing value reads as no. | legal-repository-document.r.the-read-says-what-the-request-is | fe:data/repository.ts "requestCanOpen: requestExists && d.requestCanOpen === true" | yes |
| t.07 | The saved Get export (v8) sends no requestNumber, requestExists or requestCanOpen; the document's fields end at its source label and file. The live Get v31 on QA sends them (uacode PR #63763), but its export is not saved here. | legal-repository-document.r.the-read-says-what-the-request-is | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "sourceLabel: SOURCES[str(d.source)] ?: ''" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for legal-repository-document and legal-request; touched.json lists none; grep for `request` inside JSON fields of the document object | 0 |
| used-by | grep app/src for callers of `RequestLink` and `requestOf`; only RepositoryDocumentPage.tsx and documentOf use them | 0 |
| history | grep the saved Import, Check and Get exports for an Activity row about the request; none writes one | 0 |
| timer | read Legal Repository Timer v7; it reads end dates and retention, never the request | 0 |
| shared-code | `RequestLink` is used once; `requestOf` only by `documentOf`; Get is shared by the details page alone | 0 |
| copy | grep for a copy or clone of a Repository document; none exists, and a duplicate import is refused by the envelope key | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None found. The link from a document to its request (legal-repository-document.l.request) is a
table link, and a request delete taking the document with it is legal-request.delete.r.also-deletes-the-repository-copy,
which is not built on QA and is out of this slice (o.02).

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | legal-repository-document.r.the-read-says-what-the-request-is | Get returns the request's number, whether it exists and whether the reader may open it | the saved export (v8) returns none of them; the live v31 does | wrong-fact |
d.01 is the saved export lagging the live backend: the book is right. The saved Import (v13), Check (v14) and object (v3) exports lag the same way; they belong to slice.lb-925-repository-clavia-landing. The code to follow it
is built on QA; saving its exports in `backend/entities/` is a task (tasks.md), not a book change.

## 7. Already true?
Answer: part
- The page is built and follows the book: t.01 to t.06.
- The backend is built and live on QA, but its exports are not saved on this branch: t.07.
- The no-access state (t.03) is built, but no rule of the book makes it reachable (o.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Can a person who opens a Repository document be refused its request? No rule makes that happen today (finding F-2026-11-19-925101), so the no-access message may never show. Open, for the PM. | no | t.03 |
| o.02 | A request delete does not yet take its Repository documents on QA (legal-request.delete.r.also-deletes-the-repository-copy): Legal Intake Delete Request has no Repository step. Out of this slice, a separate gap. | no | t.04 |
