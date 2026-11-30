---
id: cases.lb-1160-refused-move-answers-a-reader
kind: cases
slice: slice.lb-1160-refused-move-answers-a-reader
change: chg.2026-11-30.lb-1160-refused-move-answers-a-reader
status: done
---

# Cases: slice.lb-1160-refused-move-answers-a-reader

| id | case | answer | where |
|---|---|---|---|
| c.requester-refused | the requester, not the assignee and not an Admin, moves the status | refused, nothing written, the answer carries the request as it stands without portalToken | dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader; QA run 6b0daef6c7327230107da49d |
| c.deal-team-refused | somebody on the deal team, not the assignee, moves the status | refused, nothing written, the answer carries the request | QA run 6b0daf0ac7327230107e914b |
| c.stranger-refused | somebody not on the request and not an Admin moves the status | refused, nothing written, the sentence alone, no request key | QA run 6b0daefec7327230107e079f |
| c.stranger-other-field | somebody not on the request changes another field (title) | refused with the sentence alone, no request key | QA run 6b0daf24c7327230107f5774 |
| c.assignee-allowed | the assignee moves the status | done as before: ok true, the request at its new status, one thread line | QA run 6b0daf17c7327230107f003d |
| c.fault-after-gate | an allowed caller asks for a status that does not exist | refused by the plan as before, with the request | QA run 6b0daf35c7327230107fc7c2 |
| c.draft | a draft (no number) refused for somebody it is assigned to or on whose team they are | no request: a draft is read only by its submitter or an Admin, as the gated read | dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader |
| c.deleted | a deleted request | no request: the gated read hides a removed request | same |
| c.channel-masked | a channel caller told the request could not be read | no request | same |
| c.part-way | people part way through | none: nothing is queued or waiting | n/a |
| c.history | history | a refusal writes no line, before and after | t.03 |
