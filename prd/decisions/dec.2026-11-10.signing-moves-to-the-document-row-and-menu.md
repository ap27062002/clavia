---
id: dec.2026-11-10.signing-moves-to-the-document-row-and-menu
kind: decision
title: The Signatures tab goes; a document's row and its ⋯ menu carry its signing
status: agreed
---

# The Signatures tab goes; a document's row and its ⋯ menu carry its signing

## 1. Question
LB-540. The PM asked for the request page's Signatures tab to go
(pm:request-2026-11-10-lb-540-remove-signatures-tab.md "Remove signatures tab from the tab groups").
Since LB-286 that tab drew one card per envelope, and it was the only place to void a signature
request without making a new version, change a signer (also after a bounced email), send an expired
request again, download DocuSign's certificate of completion, and see where each signer stands.
Remind was already in each document's ⋯ menu (LB-521). Where do the rest go?

## 2. Choice

```decision
id: dec.2026-11-10.signing-moves-to-the-document-row-and-menu
slice: slice.legal-request-signing-in-the-document-menu
question: With the Signatures tab gone, where are its actions and its signer status?
options: [each document's ⋯ menu next to Remind signers (Void signature request, Change signer…, Send again for an expired one, Download certificate for a signed one), a signing chip on the document row listing each signer on hover, and a warning on the row for a bounced email; a Signatures card on the Overview tab; drop them and do them in DocuSign; keep the tab hidden behind a flag]
chosen: each document's ⋯ menu next to Remind signers (Void signature request, Change signer…, Send again for an expired one, Download certificate for a signed one), a signing chip on the document row listing each signer on hover, and a warning on the row for a bounced email
reason: the PM chose it on LB-540, in reply e_6af2d79ffca19c09b4bdf67f to comment e_6af2ceaefca19c09b4bd64a9 — pm:answers.md "Each document's ⋯ menu, next to Remind signers:" and pm:answers.md "a warning on the row for a bounced email". It was the recommended option
door: two-way
decided_by: person: Apoorva Ankit, 2026-11-10; step: pm answer
date: 2026-11-10
answers: [q.legal-request-signing-moves-to-the-document-row-and-menu]
changes: [screen.request-page.tab-signatures, screen.request-page.doc-menu-remind-signers, screen.request-page.doc-menu-change-signer, screen.request-page.doc-menu-send-again, screen.request-page.doc-menu-download-certificate, screen.request-page.doc-menu-void-signature, screen.request-page.doc-signing-chip, screen.request-page.doc-signing-warning]
door_tests:
- stored data: no, the envelopes, their signers and the documents are stored as before; only where they are drawn changes
- people part way: no, an envelope already out keeps going; whoever had the Signatures tab open, or a link with ?tab=sign, lands on Documents
- deletes data: no, Void voids as it did, with its reason; nothing is erased
- sends to real people: no new message; Void, Change signer and Send again send DocuSign's emails exactly as the tab's buttons did
- money: no
- law or privacy: no, the same people see the signer names and emails they saw on the tab; the certificate is for anyone who can see the request, as before (legal-request.r.the-certificate-stays-beside-the-signed-copy)
- permissions: no, the same circle (legal-request.r.the-assignee-and-legal-admins-send-and-manage) gets Change signer, Send again and Void; nobody gains or loses one
may_change_if: the PM asks for a signing view of its own again, or for a request with many envelopes per document to show more than the newest
```

## 3. Why
**One envelope per document row.** A row speaks for the newest envelope carrying that document,
in any state. Its chip shows while that envelope is out, part signed, signed or expired, with each
signer, their side and where they stand on hover. A voided envelope shows nothing on the row: its
documents are unlocked and its reason is in Activity.

**Warnings the tab had, kept on the row.** Her answer names the bounced email. The tab also warned
when an envelope was changed inside DocuSign, when a signer declined, and when the link expired;
those lines are kept under the document's name the same way, so nothing the tab said is lost.
A declined envelope shows its line but no chip, because her chip names only Out for signature,
Signed and Expired.

**The same who-may as the tab.** Change signer…, Send again and Void signature request are for the
request's assignee and legal admins; Download certificate is for anyone who can see the request.
Change signer… asks which signer when more than one may still be changed.

**Old links.** `?tab=sign` opens the Documents tab.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
