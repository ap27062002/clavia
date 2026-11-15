---
who: Apoorva Ankit
date: 2026-11-15
kind: request
part: part-4-requests
source: said in chat with the artifact "Signed Document State" (claude.ai/artifact/DA8wwpaEh1Aaj7YA7n7PKU)
---

# Request: what the document panel shows once a document is signed

The PM's words, as given:

after a document is signed it comes back as a signed pdf and since in preview we have a docx previewer the right preview breaks so this artifact right screen shows a generic state as in this artifact move into proto and prd

## The plain reading

The document panel previews Word files. A signed document comes back from DocuSign as a **PDF**, so
there is nothing for the previewer to draw and it breaks. Instead of a broken or empty preview the
panel shows a card: the document is signed, here is who signed it, and here is where the final copy
now lives. The card is the same whatever the signing service and whatever the document.

Her artifact gives four states, each with its own words:

1. **Signed and filed** — the end state. DocuSign has returned the signed PDF and Clavia has filed
   it in the Repository. A green seal, "Signed by everyone through DocuSign on 15 Nov. The final
   copy is in the Repository, filed under Northwind Ltd.", the facts (where it is filed, the file
   and its pages, the envelope id), and two controls: Open in Repository, Download PDF.
2. **Filing** — the signed PDF has arrived but is not filed yet. Her artifact says plainly: "Uses
   the Working Card, never a blank preview" — the same card every other wait in the app uses, with
   its steps: received the signed copy, checking every signature, filing it in the Repository,
   linking it to the request.
3. **Signed, not filed** — everyone signed, but the Repository refused the file or timed out. A red
   seal, "Everyone has signed and the signed copy is safe on this request. It couldn't be filed in
   the Repository.", the reason, and two controls: Try again, Download signed PDF.
4. **Viewing a draft** — somebody picks a draft version from the picker after signing. The Word
   preview does show, under a banner saying it is not the signed version: "This is draft v1, not the signed version. The signed copy is
   in the Repository.", with Open signed copy beside it. **Open in Word is off**, with the reason
   "Signed documents can't be edited".

## What it rests on that the book already has

- A signed document is locked for ever (legal-request.r.a-signed-document-stays-locked-for-good),
  which is why Open in Word is off on the draft too.
- The signed copy is filed in the Repository by the import the book already writes
  (legal-repository-import.add-signed-in-clavia).
- The certificate of completion sits beside the signed copy
  (legal-request.r.the-certificate-stays-beside-the-signed-copy).

## What she did not say

- **Where the certificate is on this card.** The book keeps DocuSign's certificate of completion
  beside the signed copy and lets anyone who can see the request download it; her card offers
  Download PDF and Open in Repository and names no certificate. Whether it belongs on the card, on
  the Repository record, or in the ⋯ menu she did not say. Asked as
  q.legal-document-where-the-certificate-sits-on-the-signed-card.
- **Whether "Signed, not filed" is a state the store holds** or something the panel works out when
  it looks for a Repository record and finds none. The plain reading is the second — nothing in the
  book stores a filing state — but she did not say, and it decides whether Try again is a retry of
  the import or a fresh call.
- **What Try again does when it keeps failing**, and whether anybody is told. Nothing is written.
- **A document signed outside DocuSign.** Her card is written for any signing service — "The same
  card works for any signing service and any document type" — but Part 1 has DocuSign alone, so
  nothing else is written here.
