---
finder: scale
slice: slice.legal-counterparty-name-add-edge
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md (find_limits.py) found no read limit in the 2 code files this change touches ("no limit found in the cited files"). The match this change relies on, `exact = asList(v('names')).collect { str(row(it).name) }.find { ... }`, reads every passed-in `names` row with no page or offset in sight at this node, so no cap in this node's own code would hide a late-arriving name from the trim/match this slice checks; a cap, if any, would live in the caller that fetches `names` before calling this node, which is outside this change's two rules.
