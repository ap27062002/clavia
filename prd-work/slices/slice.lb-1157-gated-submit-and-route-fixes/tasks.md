---
id: tasks.lb-1157-gated-submit-and-route-fixes
kind: tasks
slice: slice.lb-1157-gated-submit-and-route-fixes
change: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
planned_by: lb-build-lb-1157
status: draft
---

# Tasks: slice.lb-1157-gated-submit-and-route-fixes

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-submit.scope.key-and-draft | features.md |
| rows to build | 5 rules, 11 cases rows | chg.md, cases.md |
| build items | 2 | section 2 |
| layers | 1 | automation; app/ unchanged |
| data moves | 0 | nothing is written back to old requests |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake Create Request (gated) | automation | Clavia line kept, side-role read, submitter name, document count | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" | 6ae307518ca2527ac1dab5bb |
| automation: Legal Intake Route Request | automation | assign line as Clavia, default due date | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "dueSource = 'default'" | 6ae3110f56c6807dc1e6dbdf |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:backend-clavia-line | keep Clavia's opening line and give it Route Request's outcome; Route Request records its line as Clavia with the asker in onBehalfOf (done on QA 2026-11-30 (gated v74, Route v31)) | backend | automation: Legal Intake Create Request (gated) | legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request~legal-activity.l.who, legal-intake-settings.legal-intake-create-request~legal-activity.history.thread, legal-intake-settings.legal-intake-create-request~legal-activity.l.request | proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned, proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed | none | automation | ua:automation-agent | none: one request per call | none |
| task:backend-side-role | legal = the caller's app roles hold a legalAccess.legalSideRoleIds id; fails closed (done on QA 2026-11-30 (gated v74)) | backend | automation: Legal Intake Create Request (gated) | legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once, legal-intake-settings.legal-intake-create-request.k.side-role-read-fails-closed, legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it, proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it | none | automation | ua:automation-agent | none: one request per call | none |
| task:backend-submitter | submitter name and email are the caller's only on a channel call (done on QA 2026-11-30 (gated v74)) | backend | automation: Legal Intake Create Request (gated) | legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person, legal-intake-settings.legal-intake-create-request.k.channel-call-keeps-sender, legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person | none | automation | ua:automation-agent | none: one request per call | none |
| task:backend-count | after the papers step, write the documents the request holds as its count (done on QA 2026-11-30 (gated v74)) | backend | automation: Legal Intake Create Request (gated) | legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds, legal-intake-settings.legal-intake-create-request.k.count-read-fails, legal-intake-settings.legal-intake-create-request~legal-request.l.templates | proof.legal-intake-the-count-is-the-papers-the-request-holds | none | automation | ua:automation-agent | none: one request per call | none |
| task:backend-default-due | no rule and no asked date: due 17:00 on the third working day, source default (done on QA 2026-11-30 (Route v31)) | backend | automation: Legal Intake Route Request | legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days, legal-intake-settings.legal-intake-create-request.k.asked-date-wins, legal-intake-settings.legal-intake-create-request~legal-activity.f.ev, legal-intake-settings.legal-intake-create-request~legal-request.history.activity | proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days | none | automation | ua:automation-agent | none: one request per call | none |
| task:test-backend-qa | the proofs run against the real automations on QA (test runs 6b0c92e991f33f70ab7e29a1, 6b0c925da101da58109cfff6, 6b0c92fda101da58109dc813, 6b0c9298a101da58109d67a2) (done on QA 2026-11-30; a real submit as a lawyer is owed) | test | test: legal-intake-create-request on QA | legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once, legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person, legal-intake-settings.legal-intake-create-request.r.the-count-is-the-documents-the-request-holds, legal-intake-settings.legal-intake-create-request.r.no-rule-and-no-date-is-due-in-three-working-days | proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned, proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed, proof.legal-intake-a-lawyer-raises-her-own-request-and-holds-it, proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it, proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person, proof.legal-intake-the-count-is-the-papers-the-request-holds, proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days | task:backend-clavia-line | test | ua:automation-agent | none: one request per call | task:backend-default-due |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.k.legal-raised-gets-clavia-line | waits on the PM: q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "gave this to " | a lawyer submits her own request | task:test-backend-qa |

## 5. Read limits
None: each run reads one request's documents and one caller's roles.

## 6. Notes for the person
- Built and deployed on QA by engineering before this slice was written; the tasks record what was done. The repo export, the book and the gap rows are this PR.
- The three new proof rows are draft: the proofs step for feat.intake-submit should review and agree them.
- proof.legal-intake-a-request-legal-raises-is-not-routed now fails on QA (a Clavia line is kept); it waits on the PM's answer.
- A real submit as a first-level lawyer on QA is owed (a test run cannot run as another user).
