---
id: book.gen-coverage
kind: generated
title: Coverage
status: generated
---

# Coverage

Made by `build.py`. Do not edit by hand.

Things: 5. Actions: 22. Rules: 173 (conflict 4, decided 27, removed 5, today 130, unknown 7). Ripple rows: 21. Part-way rows: 9. Questions: 69.

## Per part

| part | rules | open | questions |
|---|---|---|---|
| part-0-front | 0 | 0 | 6 |
| part-1-chat | 83 | 3 | 12 |
| part-4-requests | 82 | 7 | 49 |
| conventions | 8 | 1 | 2 |

## Per page

| page | rules | open | questions |
|---|---|---|---|
| part-0-front/features.md | 0 | 0 | 4 |
| part-0-front/goals-duties-cost.md | 0 | 0 | 2 |
| part-1-chat/canvas/00-about.md | 9 | 2 | 3 |
| part-1-chat/canvas/close.md | 4 | 0 | 0 |
| part-1-chat/canvas/open-playbook.md | 4 | 0 | 0 |
| part-1-chat/canvas/open-request.md | 3 | 0 | 0 |
| part-1-chat/canvas/set-expanded.md | 4 | 0 | 1 |
| part-1-chat/canvas/set-version.md | 6 | 1 | 0 |
| part-1-chat/canvas/set-width.md | 4 | 0 | 1 |
| part-1-chat/chat-thread/00-about.md | 4 | 0 | 3 |
| part-1-chat/chat-thread/ask.md | 17 | 0 | 2 |
| part-1-chat/chat-thread/playbook-thread.md | 3 | 0 | 0 |
| part-1-chat/chat-thread/remove.md | 4 | 0 | 0 |
| part-1-chat/chat-thread/rename.md | 6 | 0 | 0 |
| part-1-chat/chat-thread/request-thread.md | 2 | 0 | 0 |
| part-1-chat/chat-thread/seed.md | 3 | 0 | 0 |
| part-1-chat/chat-thread/start.md | 5 | 0 | 0 |
| part-1-chat/chat-turn/00-about.md | 5 | 0 | 2 |
| part-4-requests/kinds-request-activity-kind.md | 0 | 0 | 2 |
| part-4-requests/obj-lb-request/00-about.md | 3 | 0 | 9 |
| part-4-requests/obj-lb-request/add-stakeholder.md | 3 | 0 | 3 |
| part-4-requests/obj-lb-request/assign.md | 3 | 3 | 2 |
| part-4-requests/obj-lb-request/delete.md | 4 | 1 | 3 |
| part-4-requests/obj-lb-request/follow.md | 3 | 1 | 3 |
| part-4-requests/obj-lb-request/lb-intake-change-status.md | 18 | 0 | 4 |
| part-4-requests/obj-lb-request/lb-intake-check-details.md | 6 | 1 | 2 |
| part-4-requests/obj-lb-request/lb-intake-create-request.md | 10 | 0 | 4 |
| part-4-requests/obj-lb-request/lb-intake-route-request.md | 9 | 0 | 6 |
| part-4-requests/obj-lb-request-activity/00-about.md | 7 | 0 | 5 |
| part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | 16 | 1 | 6 |
| conventions/money.md | 4 | 1 | 0 |
| conventions/not-built-yet.md | 4 | 0 | 2 |

## Not written

Things and actions the code has and this book leaves out on purpose. Each row comes from the 'Not written' table on the features page.

| id | what | reason | page |
|---|---|---|---|
| e-ai-agent-conversation-state | the platform's record of which agent is answering in a chat | not-written: two Legal automations read one field of it to ask whether the agent is in that chat, and nothing writes the row. The master chat answers under a name with nothing behind it | part-0-front/features.md |
| e-artifact-detail | the platform's stored canvas record, for a document editor and a playbook viewer | not-written: it is the other chat surface's canvas, read by an Intake automation as well as by the playbook import, so it is neither import-only nor only Playbooks'. The master chat's own canvas stores nothing | part-0-front/features.md |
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
| service-hub-case | the platform's own stored chat conversation | not-written: it is the other chat surface's, not the master chat's. Nothing in this app's code names it; one Legal automation renames the case after the draft request it belongs to. The master chat has no stored conversation of any kind, which is q.chat-is-not-stored | part-0-front/features.md |
| service-hub-message | the turns stored against one of those conversations | not-written: the other chat surface's too, keyed by its case. A Legal automation reads the ten newest; the turns themselves are written by a platform automation and never by this app | part-0-front/features.md |
