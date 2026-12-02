---
finder: code
slice: slice.request-doc-side-tabs-at-768
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The dock is the request's only Ask box on the details side. | Hiding it on the wide page would take the Ask about bar away while comments are open. | fe:clavia/intake/RequestPage.tsx "if (!narrow) setDocOver(false)" | closed: the rule needs show-doc, which is set only on the narrow page; on the wide page the dock is in the left column, beside the pane, not over it |
| code.2 | While the side pane is open on the narrow page, the request's Ask about bar is gone. | A person may want the request's own ask there. | fe:clavia/intake/RequestPage.tsx "the Ask Clavia tab: the legal side's only (LB-553)" | closed: the same step-aside the changes column already has; Details (rqp-doc-back) or closing the pane brings the bar back |
