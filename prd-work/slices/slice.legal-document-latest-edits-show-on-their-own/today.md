---
slice: slice.legal-document-latest-edits-show-on-their-own
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-latest-edits-show
made_at: 2026-11-14T10:00:00Z
status: draft
slice_kind: feature
---

# Today: the latest edits in a request's document show only after a click

Read on origin/main at 6c7d6811 (PR #478, "The request's document is view only, drawn as Word draws it").

## 1. The ask
> the user should be able to see whatever change is being made in the doc inside the app

(Vinay Khatri, 2026-11-14.) Asked of Apoorva Ankit on Atlas LB-506 (q.legal-document-latest-edits-show-on-their-own);
her answer: pm:answers.md "show as soon as changes are done".

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.the-latest-edits-show-on-their-own | part-4-requests/legal-document/edit-in-place.md | adds | the PM's answer | t.01, t.02, t.03 |
| screen.request-page.version-docx-behind | screens/part-4-requests.md | changes | the line above the Word file | t.01, t.04 |
| screen.request-document-artifact.latest-edits-line | screens/part-4-requests.md | adds | the panel beside a chat draws the same view | t.05 |

## 3. What the code does today
| id | claim | quote |
|---|---|---|
| t.01 | Opening a version never makes a file; a Word file with the newer edits is made on a click only | fe:clavia/intake/versionDocx.ts "Nothing is made until `build` is called." |
| t.02 | The live doc's revision is read when the version opens, when the documents are read again and when this page writes to it; never on a timer | fe:clavia/intake/versionDocx.ts "readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))" |
| t.03 | A made file is kept per person, document, version and revision, in this tab | fe:clavia/intake/versionDocx.ts "return `${k.userId}:${k.documentId}:${k.position}:${k.revision}`" |
| t.04 | The line's button reads Show with latest edits, and Making the Word file… while it runs | fe:clavia/intake/VersionDocxView.tsx "{view.building ? 'Making the Word file…' : view.behind.action}" |
| t.05 | The panel beside a chat draws the same VersionDocxView, read again with the documents | fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "again={docRows}" |

## 4. Bug or feature
A feature: the book said "only on that click" (q.legal-document-view-only-docx-preview), and the PM changed it.
The book found this work: the PM's answer is recorded before the code.
