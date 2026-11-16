---
slice: slice.legal-email-mark-sent-activity-to
kind: bugs
---

# Bugs: slice.legal-email-mark-sent-activity-to

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.emailed-line-drops-recipient | dev-loop | Legal Email / Check stores "emailed v1 of Mutual NDA to Apoorva Ankit"; the Activity tab's line tidier (activityLine.ts, since 488faef6) read " of Mutual NDA to Apoorva Ankit" as the document's title and dropped it, so the line read only "emailed" next to the version chip | request | code | book is right: legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed; missed by write-proofs: the rule has no proof row (proofs: []), so nothing checked that the drawn line still names the recipient when the tidier changed, and its unit tests had no email line | n/a | todo.141215 |
