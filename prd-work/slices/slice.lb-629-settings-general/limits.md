---
slice: slice.lb-629-settings-general
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 73 code files cited on the pages of: ai-agent-user-setting.save-profile-field, legal-intake-settings.save-company, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 1, not shown 74. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 1168 | 200 | legal_document | no | same file: legal-intake-settings.save-company | `"limit": 200,` |
| fe:data/bindings.ts | 113 | 200 | unknown | no | not shown | `export function pageInput(limit = 200, offset = 0) {` |
| fe:data/intakeRecords.ts | 2521 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 2749 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2758 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2868 | 100 | unknown | no | not shown | `limit: 100,` |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 815 | 500 | legal_request | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 915 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 817 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 872 | 50 | legal_activity | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 927 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 358 | 200 | legal_request | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 1195 | 50 | legal_document | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 1289 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 932 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 981 | 50 | service_hub_attachment | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 1245 | 200 | OBJ_lb_routing_rule | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 2673 | 100 | legal_activity | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 469 | 1000 | legal_comment | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 939 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 1169 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 1334 | 500 | legal_activity | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 1383 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 1747 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 2304 | 50 | legal_activity | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 2557 | 50 | legal_activity | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 2882 | 500 | legal_activity | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 2931 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 3547 | 500 | legal_activity | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 3596 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 604 | 100 | legal_document | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 831 | 200 | OBJ_lb_routing_rule | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 1060 | 50 | legal_request | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 1131 | 500 | legal_activity | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 1174 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 455 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 1402 | 50 | legal_document | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 1451 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 216 | 200 | legal_request | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 1122 | 200 | e_asset | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 1333 | 200 | e_asset | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 1988 | 500 | legal_comment | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 2401 | 500 | unknown | no | not shown | `"limit": 500` |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 3426 | 500 | legal_comment | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 2400 | 500 | legal_comment | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 211 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 323 | 100 | OBJ_lb_playbook | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 428 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 479 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 499 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 811 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 1462 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 1533 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 216 | 200 | legal_email | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 733 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 788 | 50 | legal_activity | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 685 | 5000 | legal_repository_document | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 856 | 5000 | legal_counterparty_name | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 911 | 5000 | legal_request | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 1119 | 500 | legal_repository_import | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 478 | 5000 | legal_counterparty_name | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 838 | 5000 | legal_repository_document | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 750 | 5000 | legal_counterparty_name | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 952 | 5000 | legal_repository_import | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 1303 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 1352 | 500 | legal_repository_import | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 1400 | 500 | legal_repository_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 2210 | 5000 | legal_repository_import | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 2628 | 5000 | legal_repository_import | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 1823 | 1000 | legal_repository_document | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 1916 | 5000 | legal_counterparty_name | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 1956 | 5000 | legal_repository_document | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 2011 | 5000 | legal_request | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 2304 | 1000 | legal_repository_document | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 2505 | 1000 | legal_repository_document | no | not shown | `"limit": 1000,` |
