---
id: tasks.legal-request-followers
kind: tasks
slice: slice.legal-request-followers
change: chg.2026-11-11.legal-request-followers
planned_by: planner-lb337
status: draft
skill_version: git:none files:e3b0c442
---

# Tasks: slice.legal-request-followers

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-work | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 35 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 27 | section 4 |
| rows to build | 8 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 16 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 16 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake \| Update Field | automation | the followers case is taken out, so the field falls to the refusal | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" | 6adca4097922217b4163b717 |
| code-app: intake data types | page | the app's Update Field field type no longer offers followers | fe:data/automationTypes.ts "export type LegalUpdateFieldName =" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-activity.legal-intake-update-field~legal-activity.l.request  (cases.md)
     legal-activity.legal-intake-update-field~legal-activity.l.who  (cases.md)
     legal-activity.legal-intake-update-field~legal-request.l.assignee  (cases.md)
     legal-activity.legal-intake-update-field~legal-request.l.followers  (cases.md)
     legal-activity.legal-intake-update-field~legal-request.l.main-document  (cases.md)
     legal-request.legal-intake-update-draft~legal-request.l.submitter  (cases.md)
     legal-request.legal-intake-update-draft~legal-request.l.draft-case  (cases.md)
     legal-request.legal-intake-update-draft~legal-request.l.templates  (cases.md)
     legal-request.legal-intake-update-draft~legal-request.l.deal-crm  (cases.md)
     legal-request.legal-intake-update-draft~legal-request.l.contact-crm  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-request.l.submitter  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-request.l.templates  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-activity.l.request  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-activity.l.who  (cases.md)
     legal-activity.legal-intake-update-field~legal-activity.history.thread  (cases.md)
     legal-activity.legal-intake-update-field~legal-request.history.activity  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-activity.history.thread  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-request.history.activity  (cases.md)
     legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none  (cases.md)
     legal-activity.legal-intake-update-field.k.old-followers-kept  (cases.md)
     legal-activity.legal-intake-update-field.r.followers-is-the-whole-list  (chg.md changed)
     legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other  (chg.md changed)
     legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line  (chg.md changed)
     legal-request.f.followers  (chg.md changed)
     legal-request.f.pipe  (chg.md changed)
     legal-request.f.main-document-id  (chg.md changed)
     legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both  (chg.md changed)
     obj-lb-request.r.history-keeps-its-names-and-masks-free-text  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request-activity.r.names-are-kept-then-erased  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request.history.submitted  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request.history.status-moves  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request.history.routed  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request-activity.f.who-label  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request-activity.f.rule-text  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     obj-lb-request-activity.history.timeline  (dec.2026-10-28.history-keeps-a-name-until-erasure)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:update-field-drops-followers-case | take the followers case out of Update Field, so field followers is refused with the default "field followers cannot be changed here" and nothing is stored | backend | automation: Legal Intake \| Update Field | legal-activity.legal-intake-update-field~legal-request.l.followers, legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-request.f.followers | none | none | automation | ua:automation-agent | none: reads one request row | q.legal-request-old-followers-kept |
