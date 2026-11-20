---
slice: slice.pb828-playbook-polish
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 59 code files cited on the pages of: obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-unarchive, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 1, same file 3, not shown 35. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| live:clavia.read_playbooks.v7.ts | 76 | 100 | unknown | no | yes: obj-lb-playbook.lb-playbook-archive-archive | `limit: 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json | 1558 | 500 | OBJ_lb_playbook_clause | no | same file: obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-unarchive | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json | 1723 | 500 | OBJ_lb_playbook_version | no | same file: obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-unarchive | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 596 | 200 | OBJ_lb_playbook | no | same file: obj-lb-playbook.lb-playbook-archive-archive | `"limit": 200,` |
| fe:clavia/clavia.css | 902 | 50 | unknown | yes | not shown | `position: absolute; right: calc(100% + 5px); top: 50%;` |
| fe:clavia/clavia.css | 987 | 100 | unknown | yes | not shown | `position: absolute; top: 100%; margin-top: 1px;` |
| fe:clavia/clavia.css | 1844 | 50 | unknown | yes | not shown | `position: absolute; top: 50%; margin-top: -11px;` |
| fe:clavia/clavia.css | 1884 | 50 | unknown | yes | not shown | `position: absolute; left: 27px; top: 50%; width: 14px; height: 20px; margin-top:` |
| fe:clavia/clavia.css | 1966 | 100 | unknown | yes | not shown | `.pbv-bar-sub { position: absolute; left: 0; right: 0; top: 100%; height: 52px; m` |
| fe:clavia/clavia.css | 2154 | 50 | unknown | yes | not shown | `position: absolute; top: 50%; width: 22px; height: 24px; margin-top: -12px;` |
| fe:clavia/clavia.css | 2678 | 50 | unknown | yes | not shown | `position: absolute; left: 0; right: 0; top: 50%;` |
| fe:clavia/clavia.css | 4059 | 50 | unknown | yes | not shown | `.rqp-dc.is-drop-on::after { content: attr(data-drop); position: absolute; right:` |
| fe:clavia/clavia.css | 5167 | 50 | unknown | no | not shown | `.mx-cmp-col.is-old::after { content: ''; position: absolute; left: -19.5px; top:` |
| fe:clavia/clavia.css | 5437 | 50 | unknown | no | not shown | `.lb-quill-slot .cq.cq-s-work { position: absolute; left: 50%; top: 50%; width: 1` |
| fe:clavia/clavia.css | 6340 | 50 | unknown | no | not shown | `position: absolute; right: 6px; top: 50%; transform: translateY(-50%);` |
| fe:clavia/clavia.css | 6390 | 50 | unknown | yes | not shown | `.hx-more { position: absolute; right: -4px; top: 50%; transform: translateY(-50%` |
| fe:data/bindings.ts | 113 | 200 | unknown | no | not shown | `export function pageInput(limit = 200, offset = 0) {` |
| fe:data/intakeRecords.ts | 2668 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 2896 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2905 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 3015 | 100 | unknown | no | not shown | `limit: 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 493 | 200 | OBJ_lb_playbook_version | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 546 | 500 | OBJ_lb_playbook_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 803 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 951 | 500 | OBJ_lb_playbook | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 1081 | 500 | OBJ_lb_playbook | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 1122 | 500 | OBJ_lb_playbook | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 1553 | 500 | OBJ_lb_playbook_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json | 238 | 50 | chargepoint_legal_playbook_final | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json | 448 | 14800 | unknown | no | not shown | `"code": "const LIMIT = 14800;\nconst NOTE = 'Call again with clauseTitles to get` |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 763 | 500 | OBJ_lb_playbook_clause | no | not shown | `"limit": 500,` |
| live:ask-clavia.get_playbook_by_name.v6.ts | 141 | 100 | unknown | no | not shown | `limit: 100,` |
| live:ask-clavia.get_playbook_by_name.v6.ts | 302 | 14800 | unknown | no | not shown | `code: "const LIMIT = 14800;\nconst NOTE = 'Call again with clauseTitles to get t` |
| live:playbook.duplicate.v2.ts | 197 | 500 | unknown | no | not shown | `limit: 500,` |
| live:playbook.duplicate.v2.ts | 216 | 200 | unknown | no | not shown | `limit: 200,` |
| live:playbook.duplicate.v2.ts | 232 | 500 | unknown | no | not shown | `limit: 500,` |
| live:playbook.publish.v3.ts | 177 | 500 | unknown | no | not shown | `limit: 500,` |
| live:playbook.publish.v3.ts | 196 | 500 | unknown | no | not shown | `limit: 500,` |
| live:playbook.publish.v3.ts | 387 | 500 | unknown | no | not shown | `limit: 500,` |
