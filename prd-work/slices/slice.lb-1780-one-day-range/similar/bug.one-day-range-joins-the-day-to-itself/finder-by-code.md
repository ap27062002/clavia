---
slice: slice.lb-1780-one-day-range
bug: bug.one-day-range-joins-the-day-to-itself
finder: by-code
angle: by code
kind_of_miss: a rule whose words are built by joining two ends is written from an example where the ends differ, and says nothing about the ends being the same day
---

| place | why it may be the same miss |
|---|---|
| legal-repository-document.r.a-custom-range-includes-both-ends | fe:data/repository.ts `rangeLabel` builds the End date chip's words by joining both ends with " – " (`${formatDay(from)} – ${formatDay(to)}`), and fe:clavia/repository/repositoryView.ts `rangeLine` does the same for the line under the calendar: nothing in either checks that the two days are the same, so a Repository range picked on one day reads that day twice. The book rule states the chip's words as "End date: <start> – <end>" and names no one-day case. |
| legal-repository-document.r.a-custom-range-includes-both-ends | fe:clavia/repository/RepositoryListScreen.tsx draws the chip with `rangeLabel(value.from, value.to)` (the row's own title too), so the same joined words are the chip's label and its tooltip, the same two places the Templates fix had to cover |
| legal-template.r.the-custom-range-calendar | app/src/clavia/templates/list/RangeCalendar.tsx `line` builds the line under the calendar as `${short(lo)} – ${short(hi)}`, so the hint under the calendar still reads "3 Dec – 3 Dec" while the chip reads "3 Dec": the two are different words for the same range, and the book names the hint's form only for a range whose ends differ |
