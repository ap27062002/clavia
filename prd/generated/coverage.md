---
id: book.gen-coverage
kind: generated
title: Coverage
status: generated
---

# Coverage

Made by `build.py`. Do not edit by hand.

Things: 2. Actions: 9. Rules: 83 (conflict 1, decided 27, removed 5, today 44, unknown 6). Ripple rows: 13. Part-way rows: 2. Questions: 57.

## Per part

| part | rules | open | questions |
|---|---|---|---|
| part-0-front | 0 | 0 | 5 |
| part-4-requests | 83 | 7 | 52 |

## Per page

| page | rules | open | questions |
|---|---|---|---|
| part-0-front/features.md | 0 | 0 | 3 |
| part-0-front/goals-duties-cost.md | 0 | 0 | 2 |
| part-4-requests/kinds-request-activity-kind.md | 0 | 0 | 2 |
| part-4-requests/obj-lb-request/00-about.md | 3 | 0 | 11 |
| part-4-requests/obj-lb-request/add-stakeholder.md | 3 | 0 | 3 |
| part-4-requests/obj-lb-request/assign.md | 3 | 3 | 2 |
| part-4-requests/obj-lb-request/delete.md | 4 | 1 | 3 |
| part-4-requests/obj-lb-request/follow.md | 3 | 1 | 3 |
| part-4-requests/obj-lb-request/lb-intake-change-status.md | 18 | 0 | 4 |
| part-4-requests/obj-lb-request/lb-intake-check-details.md | 6 | 1 | 2 |
| part-4-requests/obj-lb-request/lb-intake-create-request.md | 10 | 0 | 4 |
| part-4-requests/obj-lb-request/lb-intake-route-request.md | 9 | 0 | 6 |
| part-4-requests/obj-lb-request-activity/00-about.md | 7 | 0 | 6 |
| part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | 17 | 1 | 6 |

## Not written

Things and actions the code has and this book leaves out on purpose. Each row comes from the 'Not written' table on the features page.

| id | what | reason | page |
|---|---|---|---|
| e-artifact-detail | the artifact shape an import reads | not-written: an import-only shape in Playbooks, outside this run | part-0-front/features.md |
| e-playbook | the playbook shape an import reads | not-written: an import-only shape in Playbooks, outside this run | part-0-front/features.md |
| obj-lb-connector | the channels asks arrive on, and whether each is listening | not-written: the channel record belongs to Settings, with the five steps that happen to every ask | part-0-front/features.md |
| obj-lb-contract | a contract once a request turns into one | not-written: a Contracts record, outside this run | part-0-front/features.md |
| obj-lb-contract-review-clause | one clause of a contract under review | not-written: a Contracts record, outside this run | part-0-front/features.md |
| obj-lb-contract-review-clause.lb-review-decide-clause | accept or reject one clause | not-written: a Contracts action, outside this run | part-0-front/features.md |
| obj-lb-contract-review-clause.lb-review-start | start a clause-by-clause review | not-written: a Contracts action, outside this run | part-0-front/features.md |
| obj-lb-contract.lb-contract-open-from-request | open a contract from a request | not-written: it writes a Contracts record, outside this run | part-0-front/features.md |
| obj-lb-contract.lb-playbook-match-contract | match a contract to a playbook | not-written: it writes a Contracts record, outside this run | part-0-front/features.md |
| obj-lb-counterparty | the other side of a request, with its registered details | not-written: the Details tab reads it; its own page waits for the part that owns parties | part-0-front/features.md |
| obj-lb-deal | the opportunity a request hangs off | not-written: it arrives from Salesforce and nothing in this run writes it | part-0-front/features.md |
| obj-lb-document-version | one saved version of a document | not-written: documents are out this run, as feat.intake-documents says. The table is still written: `LB \| intake.create_request` inserts the first version of each attached document, which is described on [obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md) | part-0-front/features.md |
| obj-lb-member | a person in the company, in legal or in the business | not-written: a Settings record; this run reads it to name a submitter and an assignee, and never writes it | part-0-front/features.md |
| obj-lb-playbook | the rules legal negotiates by | not-written: a Playbooks record, outside this run | part-0-front/features.md |
| obj-lb-playbook-clause | one clause of a playbook | not-written: a Playbooks record, outside this run | part-0-front/features.md |
| obj-lb-playbook-version | one published version of a playbook | not-written: a Playbooks record, outside this run | part-0-front/features.md |
| obj-lb-playbook-version.lb-playbook-publish | publish a playbook version | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-archive-archive | archive a playbook | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-archive-delete | delete a playbook | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-archive-unarchive | bring an archived playbook back | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-duplicate | copy a playbook | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-import-from-eb | import playbooks from the reference | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-on-clause-change | keep a playbook in step with its clauses | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-playbook.lb-playbook-restore-version | go back to an earlier playbook version | not-written: a Playbooks action, outside this run | part-0-front/features.md |
| obj-lb-request-activity.lb-review-complete | record that a review finished | not-written: it writes a part-4 table from a part-7 job. The row it writes is one ordinary activity row, described on [obj-lb-request-activity/00-about.md](../part-4-requests/obj-lb-request-activity/00-about.md); what the action itself does belongs with the contract review it closes, which is outside this run. The planner raised this as a must-ask and named this as the default, and the default was taken on 2026-10-28 rather than spent as a PM question | part-0-front/features.md |
| obj-lb-request-document | a document on a request, with its versions | not-written: documents are out this run, as feat.intake-documents says. The table is still written: `LB \| intake.create_request` inserts one row of it per attachment, which is described on [obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md) | part-0-front/features.md |
| obj-lb-routing-rule | the ordered rules that decide owner, handling and due date | not-written: the rule record belongs to Settings; this run writes only the action that runs the rules over a request | part-0-front/features.md |
| obj-lb-workspace | the one row that holds the workspace's own defaults | not-written: a Settings record; nothing in this run writes it | part-0-front/features.md |
