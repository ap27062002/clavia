---
id: chg.2026-11-19.legal-repository-document-certificate
kind: change
title: A Clavia document keeps its envelope's certificate of completion, and the details page's Download offers it
slice: slice.legal-repository-document-certificate
status: open
skill_version: git:746d10f06 files:882d9a07
---

# A Clavia document keeps its envelope's certificate of completion, and the details page's Download offers it

## 1. Why
Atlas LB-926 asks that a document signed through Clavia keep its envelope's DocuSign certificate of completion, that Get say whether it has one, and that the details page's Download offer "Download document" and "Download certificate" for it. The book already holds every row (chg.2026-11-19.repository-clavia-request-and-certificate, agreed in dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate); this note adds none and lists the rows the slice builds, their text unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.f.certificate | changed | part-6-vault/legal-repository-document/00-about.md | meaning changed: one copy per document of an envelope, and a delete or erase takes it for good (decided by the person, no longer `ours: yes`); the code must follow it (a new stored file, kept from landing; a delete or erase takes it, see o.01); why: request, d.02, d.06; decided: dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands: from the release on, even if the other document of its envelope has none; decided: dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document: one copy per document, so deleting one leaves the other's certificate; decided: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate: yes, the certificate goes with the document for good |
| legal-repository-document.r.the-read-says-what-the-request-is | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it for its certificate part (whether the document has a certificate); the request part is built by slice.legal-repository-document-request; why: request, d.03 |
| legal-repository-document.r.every-call-is-checked-at-the-server | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it for the certificate download (anyone who can open the document, and no one else); why: request, d.05 |
| legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate | changed | part-6-vault/legal-repository-document/add.md | text changed: the certificate and the signed copy are copied in without ever sitting on an open link; the code must follow it for its certificate and signed-copy part; the request part is built by slice.legal-repository-document-request; why: request, d.01; decided: dec.2026-11-19.legal-repository-document-certificate-copy-link: never on an open link, for the certificate and the signed copy alike |
| legal-repository-document.download.r.download-offers-the-certificate | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it; why: request, d.04 |
| legal-repository-document.download.r.download-without-a-certificate-is-direct | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it (true today, t.07; must stay true beside the menu); why: request |
| legal-repository-document.download.x.birch-labs-certificate | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it; why: request, d.04 |
| legal-repository-document.download.t.certificate-file | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it (not Intake's own name pattern, h.03); why: request, t.08 |
| legal-repository-import.x.an-envelope-with-two-documents | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it for its certificate lines; the request lines are built by slice.legal-repository-document-request; why: request, d.01 |
| screen.repository-details.download | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, d.04 |
| screen.repository-details.download-document | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, d.04 |
| screen.repository-details.download-certificate | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, d.04 |
| legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | changed | part-6-vault/legal-repository-document/delete.md | text changed: the delete takes a Clavia document's certificate too, for good, and the request keeps its own copy; the code must follow it; why: o.01; decided: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate: yes, the certificate goes with the document for good |
| legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | changed | part-6-vault/legal-repository-document/erase-after-retention.md | text changed: the retention erase takes a Clavia document's certificate too, for good, and the request keeps its own copy; the code must follow it; why: o.01; decided: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate: yes, the certificate goes with the document for good |
| legal-repository-document.keep.seven-years-after-expiry | changed | part-6-vault/legal-repository-document/00-about.md | text changed: both erases take a Clavia document's certificate too, and the request keeps its own copy; decided: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate: yes, the certificate goes with the document for good |
| legal-repository-import.l.document | changed | part-6-vault/legal-repository-import/00-about.md | decided: dec.2026-11-19.legal-repository-document-delete-erases-the-certificate: yes, the certificate goes with the document for good |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.legal-repository-document-certificate
why: Atlas LB-926: a Clavia document keeps its envelope's certificate, and the details page's Download offers it
decisions: [dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands, dec.2026-11-19.legal-repository-document-certificate-copy-link, dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document, dec.2026-11-19.legal-repository-document-delete-erases-the-certificate]
added: []
changed: [legal-repository-document.f.certificate, legal-repository-document.r.the-read-says-what-the-request-is, legal-repository-document.r.every-call-is-checked-at-the-server, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate, legal-repository-document.download.r.download-offers-the-certificate, legal-repository-document.download.r.download-without-a-certificate-is-direct, legal-repository-document.download.x.birch-labs-certificate, legal-repository-document.download.t.certificate-file, legal-repository-import.x.an-envelope-with-two-documents, screen.repository-details.download, screen.repository-details.download-document, screen.repository-details.download-certificate, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-document.keep.seven-years-after-expiry, legal-repository-import.l.document]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.f.certificate | Certificate of completion | `certificate` | text | no | yes | n/a: a handle into the file store, as legal-repository-document.f.file | the envelope's DocuSign certificate of completion, a file kept beside the signed copy, stored when a Clavia document lands; empty for every other source and for a Clavia document that landed before the release (the certificate is stored only when a document lands; no backfill, dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands), so a document that lands after the release takes it even when a sibling from its envelope has none. Marked personal: it names the signers, their emails and IPs. Each document of an envelope stores its own copy of the envelope's one certificate, so deleting or erasing one leaves the other's (dec.2026-11-19.legal-repository-document-certificate-one-copy-per-document). A delete or the retention erase takes it with the document, for good; the Intake request keeps its own copy (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate) | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands." · pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Marked personal: it names the signers, their emails and IPs." · pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy." · pm:answers.md "2: A. One copy per document. DocuSign gives one certificate per envelope, so an envelope with two documents stores the same certificate on each. Deleting one leaves the other's." |

### part-6-vault/legal-repository-document/00-about.md, 12. Keep and erase rule

| id | rule | duty | source |
|---|---|---|---|
| legal-repository-document.keep.seven-years-after-expiry | A document, its custom fields, its stored file and a Clavia document's certificate of completion are kept for 7 years after the document expires, for now (dec.2026-11-12.documents-are-kept-seven-years-after-expiry), and the person may later change the length or make it a setting. Two things erase them: a Legal user's delete, for good once the Undo message is off screen (legal-repository-document.delete, dec.2026-11-12.a-deleted-document-is-gone-for-good), and the retention erase once legal-repository-document.c.past-retention holds (legal-repository-document.erase-after-retention). The file is personal (it carries signers' names and signatures), so both erases take it; both take a Clavia document's certificate too, for good, and the Intake request keeps its own copy (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate). When the 7 years start is legal-repository-document.c.past-retention; where the file sits is q.legal-repository-document-where-files-are-stored | n/a: no duty in goals-duties-cost.md names the Repository yet; the 7-year keep is decided here | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" · pm:request-2026-11-12-repository.md "Is a deleted document gone for good once the Undo message disappears?" · pm:request-2026-11-12-repository.md "Yes" · pm:answers.md "1: A. The certificate goes with the document for good, on delete and on the 7-year erase. The Intake request keeps its own copy." |

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-read-says-what-the-request-is · A document's read says its request's number, whether it still exists and whether the reader may open it
**When** a person opens a Clavia document, **the system shall** return with the document its request's number, whether the request still exists (a deleted request takes its Repository documents with it, legal-request.delete.r.also-deletes-the-repository-copy), whether that person may open it, and whether the document has a certificate, so the page draws the Request field and the Download button without asking again.

#### legal-repository-document.r.every-call-is-checked-at-the-server · Every Repository read and write checks the role at the server
**The system shall** check at the server, on every read and write of a document, a custom field or an import, that the caller is on the Legal side (holds the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds`; an empty or unreadable setting refuses) and, for a document, may see it at the level the call needs (legal-repository-document.r.access-by-source-and-share, legal-repository-document.r.viewer-and-editor), and not only by hiding the Repository from the rail or a control from the page.

### part-6-vault/legal-repository-document/add.md, 2. Rules

#### legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate · A Clavia document takes its request and the envelope's certificate when it lands
**When** a Clavia import is added as a document, **the system shall** store on the document the request it came from (legal-repository-document.f.request) and the envelope's certificate of completion as a separate file (legal-repository-document.f.certificate), once, and shall copy the certificate and the signed copy into the Repository's store without either ever sitting on a link anyone can open; no document of another source holds either.

### part-6-vault/legal-repository-document/delete.md, 2. Rules

#### legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file · A delete takes the document's custom fields, its import and its stored file with it
**When** a document is deleted, **the system shall** delete the document row with the list of custom fields it holds, the import it came from, its stored file and, for a Clavia document, its certificate of completion, together and for good, so nothing of the document is left to open, find, list or download; the Intake request keeps its own copy of the certificate.

### part-6-vault/legal-repository-document/erase-after-retention.md, 2. Rules

#### legal-repository-document.erase-after-retention.r.erases-what-is-past-retention · Each run erases every document past retention, with its fields, import and file
**When** the retention timer runs, **the system shall** erase every document for which legal-repository-document.c.past-retention holds at that moment, however many there are, and with each one its custom fields, its import, its stored file and, for a Clavia document, its certificate of completion, for good; the Intake request keeps its own copy of the certificate.

### part-6-vault/legal-repository-document/download.md, 2. Rules

#### legal-repository-document.download.r.download-offers-the-certificate · On a document with a certificate, the pane's Download offers the document or its certificate
**While** a document has a certificate of completion, **when** a person who can open it presses Download in the document pane, **the system shall** offer "Download document" and "Download certificate"; Download document gives the stored file as legal-repository-document.download.r.the-stored-file-under-the-documents-name says, and Download certificate saves the certificate as a PDF named "<Document name> – Certificate of completion". Anyone who can open the document, a Viewer or an Editor, may download its certificate.

#### legal-repository-document.download.r.download-without-a-certificate-is-direct · On a document with no certificate, Download downloads at once
**While** a document has no certificate of completion, **when** a person presses Download in the document pane, **the system shall** download the document at once, with no menu.

### part-6-vault/legal-repository-document/download.md, 3. Examples

```example
id: legal-repository-document.download.x.birch-labs-certificate
rules: [legal-repository-document.download.r.download-offers-the-certificate]
case: happy path
states: [legal-repository-document.s.active]
given:
  - "Birch Labs DPA" came from RQ-1042 and holds the envelope's certificate; Ravi is its Viewer
when: Ravi presses Download in the document pane, then Download certificate
then:
  - a menu offers "Download document" and "Download certificate"
  - a PDF named "Birch Labs DPA – Certificate of completion" is saved
  - read back: the row menu's Download on the same document saves only "Birch Labs DPA.pdf", with no menu
proof: none
```

### part-6-vault/legal-repository-document/download.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download.t.certificate-file | screen.repository-details.download-certificate | <Document name> – Certificate of completion, saved as a PDF | the envelope's certificate of completion is saved under that name | legal-repository-document.download.r.download-offers-the-certificate | n/a: no code yet |

### part-6-vault/legal-repository-import/00-about.md, 9. Always-true rules

```example
id: legal-repository-import.x.an-envelope-with-two-documents
rules: [legal-repository-import.r.one-import-per-signed-document, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate]
case: outside
states: [legal-repository-import.s.in-process]
given:
  - an Intake request sent "Mutual NDA" and "DPA" for signature in one envelope
when: the last signer signs, and Clavia learns the envelope is completed
then:
  - two imports come in, "Mutual NDA" and "DPA", each Source Clavia
  - each document they become holds the request as its request, and the envelope's certificate of completion as a separate file
  - read back: opening the DPA shows the request's number in Request, above Source, and its Download offers Download certificate
proof: none
```

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.download | Download | ours: the document pane's header, before ×; while the document has a certificate it opens a menu of screen.repository-details.download-document and screen.repository-details.download-certificate | legal-repository-document.download | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads the file (12.1)." · pm:request-2026-11-19-repository-clavia-request-and-certificate.md "opens a menu with screen.repository-details.download-document and screen.repository-details.download-certificate while the document has a certificate; otherwise legal-repository-document.download" |
| screen.repository-details.download-document | Download document | ours: the Download menu, first, only while the document has a certificate | legal-repository-document.download | actor.lawyer, actor.legal-admin, anyone who can open the document | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Add the two menu items." |
| screen.repository-details.download-certificate | Download certificate | ours: the Download menu, second, only while the document has a certificate | legal-repository-document.download | actor.lawyer, actor.legal-admin, anyone who can open the document, Viewer or Editor | pm:request-2026-11-19-repository-clavia-request-and-certificate.md "anyone who can open the document (Viewer or Editor) may download its certificate." |
