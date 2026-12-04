---
slice: slice.lb-1780-one-day-range
bug: bug.one-day-range-joins-the-day-to-itself
finder: by-step-kind
angle: by step kind
kind_of_miss: a rule whose words are built by joining two ends is written from an example where the ends differ, and says nothing about the ends being the same day
---

| place | why it may be the same miss |
|---|---|
| legal-repository-document.r.a-custom-range-includes-both-ends | the step that applies a range is the same in both lists: the first click picks the start, the second the end, and Apply sets the chip's words. Both rules describe the step from a two-click example with different days, so the step that picks the same day twice falls into the two-end wording instead of a case of its own. |
| legal-template.r.the-custom-range-calendar | the same step's example (legal-template.x.three-to-seventeen-november) walks 3 Nov then 17 Nov, so the example that the rule was written from cannot show the one-day case; the rule's `cases` list holds only `time` |
| legal-review-table.r.last-updated-buckets-and-the-custom-range | the Review tables list's range step is the same calendar and its example (legal-review-table.x.three-to-seventeen) also walks two different days, so its `time` case had the same gap |
