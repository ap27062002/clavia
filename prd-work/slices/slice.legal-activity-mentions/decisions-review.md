---
slice: slice.legal-activity-mentions
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
---

# Decision review, round 1: slice.legal-activity-mentions

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 3 |

## Findings
| id | outcome | finding | severity (blocking/minor/none) | fix |
|---|---|---|---|---|
| r1 | dec.2026-11-05.mentions-is-stored-as-a-list-of-people | Quote "becomes a list of `{userId, name}` and is added to `piiFields`" is a word-for-word substring of pm:answers.md, but of the recorder's summary column; her own words on that row are "yes" to the question as asked. Meaning is the same. Door one-way; decided_by Apoorva Ankit. The piiFields half is honestly marked not done and open (q.legal-activity-mentions-pii-marker), matching today.md, hard-parts.md, questions.md, tasks.md t.06. | minor | Optional: quote her "yes" with the question text instead of the summary. |
| r2 | dec.2026-11-05.old-mention-rows-are-converted | Quote "Old rows hold the tag as text. Convert them (recommended)" is word-for-word in pm:answers.md. Door one-way; decided_by Apoorva Ankit. 34 rows converted agrees with today.md, cases.md, tasks.md t.01 (the 43 in the page counts mention values in the backup, not rows). | none | none |
| r3 | dec.2026-11-05.who-on-behalf-of-is-declared | No PM quote. Door one-way; decided_by names a person (Vinay Khatri), the builder, not the PM team, for a stored data shape. It changes no stored value and keeps current visibility; may_change_if routes it to the PM. | minor | Ask the PM to confirm at the next pm-loop session. |
| r4 | slice files | No statement in today.md, cases.md, hard-parts.md, questions.md or tasks.md contradicts the decision pages. No fix made. | none | none |

## Verdict
pass
