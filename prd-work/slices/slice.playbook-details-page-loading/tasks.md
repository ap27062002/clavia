---
id: tasks.playbook-details-page-loading
kind: tasks
slice: slice.playbook-details-page-loading
change: chg.2026-11-11.lb-571-page-loading
planned_by: lb571-dev-agent
status: draft
---

# Tasks: slice.playbook-details-page-loading

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-publish | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 7 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 6 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 3 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 3 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 3 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| clavia/playbooks/PlaybookDetailsPage.tsx | page | the link page's wait | fe:clavia/playbooks/PlaybookDetailsPage.tsx "Opening the playbook…" | n/a |
| clavia/artifact/viewers/PlaybookArtifact.tsx | page | gone waits for the reads | fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row" | n/a |
| clavia/shared/PageLoader.tsx | page | the request page's ring, drawn by the chats and the ask screen | fe:clavia/shared/PageLoader.tsx "rqp-page-loading" | n/a |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook  (cases.md)
     obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook  (cases.md)
     obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook  (cases.md)
     obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook  (cases.md)
     obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook  (cases.md)
     obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause  (cases.md)
     obj-lb-playbook.r.a-link-opens-one-playbook  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:link-page-and-gone | The link page says Opening the playbook…; gone waits for the reads | frontend | code-app: legal-brain | obj-lb-playbook.r.a-link-opens-one-playbook | none | none | page | ua:code-app-agent | none: adds no read | none |
| task:chats-draw-the-ring | The chats and the ask screen draw the request page's ring, through one PageLoader | frontend | code-app: legal-brain | screen.home-screen.k.before-first-answer | none | none | page | ua:code-app-agent | none: adds no read | none |
| task:vitest-and-tester-steps | Vitest for playbookIsGone; the tester's steps in the PR; browser check pending (lead) | test | code-app: legal-brain | obj-lb-playbook.r.a-link-opens-one-playbook | none | none | page | ua:code-app-agent | none: adds no read | task:link-page-and-gone |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | keep: archive is unchanged; only what shows during a read changes | see obj-lb-playbook.r.a-link-opens-one-playbook | /playbooks/<link name>/details | task:vitest-and-tester-steps |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 100 | live:clavia.read_playbooks.v7.ts:76 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json:1537 | OBJ_lb_playbook_clause | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json:1702 | OBJ_lb_playbook_version | left out: a loader adds no read and no number here decides what it shows |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json:596 | OBJ_lb_playbook | left out: a loader adds no read and no number here decides what it shows |
| 200 | fe:data/bindings.ts:113 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json:493 | OBJ_lb_playbook_version | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json:546 | OBJ_lb_playbook_clause | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json:803 | OBJ_lb_contract_review_clause | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json:951 | OBJ_lb_playbook | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json:1081 | OBJ_lb_playbook | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json:1122 | OBJ_lb_playbook | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json:1553 | OBJ_lb_playbook_clause | left out: a loader adds no read and no number here decides what it shows |
| 50 | be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json:238 | chargepoint_legal_playbook_final | left out: a loader adds no read and no number here decides what it shows |
| 14800 | be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json:448 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json:763 | OBJ_lb_playbook_clause | left out: a loader adds no read and no number here decides what it shows |
| 100 | live:ask-clavia.get_playbook_by_name.v6.ts:141 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 14800 | live:ask-clavia.get_playbook_by_name.v6.ts:302 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | live:playbook.duplicate.v2.ts:197 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 200 | live:playbook.duplicate.v2.ts:216 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | live:playbook.duplicate.v2.ts:232 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | live:playbook.publish.v3.ts:177 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | live:playbook.publish.v3.ts:196 | unknown | left out: a loader adds no read and no number here decides what it shows |
| 500 | live:playbook.publish.v3.ts:387 | unknown | left out: a loader adds no read and no number here decides what it shows |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet. Proofs are 0: this slice is checked by vitest and the tester's steps, as no agreed proofs.md row exists for these rules.
