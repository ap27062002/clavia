---
id: dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
kind: decision
title: Versions keeps newest first and draws no Draft row, and every date on the template page reads DD Mon YYYY
status: agreed
---

# Versions keeps newest first and draws no Draft row, and every date on the template page reads DD Mon YYYY

## 1. Question
The Versions list drew a Draft row above the versions and its dates read "5 Sep 2026", while the design
(clavia-ten.vercel.app/#templates, the prototype the book quotes) draws no draft row and its rows read
the day with a leading zero. Which does the book follow: the order of the list, the draft row, and the
template page's date format?

## 2. Choice

```decision
id: dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
question: What does Versions ▸ list and in which order, and how does the template page write its dates?
options: [newest first, no Draft row (the list holds only versions, published or saved by Clavia; the draft stays the page's own state, reached by Back to latest), and every date on the template page reads "DD Mon YYYY" with the day padded to two digits, as "02 Dec 2026" | list the draft as a row above the versions, and write dates as "D Mon YYYY"]
chosen: newest first, no Draft row (the list holds only versions, published or saved by Clavia; the draft stays the page's own state, reached by Back to latest), and every date on the template page reads "DD Mon YYYY" with the day padded to two digits, as "02 Dec 2026"
reason: Vinay Khatri answered on Atlas LB-1670 on 2026-12-02, pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list" and pm:request-2026-12-02-templates-versions-list.md "day with a leading zero, short month, full year, for example '02 Dec 2026'"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template-version.r.how-many-versions-the-list-reads, legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template.r.dates-on-the-template-page, legal-template.c.is-read-only, feat.template-page.scope.versions, screen.template-page.versions, screen.template-page.version-item, screen.template-page.detail-created, screen.template-page.detail-last-updated]
may_change_if: the design puts the draft back as a row of the list, or the PM team wants dates without a leading zero
```

## 3. Why
Two-way: it is what a menu lists and how a date is written. Nothing stored changes shape, nobody is part
way through anything, nothing is deleted, no message goes to a real person, and who may see the template
or its draft is untouched (legal-template.c.may-see). The draft is not lost: the page still opens on it,
Back to latest returns to it, and Publish and Restore still work on it.

What stays as it was: every version is kept and opens read only, newest first, a version Clavia saved is
listed for who sees the draft and marked as made by Clavia
(legal-template-version.r.who-sees-a-clavia-version, legal-template-version.r.the-words-for-a-clavia-version),
and the version mark, the row height and the current row's highlight stay as the design draws them
(prototype/src/artifacts.css `.ver-row`, `.ver-row-tag`, `.ver-row.is-on`).