| task:update-field-knows-twenty-names | Update Field knows twenty field names, contact among them, and refuses any other; its input description is left as it is | backend | automation: Legal Intake \| Update Field | legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other, legal-request.f.pipe, legal-request.f.main-document-id | none | task:update-field-drops-followers-case | automation | ua:automation-agent | none: reads one request row | none |
| task:update-field-silent-fields | two of the twenty fields, the main document and the obligations, still write no activity line; nothing else changes | backend | automation: Legal Intake \| Update Field | legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | none | task:update-field-knows-twenty-names | automation | ua:automation-agent | none: reads one request row | none |
| task:app-type-drops-followers | drop followers from LegalUpdateFieldName and LegalUpdateFieldInput in automationTypes.ts, and fix the comments in intakeActions.ts and intakeRecords.ts; the deal team stays the one list; searched: followers in app/src | frontend | code-app: intake data types | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | none | task:update-field-drops-followers-case | page | ua:code-app-agent | none: a type, reads no data | none |
| task:recheck-update-field-links | re-check rows the change does not build: legal-activity.l.request, legal-activity.l.who, legal-request.l.assignee, legal-request.l.main-document, legal-activity.history.thread, legal-request.history.activity | test | test: recheck-update-field-links | legal-activity.legal-intake-update-field~legal-activity.l.request, legal-activity.legal-intake-update-field~legal-activity.l.who, legal-activity.legal-intake-update-field~legal-request.l.assignee, legal-activity.legal-intake-update-field~legal-request.l.main-document, legal-activity.legal-intake-update-field~legal-activity.history.thread, legal-activity.legal-intake-update-field~legal-request.history.activity | none | task:update-field-drops-followers-case | test | ua:automation-agent | none: one QA request per run | none |
| task:recheck-update-draft-links | re-check rows the change does not build: legal-request.l.submitter, legal-request.l.draft-case, legal-request.l.templates, legal-request.l.deal-crm, legal-request.l.contact-crm | test | test: recheck-update-draft-links | legal-request.legal-intake-update-draft~legal-request.l.submitter, legal-request.legal-intake-update-draft~legal-request.l.draft-case, legal-request.legal-intake-update-draft~legal-request.l.templates, legal-request.legal-intake-update-draft~legal-request.l.deal-crm, legal-request.legal-intake-update-draft~legal-request.l.contact-crm | none | task:update-field-drops-followers-case | test | ua:automation-agent | none: one QA request per run | none |
| task:recheck-create-request-links | re-check rows the change does not build: legal-request.l.submitter, legal-request.l.templates, legal-activity.l.request, legal-activity.l.who, legal-activity.history.thread, legal-request.history.activity | test | test: recheck-create-request-links | legal-intake-settings.legal-intake-create-request~legal-request.l.submitter, legal-intake-settings.legal-intake-create-request~legal-request.l.templates, legal-intake-settings.legal-intake-create-request~legal-activity.l.request, legal-intake-settings.legal-intake-create-request~legal-activity.l.who, legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-request.history.activity | none | task:update-field-drops-followers-case | test | ua:automation-agent | none: one QA request per run | none |
| task:recheck-old-followers-and-names | re-check rows the change does not build: legal-activity.legal-intake-update-field.k.old-followers-kept, legal-intake-settings.history.none, obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request-activity.r.names-are-kept-then-erased, obj-lb-request.history.submitted, obj-lb-request.history.status-moves | test | test: recheck-old-followers-and-names | legal-activity.legal-intake-update-field.k.old-followers-kept, legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none, obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request-activity.r.names-are-kept-then-erased, obj-lb-request.history.submitted, obj-lb-request.history.status-moves | none | task:update-field-drops-followers-case | test | ua:automation-agent | none: one QA request per run | q.legal-request-old-followers-kept |
| task:recheck-history-names | re-check rows the change does not build: obj-lb-request.history.routed, obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.history.timeline | test | test: recheck-history-names | obj-lb-request.history.routed, obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.history.timeline | none | task:update-field-drops-followers-case | test | ua:automation-agent | none: one QA request per run | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.l.request | the change does not touch this link; the code does what the book says | see legal-activity.legal-intake-update-field~legal-activity.l.request | an Update Field call for title on a QA request, beside the followers call | task:recheck-update-field-links |
| legal-activity.legal-intake-update-field~legal-activity.l.who | the change does not touch this link; the code does what the book says | see legal-activity.legal-intake-update-field~legal-activity.l.who | an Update Field call for title on a QA request, beside the followers call | task:recheck-update-field-links |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | the change does not touch this link; the code does what the book says | see legal-activity.legal-intake-update-field~legal-request.l.assignee | an Update Field call for title on a QA request, beside the followers call | task:recheck-update-field-links |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | the change does not touch this link; the code does what the book says | see legal-activity.legal-intake-update-field~legal-request.l.main-document | an Update Field call for title on a QA request, beside the followers call | task:recheck-update-field-links |
| legal-request.legal-intake-update-draft~legal-request.l.submitter | Update Draft is not changed; it still starts the followers list empty | see legal-request.legal-intake-update-draft~legal-request.l.submitter | a draft made through Submit with AI on the test tenant | task:recheck-update-draft-links |
| legal-request.legal-intake-update-draft~legal-request.l.draft-case | Update Draft is not changed; it still starts the followers list empty | see legal-request.legal-intake-update-draft~legal-request.l.draft-case | a draft made through Submit with AI on the test tenant | task:recheck-update-draft-links |
| legal-request.legal-intake-update-draft~legal-request.l.templates | Update Draft is not changed; it still starts the followers list empty | see legal-request.legal-intake-update-draft~legal-request.l.templates | a draft made through Submit with AI on the test tenant | task:recheck-update-draft-links |
| legal-request.legal-intake-update-draft~legal-request.l.deal-crm | Update Draft is not changed; it still starts the followers list empty | see legal-request.legal-intake-update-draft~legal-request.l.deal-crm | a draft made through Submit with AI on the test tenant | task:recheck-update-draft-links |
| legal-request.legal-intake-update-draft~legal-request.l.contact-crm | Update Draft is not changed; it still starts the followers list empty | see legal-request.legal-intake-update-draft~legal-request.l.contact-crm | a draft made through Submit with AI on the test tenant | task:recheck-update-draft-links |
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | Create Request is not changed; it still starts the followers list empty | see legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | a request filed with Fill in a form on the test tenant | task:recheck-create-request-links |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | Create Request is not changed; it still starts the followers list empty | see legal-intake-settings.legal-intake-create-request~legal-request.l.templates | a request filed with Fill in a form on the test tenant | task:recheck-create-request-links |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | Create Request is not changed; it still starts the followers list empty | see legal-intake-settings.legal-intake-create-request~legal-activity.l.request | a request filed with Fill in a form on the test tenant | task:recheck-create-request-links |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | Create Request is not changed; it still starts the followers list empty | see legal-intake-settings.legal-intake-create-request~legal-activity.l.who | a request filed with Fill in a form on the test tenant | task:recheck-create-request-links |
| legal-activity.legal-intake-update-field~legal-activity.history.thread | each line still copies who acted; a refused call writes no line | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who: [userId: userId, name: userName]" | the followers call and the title call on a QA request | task:recheck-update-field-links |
| legal-activity.legal-intake-update-field~legal-request.history.activity | each line still copies who acted; a refused call writes no line | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "who: [userId: userId, name: userName]" | the followers call and the title call on a QA request | task:recheck-update-field-links |
| legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | Create Request is not changed | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "who: submitter" | a request filed with Fill in a form | task:recheck-create-request-links |
| legal-intake-settings.legal-intake-create-request~legal-request.history.activity | Create Request is not changed | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "who: submitter" | a request filed with Fill in a form | task:recheck-create-request-links |
| legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | Create Request writes no settings history | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "followers: [], linkedTo: []" | a request filed with Fill in a form | task:recheck-old-followers-and-names |
| legal-activity.legal-intake-update-field.k.old-followers-kept | keep is what the code does: no run writes the column, so old values stay; waits on q.legal-request-old-followers-kept | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" | a followers call on a QA request whose stored list is not empty | task:recheck-old-followers-and-names |
| obj-lb-request.r.history-keeps-its-names-and-masks-free-text | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request.r.history-keeps-its-names-and-masks-free-text | the followers call on a QA request writes no line | task:recheck-old-followers-and-names |
| obj-lb-request-activity.r.names-are-kept-then-erased | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request-activity.r.names-are-kept-then-erased | the followers call on a QA request writes no line | task:recheck-old-followers-and-names |
| obj-lb-request.history.submitted | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request.history.submitted | the followers call on a QA request writes no line | task:recheck-old-followers-and-names |
| obj-lb-request.history.status-moves | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request.history.status-moves | the followers call on a QA request writes no line | task:recheck-old-followers-and-names |
| obj-lb-request.history.routed | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request.history.routed | the followers call on a QA request writes no line | task:recheck-history-names |
| obj-lb-request-activity.f.who-label | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request-activity.f.who-label | the followers call on a QA request writes no line | task:recheck-history-names |
| obj-lb-request-activity.f.rule-text | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request-activity.f.rule-text | the followers call on a QA request writes no line | task:recheck-history-names |
| obj-lb-request-activity.history.timeline | named by dec.2026-10-28.history-keeps-a-name-until-erasure, which this slice follows and does not change | see obj-lb-request-activity.history.timeline | the followers call on a QA request writes no line | task:recheck-history-names |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 500 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:814 | legal_request | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json:914 | legal_template | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3547 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:920 | legal_template | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:969 | service_hub_attachment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json:1234 | OBJ_lb_routing_rule | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:939 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json:1169 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1334 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1383 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:1747 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2304 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2557 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2882 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:2931 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json:3596 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json:604 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json:831 | OBJ_lb_routing_rule | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json:455 | legal_template | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:784 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:839 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json:894 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json:358 | legal_request | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1002 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json:1096 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json:2635 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json:445 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:135 | legal_template | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:482 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:579 | e_artifact_detail | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:567 | OBJ_lb_counterparty | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:620 | OBJ_lb_contract | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1061 | OBJ_lb_contract | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1344 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1393 | OBJ_lb_request_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json:1445 | OBJ_lb_document_version | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1041 | OBJ_lb_request_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1388 | OBJ_lb_playbook_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1447 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json:1759 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:769 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1012 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1106 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1171 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json:1219 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json:695 | OBJ_lb_contract_review_clause | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae1a3c8e88be842a131fa90_2.json:496 | OBJ_lb_request_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_3.json:687 | OBJ_lb_routing_rule | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1060 | legal_request | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1131 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json:1174 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:829 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:651 | OBJ_lb_contract | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:854 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1047 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1090 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1180 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 1000 | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json:1223 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1307 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json:1356 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json:1150 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1032 | e_asset | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1243 | e_asset | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:1895 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2182 | unknown | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json:2878 | legal_comment | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json:562 | unknown | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:501 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:813 | legal_email | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1464 | legal_email | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json:1535 | legal_email | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:708 | legal_document | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json:763 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |
| 100 | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json:452 | legal_activity | left out: no follower field or deal-team check reads it, so it cannot decide anything this change does |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- task:update-field-drops-followers-case and task:recheck-old-followers-and-names wait on q.legal-request-old-followers-kept (one-way: what happens to the follower lists already stored). Built as the PR builds: keep the column.
- No agreed proof row covers this slice's rules yet (proofs: 0), so the proofs column is none and P05/P20 stop the step: write-proofs runs for feat.intake-work first.
- The followers refusal must be proved against the Update Field version live on the tenant (hp.deployed-version-is-not-v12).
