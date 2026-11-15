---
slice: slice.legal-document-ask-skill-library
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 121 code files cited on the pages of: legal-document.ask-in-pane, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 0, not shown 114. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| fe:data/bindings.ts | 113 | 200 | unknown | no | not shown | `export function pageInput(limit = 200, offset = 0) {` |
| fe:data/intakeRecords.ts | 2521 | 100 | unknown | no | not shown | `/** The most rows `Legal Intake \| List Activity (gated)` answers in one call (`i` |
| fe:data/intakeRecords.ts | 2749 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2758 | 200 | unknown | no | not shown | `limit: 200,` |
| fe:data/intakeRecords.ts | 2868 | 100 | unknown | no | not shown | `limit: 100,` |
| fe:data/wordAsk.ts | 81 | 50 | unknown | no | not shown | `limit: 50,` |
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
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 622 | 100 | unknown | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 2673 | 100 | legal_activity | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 469 | 1000 | legal_comment | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 939 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 1169 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 482 | 100 | legal_document | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 579 | 100 | e_artifact_detail | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 596 | 200 | OBJ_lb_playbook | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 567 | 1000 | OBJ_lb_counterparty | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 620 | 1000 | OBJ_lb_contract | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1061 | 1000 | OBJ_lb_contract | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1344 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1393 | 1000 | OBJ_lb_request_document | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 1445 | 1000 | OBJ_lb_document_version | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 1041 | 200 | OBJ_lb_request_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 1388 | 500 | OBJ_lb_playbook_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 1447 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 1759 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 769 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 1012 | 200 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 1106 | 200 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 1171 | 200 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 1219 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 695 | 500 | OBJ_lb_contract_review_clause | no | not shown | `"limit": 500,` |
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
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 829 | 200 | legal_activity | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 651 | 50 | OBJ_lb_contract | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 854 | 1000 | legal_document | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 1047 | 1000 | legal_activity | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 1090 | 1000 | legal_comment | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 1180 | 1000 | legal_comment | no | not shown | `"limit": 1000,` |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 1223 | 1000 | legal_document | no | not shown | `"limit": 1000,` |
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
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 562 | 50 | unknown | no | not shown | `"code": "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(` |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 505 | 50 | unknown | no | not shown | `"code": "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(` |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 632 | 100 | legal_document | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 559 | 50 | unknown | no | not shown | `"code": "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(` |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 682 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 785 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 959 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 428 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 479 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 499 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 811 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 1462 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 1533 | 100 | legal_email | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 216 | 200 | legal_email | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 878 | 500 | legal_document | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 576 | 200 | legal_comment | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 733 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 788 | 50 | legal_activity | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 452 | 100 | legal_activity | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 1168 | 200 | legal_document | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 685 | 5000 | legal_repository_document | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 856 | 5000 | legal_counterparty_name | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 911 | 5000 | legal_request | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 1119 | 500 | legal_repository_import | no | not shown | `"limit": 500,` |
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
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 403 | 5000 | legal_repository_document | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 556 | 5000 | legal_repository_import | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 608 | 5000 | legal_repository_import | no | not shown | `"limit": 5000,` |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 662 | 5000 | legal_request | no | not shown | `"limit": 5000,` |
