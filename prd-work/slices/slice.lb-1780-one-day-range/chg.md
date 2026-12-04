---
id: chg.2026-12-02.lb-1780-one-day-range
kind: change
title: A one-day Last updated custom range reads its single day
slice: slice.lb-1780-one-day-range
status: open
---

# A one-day Last updated custom range reads its single day

## 1. Why
Atlas LB-1780 (filed 2 Dec 2026 under LB-1587): the Templates list's Last updated chip read
"1–1 Dec" for a custom range whose start and end are the same day, because the label joined the two
ends. The book's rule named only the two-day form, so the book is fixed first and the code follows
it (t.01, d.01). Vinay Khatri answered on the ticket on 2026-12-02
(pm:request-2026-12-02-lb-1780-one-day-range.md): a one-day range reads its single day, "1 Dec",
while two or more days keep the decided form. Carried by
dec.2026-12-02.a-one-day-range-reads-its-day. The Review tables list shares this calendar, so
legal-review-table.r.last-updated-buckets-and-the-custom-range follows it too; that list has no
code yet, so the shared book rule is the whole change there. The fix in app/src is
`rangeLabel` in fe:clavia/templates/list/listModel.ts, the one place a range's words are made
(t.02). The PR #1198 question, which asked this same thing, is closed by this change and that pull
request is superseded. No backend change.

Not done here: proof.list-added-filters-and-the-custom-range in prd/proofs.md is an agreed row on
this rule, and its agreed hash was already stale on main; the rule's new sentence moves it on again,
and write-proofs re-agrees it on its next run. The one-day form has its own row,
proof.list-a-one-day-range-reads-its-day.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.r.the-custom-range-calendar | changed | part-3-templates/legal-template/00-about.md | a one-day range reads its single day; why: rule-differs:legal-template.r.the-custom-range-calendar.lb-1780, t.01, d.01 |
| legal-review-table.r.last-updated-buckets-and-the-custom-range | changed | part-10-review-tables/legal-review-table/00-about.md | the same calendar, so the same one-day form; why: t.01, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1780-one-day-range
why: Vinay Khatri, 2026-12-02 (Atlas LB-1780): a one-day Last updated custom range reads its single day, "1 Dec"
decisions: [dec.2026-12-02.a-one-day-range-reads-its-day]
added: []
changed: [legal-template.r.the-custom-range-calendar, legal-review-table.r.last-updated-buckets-and-the-custom-range]
removed: []
```

The rows this change adds to the book (legal-template.x.one-day-range, legal-review-table.x.one-day,
dec.2026-12-02.a-one-day-range-reads-its-day and proof.list-a-one-day-range-reads-its-day) are in the
book change note, prd/changes/open/chg.2026-12-02.lb-1780-one-day-range.md, which this PR commits.

### part-3-templates/legal-template/00-about.md, 9. Always-true rules

#### legal-template.r.the-custom-range-calendar · Last updated: the windows and the custom range
**When** a person opens Last updated, **the system shall** give the windows This week, This month, Past 3 months and Older, then Custom range…: a calendar in the menu with weeks from Monday, where the start is clicked first and the end second, its hint going "Pick a start date" → "<start> – pick an end" → "<start> – <end>", with Back and Apply (Apply off until both ends are set), and the filter showing a range of two or more days as "3–17 Nov", or "28 Oct – 3 Nov" across two months, and a range whose start and end are the same day as that single day, "3 Dec", never "3–3 Dec".

### part-10-review-tables/legal-review-table/00-about.md, 9. Always-true rules

#### legal-review-table.r.last-updated-buckets-and-the-custom-range · The Last updated filter and its custom range
**The system shall** offer in Last updated: This week, This month, Past 3 months, Older and Custom range…, the custom range as the Templates list's calendar (legal-template.r.the-custom-range-calendar): Monday first, "Pick a start date", then "<start> – pick an end", then "<start> – <end>", Back and Apply, Apply off until both ends are picked, a range of two or more days read as "3–17 Nov", and a range whose start and end are the same day read as that single day, "3 Dec".
