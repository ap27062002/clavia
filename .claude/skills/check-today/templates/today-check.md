---
slice: slice.<thing>-<slug>
kind: today-check
checker: <agent name; never the reader>
made_at: <YYYY-MM-DDTHH:MM:SSZ>
status: done
---
<!-- TEMPLATE for <work>/slices/<slice-id>/today-check.md, written by the fresh checker.
     One row for each claim that `check.py <slice-dir> --sample` prints. Add more rows if you like.
     opened: yes. found: the quote is in the file at the highest version. holds: the code does what the claim says,
     after reading 20 lines around the quote. A "no" goes back to the reader; re-check after the fix. -->

# Today check: <the slice in plain words>

Sample from `check.py --sample`: <ids> (<n> of <total> claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| <EXAMPLE> t.03 | yes | yes | yes | remind_4.json is the highest; the status filter is real code, not a comment |
