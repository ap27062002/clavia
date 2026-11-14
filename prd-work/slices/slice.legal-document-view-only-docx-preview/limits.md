---
slice: slice.legal-document-view-only-docx-preview
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 42 code files cited on the pages of: legal-document.edit-in-place, legal-document.accept-reject-change, legal-document.propose-edits-by-chat, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 2, not shown 20. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 2673 | 100 | legal_activity | no | same file: legal-document.propose-edits-by-chat | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 452 | 100 | legal_activity | no | same file: legal-document.edit-in-place | `"limit": 100,` |
| fe:data/intakeRecords.ts | 2488 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 2716 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2725 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2794 | 100 | unknown | no | not shown | `limit: 100,` |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 469 | 1000 | legal_comment | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 939 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 1169 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 482 | 100 | legal_document | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 579 | 100 | e_artifact_detail | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 567 | 1000 | OBJ_lb_counterparty | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 620 | 1000 | OBJ_lb_contract | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1061 | 1000 | OBJ_lb_contract | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1344 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1393 | 1000 | OBJ_lb_request_document | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1445 | 1000 | OBJ_lb_document_version | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 1091 | 200 | e_asset | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 1302 | 200 | e_asset | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 1965 | 500 | legal_comment | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 2251 | 500 | unknown | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 2948 | 500 | legal_comment | no | not shown | `"limit": 500,` |
