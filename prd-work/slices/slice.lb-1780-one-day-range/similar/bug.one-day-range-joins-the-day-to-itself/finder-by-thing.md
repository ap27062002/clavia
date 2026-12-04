---
slice: slice.lb-1780-one-day-range
bug: bug.one-day-range-joins-the-day-to-itself
finder: by-thing
angle: by thing
kind_of_miss: a rule whose words are built by joining two ends is written from an example where the ends differ, and says nothing about the ends being the same day
---

| place | why it may be the same miss |
|---|---|
| legal-repository-document.r.a-custom-range-includes-both-ends | the Repository's End date custom range is the same calendar with the same two-end label, and its rule states the chip's words as "End date: <start> – <end>" from a request whose example is a range of two different days; it names no one-day range, so a range picked on one day reads its end twice there too. The PM answer of 2026-12-02 was given for the Templates calendar and the Review tables list, not for this one. |
| screen.repository-list.filter-end-date-custom | the row's words are "Custom range…, or the chosen range, from which reopening starts" — it names the range's words and says nothing about a range of one day |
| screen.repository-end-date-calendar | the calendar a person picks the Repository range on, drawn from the same two-end join; a person can pick the same day twice there as well |
