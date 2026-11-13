---
id: dec.2026-11-03.a-send-starts-in-two-places-and-offers-only-the-latest
kind: decision
title: A send for signature starts from the header or a document's menu, and offers only the latest non-comparison version
status: agreed
---

# A send for signature starts from the header or a document's menu, and offers only the latest non-comparison version

## 1. Question
Where can legal start a send, at which request statuses, and which version of a document may go out? (S-13, S-14 and S-40 of LB-286.) The PM answered it on 2026-11-03; the book carries the answer on q.legal-request-signing-where-and-what-may-be-sent in part-4-requests/legal-request/00-about.md, with no decision page until now. Once every version is editable, the download rule speaks of sending an edited version for signature, so this slice needs the answer written down: only the latest non-comparison version may go out.

## 2. Choice

```decision
id: dec.2026-11-03.a-send-starts-in-two-places-and-offers-only-the-latest
slice: slice.legal-document-every-version-editable
question: Where can legal start a send, at which request statuses, and which version of a document may go out?
options: [the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version; the header button only, and only from Negotiation; any version the sender picks, from anywhere]
chosen: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
reason: the PM's answer, the recommended option: pm:answers.md "both the header button and Send for Signature in each document's ⋯ menu" and pm:answers.md "only the latest version that isn't a comparison"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-03; step: pm answer
date: 2026-11-03
answers: [q.legal-request-signing-where-and-what-may-be-sent]
cases: [hp.older-version-cannot-be-sent-for-signature]
changes: []
keeps_today: the book already carries the PM's answer in legal-request.r.a-send-starts-two-places-on-any-open-request for where a send starts; the latest-only part of this page is overridden, first for this feature by the PM's 8B and then for every document by his LB-595 answer (pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog"): any version, a comparison included, may be sent as it stands now, picked in the send dialog, so the signing automation's "only the latest" refusal is a gap LB-595 closes, not something kept; the hard part hp.older-version-cannot-be-sent-for-signature is answered by dec.2026-11-11.an-edited-version-leaves-as-it-stands, not by this page
reference: pm:answers.md "only the latest version that isn't a comparison"
reference_option: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
door_tests:
- stored data: no, nothing new is kept; the envelope, the lock flag and the document are written as today
- people part way: no, an envelope already out keeps going, and an older version was never offered before either
- deletes data: no, nothing is removed
- sends to real people: yes, the pick decides which version of a document goes to the signers in DocuSign's emails, and an envelope sent cannot be taken back; under the pick only the latest non-comparison version goes, as today, and an older version is refused before anything goes
- money: no, the same envelopes as today
- law or privacy: yes, the version sent is the one signers bind themselves to by e-signature, so which version may go is a legal choice; the PM made it (pm:answers.md "only the latest version that isn't a comparison")
- permissions: no, the pick says where a send starts and which version, not who presses Send, which stays legal-request.r.the-assignee-and-legal-admins-send-and-manage
may_change_if: the PM wanted an older version sent for signature once every version is editable, and on 2026-11-11 he did (dec.2026-11-11.an-edited-version-leaves-as-it-stands), and the same day on LB-595 he let any version, comparisons included, be picked in the send dialog; the header button's statuses were narrowed later by q.legal-request-signing-header-button-statuses
```

## 3. Why
Apoorva Ankit answered the signing questions on 2026-11-03 (pm:request-2026-11-03-signing-46-answers.md). The answer was written into the book's question block as answered, with no decision page. It is a one-way door (which version goes to signers for a binding e-signature), decided by the PM. This page records it for slice.legal-document-every-version-editable, because the hard part hp.older-version-cannot-be-sent-for-signature reads it: "all the actions of the newest" must not be read as lifting S-40.

