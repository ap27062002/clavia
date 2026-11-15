---
id: bugs.repository-list-no-counterparty
slice: slice.repository-list-no-counterparty
---

# Bugs found during slice.repository-list-no-counterparty

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-no-counterparty-chip | S1 | the Counterparty chip had no No counterparty value, though the grouped list has a No counterparty group (LB-848) | request | book | write-prd thing-page-writer: the chip rule copied the request's "every counterparty that appears" and asked nothing of documents with none, though the group rule beside it names them | chg.2026-11-15.repository-no-counterparty-chip | todo.848120 |
| bug.repository-dash-counterparty | S1 | the Check automation stored "-" for a counterparty it did not find, so the list drew a "-" group beside No counterparty (LB-848) | request | code | book is right: legal-repository-document.r.a-value-not-found-stays-blank; missed by write-proofs: no proof row runs a file that names no counterparty through the checks and reads the stored value back | none | todo.848121 |
