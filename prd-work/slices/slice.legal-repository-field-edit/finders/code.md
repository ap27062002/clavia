---
finder: code
slice: slice.legal-repository-field-edit
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The book's close-match rule for an edited custom field (`legal-repository-field.r.an-edited-value-highlights-only-while-close`, decided today as "a text similarity of 70% or more") is not what the Get automation's `closeTo` computes: equality, one string containing the other, or a Levenshtein distance of at most `max(2, 20% of the longer string's length)` — not a percentage-similarity score. This action (`legal-repository-field.edit`) is the one write path that changes the value `closeTo` compares against, so every edit it saves is immediately judged by a formula the book no longer describes. | be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json "x == y \|\| (x && y && (x.contains(y) \|\| y.contains(x) \|\| lev(x, y) <= Math.max(2, (int) (Math.max(x.length(), y.length()) * 0.2))))" |
| code.2 | The book says this action's calendar is "Intake's own date picker... in look and keys" (fe:clavia/intake/common.tsx, `useDatePicker`). That hook's `onPick` hands back an epoch-ms `Date.getTime()` built for the request's Due field (a timestamp field). The backend's `field` op for a date custom field parses the incoming value only as a `YYYY-MM-DD` string (`day()`'s regex), and refuses anything else with "Pick a day on the calendar." A build that reuses `useDatePicker` by its signature, not just the look of `DatePicker`, would send ms and never save a date. | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null" · fe:clavia/intake/common.tsx "onPick={(day) => onPick(new Date(day.getFullYear(), day.getMonth(), day.getDate(), 17, 0, 0, 0).getTime())}" |

No other hard part: the same-time check (`p.expectedLastUpdated` vs `d.lastUpdated`, "a save made on a page that is out of date is refused") already covers every op including `field`, so a lost update across two people editing different custom fields at once is already blocked by the whole-document version check, matching `legal-repository-document.r.two-people-change-one-document`.
