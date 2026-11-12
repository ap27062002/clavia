---
slice: slice.ask-clavia-clause-chip
kind: today-check
checker: today-checker-ask-clavia-clause-chip
made_at: 2026-11-12T14:58:52Z
status: done
skill_version: git:24bf3033 files:c680f140
---

# Today check: a clause Clavia names in its answer is a chip that selects it in the document

Sample from `check.py --sample`: t.03 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | line 95 of app/src/ask/clauseCitations.ts sets the title only in the `else` branch after `goToClause` (line 63-72) tries every search from `clauseSearches` and all fail; css has matching `[data-missing='true']` styling |
