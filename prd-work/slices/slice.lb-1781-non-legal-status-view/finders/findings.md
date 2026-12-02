---
finder: findings
slice: slice.lb-1781-non-legal-status-view
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The stored legal_template object lets every signed-in person view every row, so the gated list read is what decides who may see a draft. | The rows this change hides are the rows the list read already withheld: the menu must follow the same gated answer, and must not fall back on a hand-sent read of the open object. | findings:part-3-templates.md "its one grant is View to GLOBAL" |
