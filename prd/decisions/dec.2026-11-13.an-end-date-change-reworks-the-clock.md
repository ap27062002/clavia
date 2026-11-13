---
id: dec.2026-11-13.an-end-date-change-reworks-the-clock
kind: decision
title: An End date change re-works a document's 7-year clock
status: agreed
---

# An End date change re-works a document's 7-year clock

## 1. Question
An auto-renewing document switched off Auto after its End date starts its 7 years that day (dec.2026-11-13.renewal-none-starts-the-clock-that-day). That day is kept on the document. If a Legal user later gives it a new End date, for example when an extension is signed, the kept day would still start the clock, and the document could be erased years before 7 years have passed since it really expired. Which day starts the 7 years then?

## 2. Choice

```decision
id: dec.2026-11-13.an-end-date-change-reworks-the-clock
question: An auto-renewing NDA is switched to Renewal None in 2026, then given an End date in 2030. When do its 7 years start?
options: [from the new expiry: an End date change clears the day Renewal left Auto, and the 7 years count from the day after the new End date, while a termination date still governs until it is undone; from the day Renewal left Auto, whatever End date it is given later]
chosen: from the new expiry: an End date change clears the day Renewal left Auto, and the 7 years count from the day after the new End date, while a termination date still governs until it is undone
reason: Hitansh Chandra answered pm:request-2026-11-12-repository.md "From the new expiry" on the question card pm:request-2026-11-12-repository.md "An auto-renewing NDA switched to Renewal None in 2026, then given an End date in 2030: when do its 7 years start?".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-document.r.an-end-date-change-reworks-the-clock, legal-repository-document.c.past-seven-years, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.terminated-while-in-force, legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock]
may_change_if: the 7-year keep changes length or becomes a setting (dec.2026-11-12.documents-are-kept-seven-years-after-expiry)
```

## 3. Why
Hitansh Chandra decided this for the PM team on a question card in chat on 2026-11-13. One-way: law and deleting data, since it decides when a signed contract is erased. The day Renewal left Auto, legal-repository-document.f.auto-renewal-ended-on, counts only while the End date it was set against stands; set-end-date clears it, and the document's 7 years then run from its new expiry. A terminated document keeps its termination date as the start until the termination is undone, whatever its End date. It settles review finding r3.03.
