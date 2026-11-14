---
slice: slice.legal-repository-document-set-end-date-edge
kind: today-check
checker: today-checker-LB-751
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: A changed end date counts the 7 years of keeping from the new date

Sample: t.02 (1 of 2 claims; t.01 is the same evidence already checked for LB-750 t.02).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | `DatePicker.tsx` and `useDatePicker` (`intake/common.tsx:552`) exist and are already used by Intake's Due date; the Update automation takes any ISO day string for `op: 'endDate'` with no path-specific branching, so a Today-picked day and a calendar-picked day are handled identically |
