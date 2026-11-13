---
id: dec.2026-11-13.renewal-none-starts-the-clock-that-day
kind: decision
title: An auto-renewing document switched off Auto starts its 7 years that day
status: agreed
---

# An auto-renewing document switched off Auto starts its 7 years that day

## 1. Question
An auto-renewing document is in force while Renewal is Auto, even after its End date. When a Legal user switches it to None, or to Manual, after its End date has passed, the old reading counted its 7 years from that long-past End date, so an agreement renewed every year since 2016 could be erased the same night. When do its 7 years start?

## 2. Choice

```decision
id: dec.2026-11-13.renewal-none-starts-the-clock-that-day
question: An auto-renewing agreement whose End date has passed is switched to Renewal None, or Manual. When do its 7 years start?
options: [from the day Renewal is switched off Auto: it was in force until then, and it reads Expired from that day; from its End date, however long ago that was]
chosen: from the day Renewal is switched off Auto: it was in force until then, and it reads Expired from that day
reason: Hitansh Chandra answered pm:request-2026-11-12-repository.md "From today" on the question card pm:request-2026-11-12-repository.md "An auto-renewing agreement (End date 2016) is switched to Renewal None today. When do its 7 years start?", and pm:request-2026-11-12-repository.md "Yes, same as None" on the card pm:request-2026-11-12-repository.md "Switching Renewal from Auto to Manual: does that also start the 7 years that day, as Auto to None does?". It keeps his earlier words, pm:request-2026-11-12-repository.md "auto or no End date: kept while Active, 7 years start once it expires or is terminated".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.c.past-seven-years]
may_change_if: the 7-year keep changes length or becomes a setting (dec.2026-11-12.documents-are-kept-seven-years-after-expiry)
```

## 3. Why
Hitansh Chandra decided this for the PM team on question cards in chat on 2026-11-13. One-way: law and deleting data, since it decides when a signed contract is erased. The day Renewal leaves Auto is kept on the document, legal-repository-document.f.auto-renewal-ended-on, and is blank again if Renewal goes back to Auto. It settles review finding r1.04.
