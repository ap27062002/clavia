---
id: dec.2026-12-02.a-one-day-range-reads-its-day
kind: decision
title: A one-day Last updated custom range reads its single day
status: agreed
---

# A one-day Last updated custom range reads its single day

## 1. Question
A custom range on Last updated whose start and end are the same day reads "Last updated: 1–1 Dec",
because the label joins its two ends. What does such a range read, while a range of two or more days
keeps the decided form?

## 2. Choice

```decision
id: dec.2026-12-02.a-one-day-range-reads-its-day
question: What does a Last updated custom range whose start and end are the same day read on the filter?
options: [the single day alone, "1 Dec", never "1–1 Dec", while a range of two or more days keeps "<start>–<end> Mon" and across months "<start> Mon – <end> Mon" | keep today's form: the label always joins both ends, so a one-day range reads "1–1 Dec" | a one-day range reads its day with a short word, "1 Dec, one day", while two or more days keep today's form]
chosen: the single day alone, "1 Dec", never "1–1 Dec", while a range of two or more days keeps "<start>–<end> Mon" and across months "<start> Mon – <end> Mon"
reason: Vinay Khatri on Atlas LB-1780, 2026-12-02 — pm:request-2026-12-02-lb-1780-one-day-range.md "the first option: a one-day range reads its single day"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template.r.the-custom-range-calendar, legal-review-table.r.last-updated-buckets-and-the-custom-range]
rule_text:
- legal-template.r.the-custom-range-calendar: **When** a person opens Last updated, **the system shall** give the windows This week, This month, Past 3 months and Older, then Custom range…: a calendar in the menu with weeks from Monday, where the start is clicked first and the end second, its hint going "Pick a start date" → "<start> – pick an end" → "<start> – <end>", with Back and Apply (Apply off until both ends are set), and the filter showing a range of two or more days as "3–17 Nov", or "28 Oct – 3 Nov" across two months, and a range whose start and end are the same day as that single day, "3 Dec", never "3–3 Dec".
- legal-review-table.r.last-updated-buckets-and-the-custom-range: **The system shall** offer in Last updated: This week, This month, Past 3 months, Older and Custom range…, the custom range as the Templates list's calendar (legal-template.r.the-custom-range-calendar): Monday first, "Pick a start date", then "<start> – pick an end", then "<start> – <end>", Back and Apply, Apply off until both ends are picked, a range of two or more days read as "3–17 Nov", and a range whose start and end are the same day read as that single day, "3 Dec".
may_change_if: the PM wants a one-day range to read with a word, or wants the two-day form changed
```

## 3. Why
Vinay Khatri answered on Atlas LB-1780 on 2026-12-02, taking the first option: the chip reads the
day once, "1 Dec", because "1–1 Dec" reads like a typo to the person looking at the chip. It is a
two-way door: the range itself is unchanged, both its days are still the same two days in the
address and in the read, and only the words on the chip change. The two-day and across-month forms
keep the wording the PM team already decided. The Review tables list shares this calendar
(legal-review-table.r.last-updated-buckets-and-the-custom-range), so both rules carry the answer.
The question this closes was asked on PR #1198, which this change supersedes.
