---
slice: slice.obj-lb-playbook-list-paging
kind: screen-rows
written_by: test writer (LB-308)
---

# Screen rows: the Playbooks list says what went wrong

Rule: obj-lb-playbook.r.the-list-says-what-went-wrong (dec.2026-11-03.playbooks-list-honest-and-row-menu).
The lines under the table are one message built from two read outcomes (the playbook read, the
clause-count read), so it has an all ok, a some failed and an all failed row.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.list-refused-reason | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | the playbook read is refused with a reason (its answer replaced with a refusal whose `payload.message` holds the reason) | These playbooks could not be loaded. <the refusal's own words> | | |
| sr.list-failed-no-reason | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | the playbook read fails with no reason (network offline) | These playbooks could not be loaded. Check your connection and try again. | | |
| sr.count-failed-dash | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | the clause-count read fails; the playbook read answers | every Clauses cell shows — and none shows 0; under the table: Clause counts could not be loaded. | | |
| sr.count-zero | obj-lb-playbook.r.the-list-figures | /playbooks | a playbook with no clause rows; every read answers whole | its Clauses cell shows 0 | | |
| sr.notes-all-ok | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | fewer than 200 playbooks and fewer than 300 clause rows; both reads answer whole | each Clauses cell shows its number, and no line under the table (no "Showing the first", no "Clause counts") | list-notes | all ok |
| sr.notes-some-failed | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | the playbook read answers whole; the clause-count read is cut at 300 rows | Clause counts are not shown: there are more than 300 clauses to count. and no "Showing the first 200 playbooks."; every Clauses cell shows — | list-notes | some failed |
| sr.notes-all-failed | obj-lb-playbook.r.the-list-says-what-went-wrong | /playbooks | the playbook read is cut at 200 and the clause-count read is cut at 300 | Showing the first 200 playbooks. and Clause counts are not shown: there are more than 300 clauses to count. | list-notes | all failed |
