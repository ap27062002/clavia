---
who: Vinay Khatri
date: 2026-12-02
---

Atlas LB-1780, "Templates "Last updated" filter chip reads "1–1 Dec" for a one-day custom range",
filed 2 Dec 2026 under LB-1587.

The build loop asked on the ticket: a custom range on Last updated whose start and end are the same
day (the address `?updated=range:2026-12-01:2026-12-01`) reads "Last updated: 1–1 Dec" today,
because the label joins its two ends. Should such a range read its single day, "1 Dec", while a
range of two or more days keeps the decided form ("1–5 Dec", and "28 Nov – 2 Dec" across months)?

Vinay Khatri answered on the ticket on 2026-12-02, word for word:

> 1

the first option: a one-day range reads its single day, "1 Dec", never "1–1 Dec"; a range of two or
more days keeps "<start>–<end> Mon", and across months "<start> Mon – <end> Mon". The Review tables
list shares this calendar and reads the same way.

The ticket's own picture was not readable from the build sandbox (its link answers 401), so the words
above are the ticket's text and the answer as the loop read them.
