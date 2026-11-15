# Signed Document State — the design reference

`SignedDocumentState.html` is the PM's artifact "Signed Document State"
(claude.ai/artifact/DA8wwpaEh1Aaj7YA7n7PKU, 15 Nov 2026), exported as a standalone page.

It gives the four states the document panel shows once a document is signed, because what comes
back from signing is a PDF and the panel previews Word files:

1. **Signed and filed** — the end state: the seal, who signed and when, where the copy is filed,
   the file and the envelope, and Open in Repository / Download PDF.
2. **Filing** — the signed PDF has arrived but is not filed yet. Her words: "Uses the Working Card,
   never a blank preview" — the same card `src/working-card.js` draws everywhere else.
3. **Signed, not filed** — the Repository refused or timed out; the signed copy is safe on the
   request, with Try again and Download signed PDF.
4. **Viewing a draft** — a draft version picked after signing still previews, under a banner saying
   it is not the signed version, with Open in Word off.

The book carries this as legal-document.r.a-signed-document-shows-a-card-not-a-preview and
legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one.
