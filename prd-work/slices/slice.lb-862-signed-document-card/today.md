---
slice: slice.lb-862-signed-document-card
kind: today
from: pm-ask
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: hand-written with the PR, LB-862
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: feature
book_change: none (the book pages were already written and decided by PR #659, 15 Nov)
---

# Today: the document panel tries to draw a signed PDF as Word, and breaks

Read on origin/main. `legal-document.r.a-signed-document-shows-a-card-not-a-preview` and
`legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one` were written and
decided by book PR #659 (15 Nov), from the PM's design handoff
(`prototype/handoff/signed-state/SignedDocumentState.html`). Nobody had written code for either
rule (Atlas LB-862, e_91d5cf78939848f2bb316218).

## 1. The ask

Apoorva Ankit, Atlas LB-862: "The returned document from docusign is a pdf which breaks the
preview in the right, this pr handles that through a generic state
https://github.com/unify-apps/legal-brain/pull/659". Vinay Khatri then tested a draft build on
RQ-1338 and asked 4 questions; Apoorva answered 3 of them (full quotes in
`prd-work/pm/answers.md`'s `q.legal-document-where-the-certificate-sits-on-the-signed-card` row):

1. no extra "Signed" label or "The signed copy is kept on this request" line — follow the design
2. the signed copy is read as a PDF — Download keeps saying "Download PDF"
3. **unanswered** — can the panel find the Repository record a signed PDF was filed under, or does
   that need a stored filing state? Apoorva tagged Vinay back not understanding the question.
4. the certificate stays off the card, on the Repository record

## 2. Rows it touches

| id | page | role | why |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | part-4-requests/legal-document/00-about.md | changes | built, for the certain half (signed, who, when); the filed/filing/not-filed half stays open on q.legal-document-how-the-signed-card-finds-its-filing-state |
| legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one | part-4-requests/legal-document/00-about.md | changes | built: the draft still previews, Open in Word off, the old-version line says it is not the signed copy |
| legal-request.r.a-signed-document-stays-locked-for-good | part-4-requests/legal-request/00-about.md | reads | why Open in Word is off on every version of a signed document, not only the signed one |

## 3. Code read

| file | read | what it does here |
|---|---|---|
| fe:clavia/intake/VersionDocxView.tsx | yes | the one view both the request page and the chat-side document panel share (LB-512); where the broken preview happens |
| fe:clavia/intake/RequestPage.tsx | yes | the request page's document pane: the Word button, the old-version line, the VersionDocxView call |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | yes | the chat-side document panel: the same VersionDocxView, its own Word button |
| fe:clavia/intake/requestDocuments.ts | yes | shared between both panes; where `wordOffForSigned` and `showsSignedCard` are added |
| fe:clavia/intake/envelopeCard.ts | yes | `envelopeForDoc`, `signedVersion`: already read who signed a document and which version is the signed one; untouched, just called from a new place |
| fe:clavia/shared/docxView/DocxView.tsx | yes | `isDocxFailure`: a signed PDF handed to docx-preview fails as `not-docx`, which is the broken preview LB-862 reports |

## 4. What the code does now

| id | claim | source | agree |
|---|---|---|---|
| t.01 | The version on show, view only, is drawn by VersionDocxView; a signed PDF goes through DocxView's docx-preview the same as any other file | fe:clavia/intake/VersionDocxView.tsx "const choice = picked ?? docxChoice({ doc, ver, latest, withEdits })" | yes |
| t.02 | docx-preview cannot parse a PDF's bytes as a zip, so it fails `not-docx`: "This file isn't a Word document that can be shown." | fe:clavia/shared/docxView/DocxView.tsx "This file isn't a Word document that can be shown. Download it to open it." | yes |
| t.03 | Every version of a document is read only (`wordLabel` says "(read only)") once the document is out or signed, but Open in Word itself is never disabled | fe:clavia/intake/requestDocuments.ts "versionLocked(doc, indexOf(doc, v))" | yes |
| t.04 | `envelopeForDoc` and `signedVersion` already exist and give the data the card needs: who signed, when, through which provider, and that the newest version is the signed one | fe:clavia/intake/envelopeCard.ts "export const envelopeForDoc" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep for VersionDocxView in app/src: two JSX call sites (RequestPage.tsx, RequestDocumentArtifact.tsx), both read and updated | 2 |
| copy | grep for "kept on this request" and "is signed" in app/src: no existing card text to collide with — nobody had built one yet | 0 |
| shared-code | wordLabel, pdfComparison, NO_WORD_FOR_REDLINE are read by both document panes; the new wordOffForSigned and showsSignedCard are added beside them, same module | 2 |

### Found
| id | kind | from | to | what breaks |
|---|---|---|---|---|
| h.01 | shared-code | VersionDocxView's hook order | both callers | the signed check had to sit after every hook VersionDocxView always calls (useVersionDocx, three useState, one useEffect), not before, since a live envelope sync can flip a document to signed without this view remounting (its key names the version, not the signing state) |

## 6. Book and code disagree

None: both rules were `status: decided` with no code behind them (`ours: no-code-yet`). This PR
is the first code for either.

## 7. Already true?

Answer: no. Before this PR, opening a signed document's newest version showed the broken-preview
message with no card; a draft under a signed document could still be opened in Word.
