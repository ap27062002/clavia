---
id: dec.2026-11-17.expired-goes-by-the-end-date-alone
kind: decision
title: Expired goes by the End date alone
status: agreed
---

# Expired goes by the End date alone

## 1. Question
Atlas LB-894 took Renewal off a Repository document's Document Fields. The Auto, Manual or None the
read stores still decided whether a document past its End date reads Expired or stays Active, and a
wrong reading could no longer be corrected on the page. Should Expired still depend on Renewal, or go
by the End date alone?

## 2. Choice

```decision
id: dec.2026-11-17.expired-goes-by-the-end-date-alone
question: Renewal is off the Document Fields. Should Expired still depend on Renewal, or go by the End date alone?
options: [the End date alone: Expired from the day after the End date whatever Renewal says | keep Renewal: an Auto document past its End date stays Active, and an edit to the Renewal custom field also sets Auto, Manual or None]
chosen: the End date alone: Expired from the day after the End date whatever Renewal says
reason: Hitansh Chandra answered on Atlas LB-894, pm:answers.md "Let expired go by end date alone for now (manually set possible by admin and assignees)". The hand-set status he names is Atlas LB-871's, carried by its own change.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-16
answers: [q.legal-repository-document-expired-goes-by-the-end-date]
changes: [legal-repository-document.c.is-expired, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.f.status, legal-repository-document.r.status-is-worked-out-when-read, legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, legal-repository-document.set-renewal.t.set-to, legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date, legal-repository-document.set-end-date.x.a-dpa-gets-its-end-date, legal-repository-document.set-end-date.t.set-to]
may_change_if: the PM brings Renewal back as a field a Legal user can correct ("for now")
```

## 3. Why
Hitansh Chandra decided this for the PM team on Atlas LB-894 on 2026-11-16, in reply to the backend
developer's question. One-way: Expired feeds the 7-year keep clock, which decides when a signed
contract is erased. That clock is left as it was, so no document is erased sooner because of this
decision, until q.legal-repository-document-seven-years-of-an-auto-document-past-its-end-date is
answered. What else Renewal still does is q.legal-repository-document-what-renewal-still-does.
