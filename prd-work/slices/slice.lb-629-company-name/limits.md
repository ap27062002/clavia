---
slice: slice.lb-629-company-name
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 5 code files cited on the pages of: , and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 0, not shown 5. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| fe:data/intakeRecords.ts | 2488 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 2716 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2725 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2808 | 100 | unknown | no | not shown | `limit: 100,` |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 1168 | 200 | legal_document | no | not shown | `"limit": 200,` |
