---
id: bugs.slice.lb-1780-one-day-range
slice: slice.lb-1780-one-day-range
---

# Bugs found during slice.lb-1780-one-day-range

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.one-day-range-joins-the-day-to-itself | S1 | the Templates list's Last updated chip read "1–1 Dec" for a custom range whose start and end are the same day: the rule gave the two-day form only ("3–17 Nov") and said nothing about a range of one day, so the code's label joined the two ends (LB-1780) | request | book | write-prd action-page-writer: the rule legal-template.r.the-custom-range-calendar was written from the PM request's two-day example and its thinking covered only a range whose ends differ; the one-day case — a range a calendar lets a person pick by clicking the same day twice — was never asked, so nothing in the book named it. Fixed in the book by chg.2026-12-02.lb-1780-one-day-range: the rule states the one-day form, the Review tables rule that shares this calendar follows it, and the answer is carried by dec.2026-12-02.a-one-day-range-reads-its-day | chg.2026-12-02.lb-1780-one-day-range | proof.list-a-one-day-range-reads-its-day |
