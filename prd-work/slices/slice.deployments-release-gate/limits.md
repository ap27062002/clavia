---
slice: slice.deployments-release-gate
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 4 code files cited on the pages of: , and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 0, not shown 4. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| fe:data/intakeRecords.ts | 2799 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 3027 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 3036 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 3146 | 100 | unknown | no | not shown | `limit: 100,` |
