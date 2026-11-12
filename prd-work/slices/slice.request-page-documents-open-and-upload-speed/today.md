---
slice: slice.request-page-documents-open-and-upload-speed
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-documents-open-and-upload-speed
made_at: 2026-11-12T11:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: an upload reads the documents three times, and opening a document waits for the whole Word file

Read on origin/main (98aad0aa). After an upload the open editor's sync reports each round that took the upload's
own words, and each report re-reads the documents; with the page's own read after the work that is three runs of
`Legal Intake | List Documents (gated)` per upload. Opening a document in the editor waits for the doc, its outline
and the whole .docx fetched and drawn off screen only to copy its look, every time, with nothing kept.

## 1. The ask
> The page reads the document list 3 times after each upload. -> can we reduce the frequency ?
> Fetch a .docx's words when its Word preview fails.

(Naman Kumar on LB-580, 12 Nov 2026, after the backend half of LB-580 shipped on QA.) LB-580 point 3 and LB-581
point 4: "After changing to v2, the document preview takes a lot of time to open in the right side."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.others-saved-words-reach-the-page.upload-echo-rereads | rule-differs | legal-document.edit-in-place.r.others-saved-words-reach-the-page | 3 document reads per upload |
| rule-differs:legal-document.edit-in-place.r.the-page-follows-the-files-layout.waits-for-the-file | rule-differs | legal-document.edit-in-place.r.the-page-follows-the-files-layout | the page waits for the whole .docx on every open |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | part-4-requests/legal-document/edit-in-place.md | reads | the sync's report of someone else's change re-reads the document row | t.01 |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | part-4-requests/legal-document/edit-in-place.md | reads | the file's look the page is drawn in | t.02 |
| screen.request-page.live-doc | screens/part-4-requests.md | reads | the editor the look is drawn in | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | `onRemoteChange` re-reads the documents; the upload's own closing `refresh` |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | `reload` awaits the doc, its outline and `readDocxLook` together; the sync calls `remoteChange` |
| fe:clavia/intake/docxRuns.ts | n/a | n/a | yes | `readDocxLook` fetches the whole .docx and draws it off screen, nothing kept |
| fe:data/intakeActions.ts | n/a | n/a | yes | `useDocApi` only lets the app's own `/api/doc/` paths through |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each sync round that takes the upload's own words re-reads the documents, so one upload reads them three times. | legal-document.edit-in-place.r.others-saved-words-reach-the-page | fe:clavia/intake/RequestPage.tsx "onRemoteChange={() => refresh(ENTITY.legalDocument)}" | no: slow, not wrong |
| t.02 | The editor is drawn only once the whole .docx has been fetched and drawn off screen; nothing is kept between opens. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/intake/LiveDocEditor.tsx "docx.current ? readDocxLook(docx.current)" | no: slow, not wrong |
| t.03 | When a .docx version's Word preview fails, the page draws the words the documents list sent; once the list stops sending them (LB-580 backend), it says "Download it to read it". | (none) | fe:clavia/intake/RequestPage.tsx "This version is the file" | book says nothing |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored | 0 |
| used-by | grep `onRemoteChange`, `readDocxLook`, `refresh(ENTITY.legalDocument` in app/src | 3 |
| history | none | 0 |
| timer | the editor's sync round (`SYNC_EVERY_MS`) | 1 |
| shared-code | `useDocApi` path rule, shared by every Doc API caller | 1 |

## 6. Book silent
t.03: no book row says what the page shows when a .docx version's Word preview cannot be drawn. Written to
prd-work/findings.md; the fix keeps the behaviour the page had (its words), read when the preview fails.
