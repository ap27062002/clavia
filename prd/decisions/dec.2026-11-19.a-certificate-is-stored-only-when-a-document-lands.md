---
id: dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands
kind: decision
title: A Clavia document's certificate is stored only when the document lands, so documents added before the release have none
status: agreed
skill_version: git:746d10f06 files:882d9a07
---

# A Clavia document's certificate is stored only when the document lands, so documents added before the release have none

## 1. Question
The PM said Clavia documents that landed before this change get no certificate, with no backfill.
The book dated the change 19 Nov, but the code ships later. Which Clavia documents hold their
certificate: those added after the release, or every one since 19 Nov? And is a document with a
certificate beside a sibling from the same envelope without one acceptable?
(q.legal-repository-document-certificate-cut-off, answered by the PM's own brief, no new card.)

## 2. Choice

```decision
id: dec.2026-11-19.a-certificate-is-stored-only-when-a-document-lands
slice: slice.legal-repository-document-certificate
question: Which Clavia documents hold the envelope's certificate of completion, and may one document of an envelope hold it while its sibling does not?
options: [from the release on, even if the other document of its envelope has none; from 19 Nov, filling in documents added between 19 Nov and the release once; from the release on, but none for a document whose envelope already has one without]
chosen: from the release on, even if the other document of its envelope has none
reason: the PM's brief: pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands." and pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill." The certificate is stored only at the moment a document lands and is never filled in later, so a document that landed before the code runs has none (filling it would be the backfill ruled out), and a document that lands after the release takes it whatever its sibling has (refusing it goes against "stored when the document lands").
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-19; step: pm answer
date: 2026-11-19
answers: [q.legal-repository-document-certificate-cut-off]
cases: [legal-repository-document.add.k.landed-around-the-release, hp.certificate-cut-off-is-not-the-release]
changes: [legal-repository-document.f.certificate]
row_answer: old-for-started
reference: pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands."
reference_option: from the release on, even if the other document of its envelope has none
door_tests:
- stored data: yes, which documents hold the certificate field is stored data; the pick stores it only when a document lands and fills in no document already stored
- people part way: yes, a document still in its check at the release, or refused and brought in again after it, takes its certificate while an earlier sibling has none
- deletes data: no, nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, the certificate is personal; the pick stores it on no document that landed before the release, as the PM's no backfill says
- permissions: no, who may download the certificate is the same
may_change_if: the PM team asks for a backfill of older Clavia documents, or wants every document of one envelope to agree
```

## 3. Why

### 1. Restate the case
Envelope E1 holds D1 and D2. D1 lands on 20 Nov, before the release, with no certificate. D2 was
refused once and is brought in again after the release. D2 takes the certificate; D1 keeps none.
Row: legal-repository-document.add.k.landed-around-the-release. Hard part: hp.certificate-cut-off-is-not-the-release.

### 2. Who is hurt, and how many
Legal users who see Download certificate on D2 and a direct Download on D1. Documents added between
19 Nov and the release, and envelopes split across the release: unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference.
pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Clavia documents only, stored when the document lands."
pm:request-2026-11-19-repository-clavia-request-and-certificate.md "Not filled for documents that landed before this change: no backfill."
The brief's Request field rule is dated the same way, by when storing starts, not by a day.
Together they leave only option 1: option 2 is a backfill, option 3 refuses a store at landing.

### 4. What our code does today
A document refused once can come back later: be:docs/automations/exports/6af6f0ec2b51f02afcc911ad_27.QA.json "comes in once more, a day later".
legal-repository-document.f.certificate says empty for a Clavia document that landed before 2026-11-19, a date the PM never gave.

### 5. Options
- from the release on, even if the other document of its envelope has none (the PM's words).
- from 19 Nov, filling in documents added between 19 Nov and the release once.
- from the release on, but none for a document whose envelope already has one without.

### 6. Cost to people part way through
A document in its check at the release, or brought in again after it, takes its certificate under
the pick. Documents already landed keep a direct Download. No one-off run touches stored documents.

### 7. Data shape and undo
The certificate is written only by the add. No data move. A later backfill stays possible; undoing
one that ran would mean deleting personal files again, which is why the PM's no backfill stands.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation: no personal file is written onto documents that landed before
the release.

### 9. Pick and why
From the release on: the PM's two sentences in the brief leave no other option. Pre-mortem: a Legal
user reports D1 has no certificate while D2 does. Guard: the field's note says documents added
before the release have none, and Download on D1 stays direct (legal-repository-document.download.r.download-without-a-certificate-is-direct).

### 10. Proof that it works
Given D1 of envelope E1 landed before the release with no certificate, and D2 of E1 refused once
When D2 is brought in again after the release
Then D2 holds the certificate and offers Download certificate, and D1 still downloads at once with no menu
