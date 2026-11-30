---
id: cases.lb-1157-gated-submit-and-route-fixes
kind: cases
slice: slice.lb-1157-gated-submit-and-route-fixes
change: chg.2026-11-30.lb-1157-gated-submit-and-route-fixes
status: draft
---

# Cases: slice.lb-1157-gated-submit-and-route-fixes

## 1. What changes
Two automations on QA, already built and deployed by engineering on 2026-11-30: Legal Intake | Create Request (gated) v74 and Legal Intake | Route Request v31. Nothing in app/ changes. No stored field changes shape; the due source gains the word default, which the column already allows (a plain string).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request | legal-intake-settings | domain | the gated submit and Route Request are its server side | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | the Clavia line carries no handle; Route Request's assign line now names Clavia with the asker in onBehalfOf, copied onto the line, not pointed at | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]" |
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | ripple | legal-request.l.submitter | keep | keep | a browser call now copies the signed-in person's name and email; the platform user record is never written | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString()," |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | ripple | legal-request.l.templates | keep | keep | unchanged: the gated run's papers step was already there; only the count after it is new | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1308: read the documents the request now holds, after the papers step" |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the kept Clavia line still points at the request it opened | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.f.ev | part-way | legal-activity.f.ev | keep | keep | requests made before 2026-11-30 keep the thread, count and due date they have, and nothing is written back to them by a run; but Re-route calls the same Route Request, so re-routing an older request with no due date and no rule that fits now gives it a default due date counted from the re-route | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" |

## 5. Step kind rows
None: no list of kinds with an outside effect is edited.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | keep | the opening Clavia line is kept and its words and rule are written from Route Request's outcome; no extra line is added | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1157: keep Clavia's opening line and give it the routing outcome" |
| legal-intake-settings.legal-intake-create-request~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | keep | the request's thread is its history; unchanged in shape | none | two-way | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'clavia', rule: ruleLine" |
| legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | history | legal-intake-settings.history.none | copies nothing; personal none | keep | nothing on the settings row is written by these fixes; legalAccess is only read | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "List legalSide = idsIn(asMap(value('legal_access')).legalSideRoleIds)" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.k.legal-raised-gets-clavia-line | other | legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing | no routing line | unknown | the gated run now keeps a Clavia line on a request legal raises, which the PM's rule does not allow | q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | one-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "gave this to " |
| legal-intake-settings.legal-intake-create-request.k.side-role-read-fails-closed | other | legalAccess.legalSideRoleIds | keep | keep | an empty legalSideRoleIds or a failed roles read makes the caller not legal, so the request is routed as a business request (dec.2026-11-30.legal-on-create-is-the-legal-side-role) | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1154: read the caller's roles in the app (a failed read holds no role)" |
| legal-intake-settings.legal-intake-create-request.k.channel-call-keeps-sender | other | legal-request.f.submitter | keep | keep | a call the run resolves as a channel call keeps the sender it names; any other call is filed as the caller, which also stops a legal admin filing for a business person (dec.2026-11-30.a-browser-files-as-the-signed-in-person) | q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name | one-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString()," |
| legal-intake-settings.legal-intake-create-request.k.count-read-fails | other | legal-request.f.document-count | keep | keep | a failed read of the documents keeps Create Request's own count | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_74.json "LB-1308: write the count on the request row" |
| legal-intake-settings.legal-intake-create-request.k.asked-date-wins | other | legal-request.f.due-source | keep | keep | a date the person asked for is kept with the source requester; the three working days apply only with no rule and no asked date | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_31.json "dueSource = 'default'" |

## 8. Questions
| question | rows | door | who |
|---|---|---|---|
| q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name | legal-intake-settings.legal-intake-create-request.k.channel-call-keeps-sender | one-way | the PM, Apoorva Ankit |
| q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | legal-intake-settings.legal-intake-create-request.k.legal-raised-gets-clavia-line | one-way | the PM, Apoorva Ankit |
