---
id: chg.2026-11-17.lb-894-expired-by-end-date
kind: change
title: "LB-894: Expired goes by the End date alone"
status: done
---

# LB-894: Expired goes by the End date alone

## 1. Why
Hitansh Chandra, on the PM team, answered the backend developer's question on Atlas LB-894 on
2026-11-16 (pm:request-2026-11-17-lb-894-expired-by-end-date.md): pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)".
It answers q.legal-repository-document-expired-goes-by-the-end-date, carried by
dec.2026-11-17.expired-goes-by-the-end-date-alone. The hand-set status he names is Atlas LB-871's own
change.

The 7-year keep clock is left exactly as it was: an Auto document past its End date now reads
Expired, but its 7 years still start only when Renewal leaves Auto or it is terminated, and
terminating it still counts as terminating in force. Whether that should change is a one-way door
(law, deleting data): q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date.
Until it is answered, the new Expired must not reach the retention clock. What is left of the hidden
Renewal (the set-renewal action, Last renewal) is q.legal-repository-document-what-renewal-still-does.

Not here: Renewal leaving legal-repository-document.r.nine-document-fields-in-order, staged by
slice.lb-894-drop-renewal-document-field.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-repository-document-expired-goes-by-the-end-date | added | part-6-vault/legal-repository-document/00-about.md | the question, answered by Hitansh Chandra; why: PM answer |
| q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date | added | part-6-vault/legal-repository-document/00-about.md | open one-way door: the 7-year clock of an Auto document; why: ripple of the answer |
| q.legal-repository-document-what-renewal-still-does | added | part-6-vault/legal-repository-document/00-about.md | open one-way door: what is left of Renewal; why: ripple of the answer |
| legal-repository-document.x.an-auto-renewing-msa-expires-on-its-end-date | added | part-6-vault/legal-repository-document/00-about.md | example for the status rule; why: PM answer |
| legal-repository-document.c.is-expired | changed | part-6-vault/legal-repository-document/00-about.md | Renewal plays no part; why: PM answer |
| legal-repository-document.s.active | changed | part-6-vault/legal-repository-document/00-about.md | the End date passing ends it whatever Renewal says; why: PM answer |
| legal-repository-document.s.expired | changed | part-6-vault/legal-repository-document/00-about.md | the End date has passed, whatever Renewal says; why: PM answer |
| legal-repository-document.f.status | changed | part-6-vault/legal-repository-document/00-about.md | Renewal plays no part; why: PM answer |
| legal-repository-document.f.renewal | changed | part-6-vault/legal-repository-document/00-about.md | no longer decides Expired; why: PM answer |
| legal-repository-document.c.past-seven-years | changed | part-6-vault/legal-repository-document/00-about.md | clock kept as it was, pending the question; why: ripple |
| legal-repository-document.f.terminated-while-in-force | changed | part-6-vault/legal-repository-document/00-about.md | an Auto document past its End date still counts as in force here, pending the question; why: ripple |
| legal-repository-document.r.status-is-worked-out-when-read | changed | part-6-vault/legal-repository-document/00-about.md | new decision, source and example; why: PM answer |
| legal-repository-document.r.expired-from-the-day-after-the-end-date | changed | part-6-vault/legal-repository-document/00-about.md | whatever Renewal says; why: PM answer |
| legal-repository-document.set-renewal.r.a-picked-renewal-is-saved | changed | part-6-vault/legal-repository-document/set-renewal.md | the status stays; unknown while its future is open; why: PM answer |
| legal-repository-document.set-renewal.x.the-acme-msa-renewal-is-cancelled | changed | part-6-vault/legal-repository-document/set-renewal.md | reads Expired before and after; why: PM answer |
| legal-repository-document.set-renewal.x.auto-saves-an-old-nda | changed | part-6-vault/legal-repository-document/set-renewal.md | still reads Expired; why: PM answer |
| legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | changed | part-6-vault/legal-repository-document/set-end-date.md | a passed End date reads Expired whatever Renewal says; why: PM answer |
| legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date | changed | part-6-vault/legal-repository-document/set-end-date.md | Expired from the End date alone; why: PM answer |
| word.document-status | changed | part-0-front/glossary.md | worked out from the termination date and the End date; why: PM answer |
| legal-repository-document.x.renewal-none-expires-it | removed | part-6-vault/legal-repository-document/00-about.md | no longer true; why: PM answer |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-894-expired-by-end-date
why: PM answer on Atlas LB-894, pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)"
decisions: [dec.2026-11-17.expired-goes-by-the-end-date-alone]
added: [q.legal-repository-document-expired-goes-by-the-end-date, q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date, q.legal-repository-document-what-renewal-still-does, legal-repository-document.x.an-auto-renewing-msa-expires-on-its-end-date]
changed: [legal-repository-document.c.is-expired, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.f.status, legal-repository-document.f.renewal, legal-repository-document.c.past-seven-years, legal-repository-document.f.terminated-while-in-force, legal-repository-document.r.status-is-worked-out-when-read, legal-repository-document.r.expired-from-the-day-after-the-end-date, legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, legal-repository-document.set-renewal.x.the-acme-msa-renewal-is-cancelled, legal-repository-document.set-renewal.x.auto-saves-an-old-nda, legal-repository-document.set-renewal.t.set-to, legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date, legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date, legal-repository-document.set-end-date.t.set-to, word.document-status]
removed: [legal-repository-document.x.renewal-none-expires-it]
```

The rows are written in the book as this change gave them.
