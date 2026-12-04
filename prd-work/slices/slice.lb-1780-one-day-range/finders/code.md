---
slice: slice.lb-1780-one-day-range
bug: bug.one-day-range-joins-the-day-to-itself
finder: code
angle: by code
kind_of_miss: a label built by joining two ends is written for the range of two or more days and says nothing about the two ends being the same day
status: done
---

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `rangeLabel` is also the menu row's and the filter button's words, so a fix in one place is the fix everywhere, and a fix made in the screen instead would leave the menu row reading "1–1 Dec" | `choicesFrom` labels the Last updated menu's range row with it and `choiceLabel`, through `filterButtonLabel`, labels the chip and the filter button with it | fe:clavia/templates/list/listModel.ts "if (key === 'updated') return isRange(value) ? rangeLabel(value) : value" |
| code.2 | the same day is compared as the two stored day strings, not as two Dates: a range whose ends are the same day written differently (a padded day, or a different month spelling) would not be caught by comparing what is drawn | the stored value is `range:<from>:<to>` with both days as local `YYYY-MM-DD`, so the strings are the range's own days and the comparison is exact | fe:clavia/templates/list/listModel.ts "export const rangeValue = (from: string, to: string) => `range:${from}:${to}`" |
| code.3 | the Repository's End date chip keeps its own label of the same name and its own rule, so a fix to one `rangeLabel` must not be read as changing the other | two other files hold a `rangeLabel`/`rangeLine` that joins the two ends, for the End date chip's own rule | fe:data/repository.ts "export const rangeLabel = (from: string, to: string) =>" |
