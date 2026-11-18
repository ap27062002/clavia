---
who: Hitansh Chandra
date: 2026-11-19
---

Hitansh Chandra's brief, 19 Nov 2026, word for word (the file ~/Downloads/repository-prd-update-brief.md, sent with "please read, ask questions and then update prd"):

# PRD update: Clavia documents link their request and keep their certificate

Repository: `~/legal-brain/prd`. Follow the book's own process:
- rules in `#### id · title` + EARS + rule block
- decisions in `decisions/`
- open changes in `changes/open/`
- screens in `screens/part-6-vault.md`
- a CHANGES.md line

**Behaviour only:** no pixel sizes, colours or font sizes.

**Source:** Hitansh Chandra's answers in chat on 19 Nov 2026.

---

## A. New decision

Add `decisions/dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate.md`.

- **Partly replaces** `dec.2026-11-12.one-repository-document-per-signed-document`:
  - **Kept:** one Repository document per document in the envelope, named as the request's document, and the main file is DocuSign's signed copy without the certificate page.
  - **Changed:**
    - (1) the document keeps a link to its Intake request;
    - (2) the envelope's certificate of completion is also kept with the document, as a separate file that can be downloaded.
- door: one-way (stored data shape)
- decided_by: Hitansh Chandra
- date: 2026-11-19
- Point the 12 Nov decision at the new one. Its `may_change_if` already anticipates this.

---

## B. Request field on Clavia documents

1. **New field:** `legal-repository-document.f.request`, label "Request", stored as the Intake request's id.
   - Filled only when Source is Clavia, set once when the document lands, never edited by hand.
   - Not filled for documents that landed before this change: no backfill.
   - Add the link `legal-repository-document.l.request` to legal-request.
2. **Change `legal-repository-import.r.one-import-per-signed-document`** (legal-repository-import/00-about.md, ~line 315):
   - Title: "...with no link to its request" → "...linked to its request".
   - EARS: "and keeping no link to the request" → "and keeping the request it came from, and the envelope's certificate of completion beside it".
3. **Replace the old wording where it appears:**
   - `legal-repository-import/add-signed-in-clavia.md` line 34: "with no link to the request".
   - Example line 187: "neither import, nor the documents they become, names RQ-1042" → "each document holds RQ-1042 as its request".
   - `feature-repository-add.md`, `feat.repository-add.scope.signed-in-clavia`: "with no link to the request".
   - `legal-repository-document.f.envelope-id` note: "The document keeps no link to its Intake request".
   - `proofs.md`, `proof.repository-clavia-an-envelope-of-two-lands-once`:
     - drop "none holding RQ <tag>'s id", "neither document holds RQ <tag>'s id" and "or the request's id";
     - add "each document holds RQ <tag> as its request".
4. **New rules** (legal-repository-document):
   - **r.a-clavia-document-shows-its-request:** **While** a document's Source is Clavia, **the system shall** show a Request field in Document Fields, directly above Source, reading the request's number (e.g. RQ-1042) as a link that opens the request in Intake.
   - **r.a-deleted-request-reads-deleted:** **While** a Clavia document's request has been deleted, **the system shall** show "Request deleted" in the Request field, not as a link.
   - **r.no-access-to-the-request-shows-a-message:** **When** a person who cannot open the request presses the Request link, **the system shall** stay on the document page, show "You don't have access to <request number>.", and open nothing.
   - **r.an-older-clavia-document-has-no-request:** **While** a Clavia document landed before its request was stored, **the system shall** show "—" in the Request field.
   - **Examples:**
     - Birch Labs DPA from RQ-1042 shows RQ-1042.
     - After RQ-1042 is deleted, the field reads "Request deleted".
     - Ravi, who is not on RQ-1042, presses the link and sees the message.
     - An older Clavia document shows "—".
5. **Screens:**
   - Add `screen.repository-details.request`:
     - words: "Request: the request's number with a clip; 'Request deleted'; or —"
     - where: Document Fields, the line above Source, Clavia documents only
     - action: opens the request, or shows the no-access message
   - Add the message `legal-repository-document.t.no-access-to-request`: "You don't have access to <request number>."
   - Renumber any "first / second / … line" mentions in Document Fields.
6. **Get:** returns the request's number, whether it still exists, and whether the reader can open it.

---

## C. Download certificate

1. **New field:** `legal-repository-document.f.certificate`, the envelope's DocuSign certificate of completion, a file kept beside the signed copy.
   - Clavia documents only, stored when the document lands.
   - No backfill.
   - Marked personal: it names the signers, their emails and IPs.
2. **Change** `legal-repository-import/00-about.md` ~lines 331–338 ("Without the certificate: DocuSign's signed copy only", and the certificate staying beside the request's own copy):
   - The main file is still the signed copy without the certificate page.
   - The certificate is now also kept with the Repository document.
   - The request keeps its own copy as before (legal-request.r.the-certificate-stays-beside-the-signed-copy).
3. **New rules:**
   - **r.download-offers-the-certificate:** **While** a document has a certificate, **when** a person who can open the document presses Download in the document pane, **the system shall** offer "Download document" and "Download certificate". Download certificate saves "<Document name> – Certificate of completion.pdf".
   - **r.download-without-a-certificate-is-direct:** **While** a document has no certificate, **when** a person presses Download, **the system shall** download the document at once.
   - **Who:** anyone who can open the document (Viewer or Editor) may download its certificate.
4. **Screens:**
   - Change `screen.repository-details.download` (the document pane's header, before ×) to: "opens a menu with screen.repository-details.download-document and screen.repository-details.download-certificate while the document has a certificate; otherwise legal-repository-document.download".
   - Add the two menu items.
5. **Proof** `proof.repository-clavia-an-envelope-of-two-lands-once`: keep "each document's file is DocuSign's signed copy with no certificate of completion page", and add "and each document holds the envelope's certificate as a separate file".

---

## D. Wrap up

- A CHANGES.md line for 2026-11-19 naming the new decision.
- An open change file in `changes/open/` for the backend work:
  - store the request id and the certificate when a document lands;
  - Get returns the request number, whether it exists, whether the reader can open it, and whether the document has a certificate.
- A PR as usual.


## Question cards in chat, 2026-11-19

Each card gives the question and its options as asked, then the answer word for word.

### The brief adds the certificate to the document pane's Download. What about the list row's ⋯ → Download, and a group's Download ZIP?

- Pane only (Recommended): The row menu and the group ZIP stay as today: the signed copy only. The certificate is downloaded from the details page.
- Row menu too: The row menu's Download also offers Download document / Download certificate for a Clavia document; the ZIP stays documents only.
- Row menu and ZIP: As above, and a group ZIP also holds each Clavia document's certificate beside it.

**Answer:** Pane only (Recommended)

### Pressing the Request link (e.g. RQ-1042) on a document: where does the request open?

- Same tab (Recommended): The app moves to the request in Intake; Back returns to the document.
- New tab: The request opens in a new browser tab; the document stays open.

**Answer:** New tab

### When an Intake request is deleted, what happens to the signed document it sent to the Repository?

- Repository copy stays (Recommended): Replaces the LB-781 rule: the Repository document is kept, with its file and certificate, and its Request field reads "Request deleted". The signed record survives the request.
- Deleted with request: Keep LB-781: deleting the request also deletes its Repository document. "Request deleted" then never shows, so that rule is dropped.

**Answer:** Deleted with request
