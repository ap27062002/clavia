---
id: dec.2026-11-20.a-refused-certificate-download-says-why
kind: decision
title: A refused Download certificate shows the server's reason, saves nothing and reads the document again; a certificate download says "Downloading <Document name> – Certificate of completion.pdf"
status: agreed
---

# A refused Download certificate shows the server's reason, saves nothing and reads the document again; a certificate download says "Downloading <Document name> – Certificate of completion.pdf"

## 1. Question
The document pane offers Download certificate while the document holds a certificate of completion
(legal-repository-document.download.r.download-offers-the-certificate). The book says nothing of
two things: what the pane does when the server refuses that download, because the document no longer
holds a certificate (it was taken away while the pane was open) or is gone; and what message shows
while the certificate is saved. The code review of LB-926 found both missing (hp.certificate-file-gone-behind-the-menu
named the first in slice.legal-repository-document-certificate).

## 2. Choice

```decision
id: dec.2026-11-20.a-refused-certificate-download-says-why
slice: slice.legal-repository-document-certificate
question: When the server refuses Download certificate, what does the pane do, and what message shows while a certificate is saved?
options: [show the server's reason ("This document has no certificate of completion." or "This document was deleted."), save nothing and read the document again so Download matches what it holds; while saving, show "Downloading <Document name> – Certificate of completion.pdf" | show a general "Download failed" and keep the menu as it is; save the certificate with no message]
chosen: show the server's reason ("This document has no certificate of completion." or "This document was deleted."), save nothing and read the document again so Download matches what it holds; while saving, show "Downloading <Document name> – Certificate of completion.pdf"
reason: it follows the book's own rules: a gone document refuses every download with "This document was deleted." (legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends), a document with no certificate downloads at once with no menu (legal-repository-document.download.r.download-without-a-certificate-is-direct), and the document's own download says "Downloading <name>.pdf" (legal-repository-document.download.t.downloading-details), so the certificate says the same with its own file name
door: two-way
decided_by: make-decisions agent
date: 2026-11-20
answers: []
cases: [legal-repository-document.download.k.certificate-gone, legal-repository-document.download.k.certificate-file-gone, hp.certificate-file-gone-behind-the-menu]
changes: [legal-repository-document.download.r.a-refused-certificate-download-says-why, legal-repository-document.download.k.certificate-gone, legal-repository-document.download.k.certificate-file-gone, legal-repository-document.download.t.downloading-certificate, legal-repository-document.download.t.certificate-refused]
row_answer: block
rule_text:
- legal-repository-document.download.r.a-refused-certificate-download-says-why · A refused Download certificate says why, saves nothing and reads the document again: If Download certificate is refused because the document no longer holds a certificate of completion, then the system shall show "This document has no certificate of completion.", save nothing, and read the document again, so its Download matches what the document now holds; a Download certificate on a document already gone is refused with "This document was deleted." as legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends says.
reference: silent: what the pane shows when Download certificate is refused, and the message while a certificate is saved
read:
- pm:request-2026-11-19-repository-clavia-request-and-certificate.md
- pm:request-2026-11-12-repository.md
reference_option: none
door_tests:
- stored data: no, nothing is stored or changed; the download is refused and the pane only reads the document again
- people part way: no, a person with the pane open gets the reason and the right Download; nobody else is moved
- deletes data: no, nothing is removed; how a certificate goes is dec.2026-11-19.legal-repository-document-delete-erases-the-certificate, unchanged
- sends to real people: no, the message shows on the person's own screen; nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the messages name only the document; the certificate's personal data is not shown, and who may download it is unchanged
- permissions: no, the same people may download the certificate as before
may_change_if: the PM team wants a different message for a refused certificate, or a toast instead of the pane's error
```

## 3. Why

### 1. Restate the case
Trigger: a person presses Download certificate in the document pane. Result: either the certificate is
saved, with a message, or the server refuses it. Rows: legal-repository-document.download.k.certificate-gone
(the document holds no certificate any more), legal-repository-document.download.k.certificate-file-gone
(the document is gone); hard part hp.certificate-file-gone-behind-the-menu.

### 2. Who is hurt, and how many
Only a person whose pane was opened before the certificate or the document was taken away. Without a
rule, the menu offers a file the server will not give, and the press fails with no words.

### 3. What the reference product does
The PM is the reference, and is silent: pm:request-2026-11-19-repository-clavia-request-and-certificate.md
says only that "Download certificate saves" the file, and pm:request-2026-11-12-repository.md gives the
gone-document refusal for every download.

### 4. What our code does today
The backend (Legal Repository | Download v27 on QA, per the backend developer on Atlas LB-926) answers
ok false with "This document has no certificate of completion." when the document holds none, and "This
document was deleted." when it is gone. The LB-926 branch shows the server's reason as an error, saves
nothing, reads the document again, and on a saved certificate shows
"Downloading <Document name> – Certificate of completion.pdf".

### 5. Options
- Show the server's reason, save nothing, read again (picked): the person learns why, and Download
  matches the document from then on.
- A general "Download failed", the menu kept: the person may press again and fail again.

### 6. Cost to people part way through
A person with the pane open sees the reason once; the read again turns Download into a direct
download when no certificate is left, or shows the document as deleted when it is gone.

### 7. Data shape and undo
Nothing is stored. Two-way.

### 8. Law and privacy
n/a: the messages hold no personal data; the certificate itself is not shown.

### 9. Pick and why
Show the server's reason and read again: it reuses the gone-document rule and the direct-download rule,
and the message while saving follows legal-repository-document.download.t.downloading-details.
Pre-mortem: it failed 3 months later because a person read "This document has no certificate of
completion." as the document being broken; then word the message for the PM.

### 10. Proof that it works
Given "Birch Labs DPA" is open in the pane and offers Download certificate, and its certificate is then
taken away
When the person presses Download certificate
Then "This document has no certificate of completion." shows, no file is saved, and Download now
downloads the document at once with no menu
