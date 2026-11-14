---
finder: findings
slice: slice.legal-repository-list-end-date-range
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | the End date chip must OR its ticked windows with a custom range, while every other filter ANDs; Intake's Due chip takes one window at a time because its read could only AND | this change sends several windows and a range together to List; whether the server ORs them was an open doubt for engineering, and List is not exported here to check | findings:findings.md "Engineering to confirm the read can" |
