---
id: hard-parts.slice.legal-activity-mentions
kind: hard-parts
slice: slice.legal-activity-mentions
change: chg.2026-11-05.mentions-is-a-list-of-people
status: done
---

# Hard parts: slice.legal-activity-mentions

| id | found by | what | becomes | status |
|---|---|---|---|---|
| hp.type-change-refused | build | an in-place type change is refused (5008) | field removed and re-added, with the person's confirm, rows restored from a checked backup | done |
| hp.old-rows | book | 34 rows hold text | dec.2026-11-05.old-mention-rows-are-converted | done |
| hp.on-behalf-column | build | List Activity v5 filtered on a path that is not a column | dec.2026-11-05.who-on-behalf-of-is-declared, v6 deployed | done |
| hp.pii-marker | build | no builder tool can set `piiFields` | q.legal-activity-mentions-pii-marker; gap row stays confirmed | open |

## Prompts
| prompt | answer |
|---|---|
| stored data | yes: a field type change and 34 rows converted |
| people part way | cases.md section 4 |
| permissions | the gated read: a requester sees only lines that reach them; checked on RQ-2007 |
| privacy | personal mark still open (hp.pii-marker) |
| scale | 34 rows |
