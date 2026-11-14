---
slice: slice.legal-repository-list-table
kind: today-check
checker: today-checker-repo-list
made_at: 2026-11-13T22:00:25Z
status: done
---

# Today check: the Repository table rows and cells

Sample from `check.py --sample`: t.03, t.07 (2 of 8 claims). Files are unversioned front-end sources (fe = app/src), so the highest-version check is n/a.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | cellOf (:646-668): name cell draws Tile kind=file before the name; Status uses StatusCell and Source uses SourceCell (marks.tsx:30, :59), each draws its icon then the label (a blank label shows — with no icon) |
| t.07 | yes | yes | yes | RowLine (:670-700): cols.map draws a span role=cell with cellOf only, then the ⋯ cell (RowMore); cellOf returns text, icons and dates, no input/textarea/select anywhere in the row |
