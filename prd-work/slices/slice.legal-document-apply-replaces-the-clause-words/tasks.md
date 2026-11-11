---
id: tasks.legal-document-apply-replaces-the-clause-words
kind: tasks
slice: slice.legal-document-apply-replaces-the-clause-words
change: chg.2026-11-11.legal-document-apply-replaces-the-clause-words
planned_by: planner-lb586
status: draft
---

# Tasks: slice.legal-document-apply-replaces-the-clause-words

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.request-doc-playbook-ask | features.md row whose part holds the touched action |
| depth | medium | features.md |
| rows to cover | 2 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 5 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | automation |
| data moves | 0 | section 2 |
| rows per task at most | 5 | medium depth |
| range | 6 to 11 | weigh.py, the size sum in SKILL.md |
| first range | 6 to 11 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: LB \| review.analyse_document | automation | builds every clause row: its original and its suggestion | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "def fitWording = { String quoted, String proposed ->" | new, searched: 6ae6c2536c50a7193c1c20dc in prd-work/inventory.json (only under gaps.frontend_ids_with_no_automation: its export was never in the repo until this PR) |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-document.apply-suggestion~legal-document.l.artifact  (cases.md)
     legal-document.apply-suggestion.r.apply-writes-into-the-live-document  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.a-legal-admin-runs-and-applies  proves: legal-document.run-playbook.r.a-run-checks-the-document-as-word-does, legal-document.apply-suggestion.r.apply-writes-into-the-live-document
     proof.apply-as-a-tracked-change  proves: legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.r.history, legal-document.apply-suggestion~legal-document.l.artifact
     proof.apply-without-tracking  proves: legal-document.apply-suggestion.r.apply-writes-into-the-live-document
     proof.apply-with-a-comment-starts-a-thread  proves: legal-document.apply-suggestion.r.the-comment-is-a-thread, legal-document.apply-suggestion.r.apply-writes-into-the-live-document
     proof.an-older-version-added-since-takes-an-apply  proves: legal-document.apply-suggestion.r.apply-works-on-the-version-on-show, legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion.r.history
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:review-original-covers-suggestion | a clause row's original covers every sentence its suggestion rewrites (the whole paragraph when it carries over a neighbour), and the review and drafting prompts forbid repeating a sentence outside it, in all 8 copies; done on orbit UAT as v15 (deployed 2026-11-11); searched: original: ct in the automation | backend | automation: LB \| review.analyse_document | legal-document.apply-suggestion.r.apply-writes-into-the-live-document | proof.apply-without-tracking | none | automation | ua:automation-agent | none: one row per clause of one review | none |
| task:test-a-legal-admin-runs-and-applies | a legal admin runs the playbook on the paragraph and applies the Scope card; the rewritten sentence appears once in the live doc | test | test: a legal admin runs and applies | legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion~legal-document.l.artifact | proof.a-legal-admin-runs-and-applies | task:review-original-covers-suggestion | test | ua:automation-agent | none: one document | none |
| task:test-apply-as-a-tracked-change | Apply as tracked change on the Scope card: the redline edits the sentence in place, and after accepting it the sentence appears once | test | test: apply as a tracked change | legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion~legal-document.l.artifact | proof.apply-as-a-tracked-change | task:review-original-covers-suggestion | test | ua:automation-agent | none: one document | none |
| task:test-apply-without-tracking | Apply without tracking on the Scope card: the paragraph holds the suggestion once, with no leftover copy of the old sentence | test | test: apply without tracking | legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion~legal-document.l.artifact | proof.apply-without-tracking | task:review-original-covers-suggestion | test | ua:automation-agent | none: one document | none |
| task:test-apply-with-a-comment-starts-a-thread | Apply with comment on the Scope card: the comment thread sits on the new words, and the sentence appears once | test | test: apply with a comment starts a thread | legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion~legal-document.l.artifact | proof.apply-with-a-comment-starts-a-thread | task:review-original-covers-suggestion | test | ua:automation-agent | none: one document | none |
| task:test-an-older-version-added-since-takes-an-apply | on an older version added since, Apply on the Scope card writes the paragraph once into that version's live doc | test | test: an older version added since takes an apply | legal-document.apply-suggestion.r.apply-writes-into-the-live-document, legal-document.apply-suggestion~legal-document.l.artifact | proof.an-older-version-added-since-takes-an-apply | task:review-original-covers-suggestion | test | ua:automation-agent | none: one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-document.apply-suggestion~legal-document.l.artifact | Apply still writes into the same live doc; only which words the card's original covers changes | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "text: ct, original: ct" | Apply on a reviewed clause | task:test-apply-without-tracking |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 200 | fe:data/bindings.ts:113 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | fe:data/intakeRecords.ts:2411 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | fe:data/intakeRecords.ts:2639 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | fe:data/intakeRecords.ts:2648 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | fe:data/intakeRecords.ts:2717 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:814 | legal_request | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:914 | legal_template | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_8.json:792 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_8.json:847 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_8.json:902 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json:358 | legal_request | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_12.json:1183 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_12.json:1277 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:920 | legal_template | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:969 | service_hub_attachment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:1234 | OBJ_lb_routing_rule | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json:2635 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_30.json:2612 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json:445 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_3.json:445 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:939 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:1169 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_17.json:940 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_17.json:1170 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:482 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:579 | e_artifact_detail | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json:596 | OBJ_lb_playbook | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:567 | OBJ_lb_counterparty | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:620 | OBJ_lb_contract | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1061 | OBJ_lb_contract | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1344 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1393 | OBJ_lb_request_document | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1445 | OBJ_lb_document_version | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1041 | OBJ_lb_request_document | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1388 | OBJ_lb_playbook_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1447 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1759 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:769 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1012 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1106 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1171 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1219 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json:695 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1334 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1383 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1747 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2304 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2557 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2882 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2931 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3547 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3596 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json:604 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json:831 | OBJ_lb_routing_rule | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1060 | legal_request | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1131 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1174 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:829 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:651 | OBJ_lb_contract | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:854 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:1047 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:1090 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:1180 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_3.json:1223 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json:455 | legal_template | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_6.json:1306 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_6.json:1355 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_6.json:205 | legal_request | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1032 | e_asset | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1243 | e_asset | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1895 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2182 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2878 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json:1068 | e_asset | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json:1279 | e_asset | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json:1931 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json:2218 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_27.json:2914 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_31.json:2338 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json:1124 | OBJ_lb_playbook_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json:1537 | OBJ_lb_contract_review_clause | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json:562 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_3.json:566 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_3.json:693 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:559 | unknown | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:682 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:785 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:959 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:347 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json:398 | legal_email | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:501 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:813 | legal_email | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1464 | legal_email | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1535 | legal_email | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json:204 | legal_email | left out: this change reads no list; it only changes the words one review row keeps |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_8.json:878 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json:576 | legal_comment | left out: this change reads no list; it only changes the words one review row keeps |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:708 | legal_document | left out: this change reads no list; it only changes the words one review row keeps |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:763 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |
| 100 | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json:452 | legal_activity | left out: this change reads no list; it only changes the words one review row keeps |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
