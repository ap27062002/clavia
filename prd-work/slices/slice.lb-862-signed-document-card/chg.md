---
id: chg.2026-11-16.lb-862-signed-document-card
kind: change
title: The signed version shows a card, not a broken preview; a draft under it keeps Open in Word off
slice: slice.lb-862-signed-document-card
status: open
---

# The signed version shows a card, not a broken preview; a draft under it keeps Open in Word off

## 1. Why

Atlas LB-862 (e_91d5cf78939848f2bb316218): the book already decided
`legal-document.r.a-signed-document-shows-a-card-not-a-preview` and
`legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one` (PR #659, 15 Nov);
nobody had written the code. This PR builds the certain half of the first rule (the version on
show is signed, who signed it and when, with Download PDF) and all of the second (Open in Word off
on any version of a signed document, the old-version line says it is not the signed copy). The
design's filed / filing / not filed states and Open in Repository waited on
q.legal-document-how-the-signed-card-finds-its-filing-state, which Apoorva Ankit first did not
understand ("ye nhi smjha @vinay_khatri"). Asked again by Sujal Aggarwal, Apoorva answered "should
open that in repository" (16 Nov), and they are built by the lookup
(dec.2026-11-17.the-signed-card-looks-up-its-filing): the read-only automation
`Legal Repository | Filing`, asked with the DocuSign envelope id, so no stored data changes.

The fix is in `app/`, both document panes, and one read-only backend automation (`Legal Repository | Filing`): `fe:clavia/intake/VersionDocxView.tsx`,
`fe:clavia/intake/SignedDocumentCard.tsx` (new), `fe:clavia/intake/requestDocuments.ts`,
`fe:clavia/intake/RequestPage.tsx`, `fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx`,
`fe:clavia/clavia.css`, `fe:data/repositoryFiling.ts` (new).

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | changed | part-4-requests/legal-document/00-about.md | a note added, saying what LB-862 built (the three filing states, Open in Repository, Download PDF) and what is not built yet; the rule's own text is unchanged, the PM already decided it |
| legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one | unchanged | part-4-requests/legal-document/00-about.md | built as decided; no book text change needed |
| q.legal-document-where-the-certificate-sits-on-the-signed-card | changed | part-4-requests/legal-document/00-about.md | open to answered: Apoorva Ankit's LB-862 reply, "repository record" |
| q.legal-document-how-the-signed-card-finds-its-filing-state | added | part-4-requests/legal-document/00-about.md | the LB-862 filing question, added and answered: Apoorva Ankit, "should open that in repository" (16 Nov); the lookup is dec.2026-11-17.the-signed-card-looks-up-its-filing |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-862-signed-document-card
why: LB-862 — the document panel broke on a signed PDF, and nobody had written either decided rule's code yet
decisions: [dec.2026-11-17.the-signed-card-looks-up-its-filing]
added: []
changed: [legal-document.r.a-signed-document-shows-a-card-not-a-preview, q.legal-document-where-the-certificate-sits-on-the-signed-card]
removed: []
```

No stored data changes: `legal_document.signing`, `versions[].locked` and the envelope's own
fields (`envelopeCard.ts`) already carried everything the card and the Word-button fix read.
