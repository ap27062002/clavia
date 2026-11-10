---
finder: code
slice: slice.legal-activity-messages-column
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The only List Activity (gated) export on disk is v3, which sends no internal note | the sight rule rests on v5, which no file in backend/ holds | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json "never comments, internal notes, emails or Clavia lines" |
| code.2 | `replyTo` is written on a line, and the book has no field for it | a stored id the book misses has no link or ripple row | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "if (replyTo) a.replyTo = replyTo" |
| code.3 | The screen narrows after the server has chosen | a caller who skips the screen gets what the server sends; the screen filter is a second line, not the boundary | fe:data/intakeRecords.ts "export function reachesViewer(" |
