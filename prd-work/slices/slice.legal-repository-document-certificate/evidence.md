---
slice: slice.legal-repository-document-certificate
kind: evidence
ticket: LB-926
date: 2026-11-20
---

# Evidence: LB-926, the details pane's Download offers the certificate

Run on 2026-11-20 against QA (qa.unifyapps.com, backend by Pranshu Lakhotia: Get v31 answers
`hasCertificate`, Download v27 takes `what`), from the branch's own dev server
(`API_PROXY_TARGET=https://qa.unifyapps.com`, http://localhost:5226), signed in as a Legal user in
Chrome. File saves were caught in the page (no file was written to the machine).

## Book rows

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-download-offers-the-certificate | /repository/e_6afee884d0326027f794c947 | the row's setup: Birch Labs DPA <tag> from a fresh signed envelope, a Viewer-only actor, byte-for-byte saves and the group .zip | not run as written: its setup needs a fresh DocuSign envelope signed by test signers and a second (Viewer) user; and QA's file store answers 503 through the local dev proxy, so no saved file's bytes can be read here | POST /api/workflow/execute/node 200 | blocked | none |
| proof.repository-details-download-without-a-certificate-is-direct | /repository/e_6afa1b6c557699707ffc7d61 | Orbit SOW <tag>.docx uploaded by the run, Kestrel DPA <tag> as old data, byte-for-byte saves | not run as written: the run made no <tag> documents on QA; QA's file store answers 503 through the local dev proxy, so no saved file's bytes can be read here | POST /api/workflow/execute/node 200 | blocked | none |
| proof.repository-details-refused-certificate-download-says-why | - | a certificate cleared in the store while the menu is open; a document deleted while open | not run: needs a write straight to QA's store and a delete of a document the run made | - | blocked | none |

## State table

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | a document with no hasCertificate in Get's answer (landed before the release) | Dummy_SOW_Redlined (Clavia, last updated 16 Nov 2026) | Random+Sample+Data+Summary (Clavia, landed 19 Nov 2026) | first: Download has no aria-haspopup, one press, no menu, "Downloading Dummy_SOW_Redlined.pdf"; second: aria-haspopup="menu", menu "Download document", "Download certificate" | pass |
| selector | the list's Source filter, which picks which documents the page can be opened on | clavia | device-upload | clavia: a certificate document shows the menu; device-upload (QA LB906 ZRWKPF A2 3): no menu, "Downloading QA LB906 ZRWKPF A2 3.pdf" | pass |

## Smoke runs in the browser (not book rows)

| what | address | seen | result |
|---|---|---|---|
| Clavia document with a certificate: Download opens the menu | /repository/e_6afee884d0326027f794c947 | aria-haspopup="menu"; items "Download document", "Download certificate", in that order | pass |
| Download certificate | same | toast "Downloading Random+Sample+Data+Summary – Certificate of completion.pdf"; the menu closed; the file link is a different file from the document's | pass |
| Download document | same | the document's own file link; same 503 from the file store as the certificate | pass (menu), file bytes not read |
| older Clavia document | /repository/e_6afa1b6c557699707ffc7d61 | no aria-haspopup; one press, no menu, "Downloading Dummy_SOW_Redlined.pdf" | pass |
| uploaded document | /repository/e_6affea065c8d145c95cd1ff7 | Source Device upload; no aria-haspopup; one press, no menu, "Downloading QA LB906 ZRWKPF A2 3.pdf" | pass |
| row menu of the certificate document | /repository?source=clavia | items "View details", "Share", "Download", "Delete": no certificate item | pass |
| file store through the local dev proxy | any | GET /api/file/download/... 503 for the document, its preview and the certificate alike; saveFromUrl falls back to a new tab, as before this change | environment, not this change |