**Overridden for this feature on 2026-11-11.** Apoorva Ankit answered "8B" on Atlas LB-561: pm:answers.md "any version, as it stands now with its edits, may be sent for signature, not only the newest". Inside feat.every-version-editable the version picked may now be an older one, sent with its edits, under the lock of legal-document.r.the-signing-lock-covers-every-version. That is carried by dec.2026-11-11.an-edited-version-leaves-as-it-stands, which now holds the row legal-document.download.k.signing-an-older-version; this page keeps the PM's 2026-11-03 answer for where a send starts and for documents outside the feature.

**Overridden on LB-595, 2026-11-11.** The "only the latest version that isn't a comparison" part of this page no longer holds anywhere. On Atlas LB-595 (Harshal's signing ticket, which goes first), asked by Harshal whether only the latest non-comparison version may be sent (comment e_6af45a642a78505607e20257), Apoorva Ankit answered "no, the version should be a chosable dropdown in the modal" (comment e_6af45af3fca19c09b4cf6577), and to "also comparision ones ?" answered "yes" (comment e_6af45b34fca19c09b4cf66b7): pm:answers.md "any version may be sent for signature, comparisons included, chosen from a dropdown of versions in the send dialog". What this page still holds is where a send starts (the header button and each document's ⋯ menu, the status moving on). The version picked is carried by legal-request.r.a-send-starts-two-places-on-any-open-request and dec.2026-11-11.an-edited-version-leaves-as-it-stands; sections 9 and 10 below are kept as the 2026-11-03 history, and their refusal of an older version is no longer the rule.

### 1. Restate the case
Ana typed into v1 of the Northwind NDA, and v2 is the newest. She opens v1's ⋯ menu and looks for Send for signature, or opens the header's send dialog. Which version may go? Row: legal-document.download.k.signing-an-older-version. Hard part: hp.older-version-cannot-be-sent-for-signature.

### 2. Who is hurt, and how many
Every sender, the assignee or a legal admin (legal-request.r.the-assignee-and-legal-admins-send-and-manage), and each signer of an envelope. Count of sends: unknown, count on the tenant. Under the pick nobody sends an older version, so 0 envelopes carry one.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "only the latest version that isn't a comparison", and pm:answers.md "both the header button and Send for Signature in each document's ⋯ menu". The every-version-editable request asks for every action of the newest on every version (pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version"). The two pull apart for signing; the 3 Nov answer names the version and is the rule, and the later request never asked to lift it. Signing an older version would move the lock and the signed copy away from the newest, which the request did not ask for.

### 4. What our code does today
The signing automation refused every version but the latest when this was decided; since LB-595 it takes any version legal picks: be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "legal picks any version, comparisons too; no v means the latest that is not a comparison". The book rule is legal-request.r.a-send-starts-two-places-on-any-open-request.

### 5. Options
1. The header button and each document's ⋯ menu, on any open request, the status moving on, offering only the latest non-comparison version (the PM's answer).
2. The header button only, and only from Negotiation.
3. Any version the sender picks, from anywhere.

### 6. Cost to people part way through
An envelope already out keeps going under every option. Under the pick a person with an older version on show finds no Send for signature for it, as today, and goes to the newest.

### 7. Data shape and undo
Nothing new is kept under the pick; the envelope and the locked flag are written as today. Option 3 would let an older version carry the signed copy, which a later change could not take back from envelopes already sent.

### 8. Law and privacy
The version sent is the one the signers bind themselves to by e-signature, so which version may go is a legal choice, and the PM made it. No new personal data is kept or shared (GDPR): signers see the document they would see today. DocuSign's emails are one-to-one transaction mail, not bulk mail under CAN-SPAM, Gmail or Yahoo rules.

### 9. Pick and why
Option 1, the PM's answer, which today's code already does. Pre-mortem: three months later someone builds "every action on every version" from the download rule and offers Send for signature on v1. Guard: the download rule's sentence now says only the newest is sent, and the proof below checks the refusal.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, Ana typed into both, and v2 is the newest and not a comparison
When Ana opens v1's ⋯ menu, and when she calls the send for v1 directly
Then v1's menu shows no Send for signature, the direct call is refused with "can only be sent at its latest version, v2", no envelope is made, and Send for signature on v2 sends v2 as it stands
