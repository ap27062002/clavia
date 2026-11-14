---
finder: findings
slice: slice.repository-list-filters
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | ticks in one chip must OR and chips must AND, End date included; Intake's read could only AND its filters | every chip of this change sends all its ticks to List together; whether List ORs within a chip was left to engineering to confirm, and List is not exported here | findings:findings.md "Engineering to confirm the read can" |
