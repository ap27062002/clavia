---
finder: scale
slice: slice.legal-document-ask-skill-library
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md lists 114 read limits, none run by the touched action (every row says not shown). The one Ask file, fe:data/wordAsk.ts line 81, reads the model list, not skills. The skill list is read by the platform copilot, not by app code, so no app read limit can cut it.
