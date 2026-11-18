---
id: dec.2026-11-18.seven-years-from-the-end-date-for-every-document
kind: decision
title: Every document's 7 years start the day after its End date
status: agreed
---

# Every document's 7 years start the day after its End date

## 1. Question
Since dec.2026-11-17.expired-goes-by-the-end-date-alone, a document that renews by itself reads
Expired from the day after its End date. Its 7 years used to start only once Renewal left Auto or it
was terminated. Do its 7 years now start the day after its End date, like any expired document?

## 2. Choice

```decision
id: dec.2026-11-18.seven-years-from-the-end-date-for-every-document
question: An Auto document past its End date now reads Expired. Do its 7 years now start the day after its End date?
options: [no: keep the clock as it was: an Auto document's 7 years start only when Renewal leaves Auto or it is terminated, whatever its status reads | yes: 7 years from the day after its End date, like any expired document, so an Auto document whose End date is over 7 years old is erased]
chosen: yes: 7 years from the day after its End date, like any expired document, so an Auto document whose End date is over 7 years old is erased
reason: Hitansh Chandra answered on Atlas LB-894, pm:answers.md "Yes, 7 years from end date". He chose it over the recommended option, with the erase it brings named in the question.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-17
answers: [q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date]
replaces: [dec.2026-11-13.renewal-none-starts-the-clock-that-day]
changes: [legal-repository-document.c.past-seven-years, legal-repository-document.f.terminated-while-in-force, legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.set-renewal.t.erase-warning, legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock, legal-repository-document.r.an-end-date-change-reworks-the-clock]
may_change_if: the 7-year keep changes length or becomes a setting (dec.2026-11-12.documents-are-kept-seven-years-after-expiry)
```

## 3. Why
Hitansh Chandra decided this for the PM team on Atlas LB-894 on 2026-11-17. One-way: law and
deleting data. The clock now reads only the End date and the termination date: 7 years from the day
after the End date, or from the termination date for a document terminated before its End date
passed. The day Renewal left Auto (legal-repository-document.f.auto-renewal-ended-on) no longer
counts, so dec.2026-11-13.renewal-none-starts-the-clock-that-day is replaced.
