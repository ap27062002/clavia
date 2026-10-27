# OBJ_lb_* build report: Legal Brain, orbit UAT

Date: 2026-10-27 · Solution: Legal Brain (`e_6ad809ea14919005cd488483`) · Requested from the "Legal Brain app flow and architecture" session, approved by Sujal in chat.

**Status: schemas created and linked. SEED NOT RUN.** Sujal put seeding on hold mid-run ("dont seed the data yet"), so every `OBJ_lb_*` object has 0 rows.

All 15 objects use store MONGO, tag `Nebula`, `skipPermissionsFilter: false`, `external: false`. Every index reads back with build status SUCCESS. Every lookup (`metadata.referenceKeys`) targets an `OBJ_lb_*` object. The only `OBJ_clavia_` text left in a copy is its own description note, "Copied from OBJ_clavia_x (schema only)".

## Per object

| Copy | Name | Fields | Changes applied | Lookups → target | Indexes (status) | Rows | Linked to Legal Brain |
|---|---|---|---|---|---|---|---|
| OBJ_lb_member | LB Member | 15 | dropped app_json, app_order | invited_by → OBJ_lb_member | none (same as source) | 0 (seed held) | yes |
| OBJ_lb_counterparty | LB Counterparty | 13 | none (no app_* fields) | none | none | 0 | yes |
| OBJ_lb_deal | LB Deal | 8 | none | counterparty → OBJ_lb_counterparty, owner → OBJ_lb_member | none | 0 | yes |
| OBJ_lb_workspace | LB Workspace | 17 | dropped app_json | none | none | 0 | yes |
| OBJ_lb_connector | LB Connector | 36 | dropped app_json, app_order | connected_by → OBJ_lb_member | none | 0 | yes |
| OBJ_lb_playbook | LB Playbook | 11 | dropped app_json, app_order; added applies_to (multi-select: nda, contract_review, drafting, advice, termination, privacy, signature, taken from OBJ_clavia_request.type), source_eb_playbook_id, source_eb_artifact_id (string, not unique) | owner → OBJ_lb_member | status_updated (status, updated_at) SUCCESS | 0 | yes |
| OBJ_lb_playbook_clause | LB Playbook Clause | 17 | none | playbook → OBJ_lb_playbook | playbook_clause_order (playbook, clause_order) SUCCESS | 0 | yes |
| OBJ_lb_playbook_version | LB Playbook Version | 8 | none | playbook → OBJ_lb_playbook, by → OBJ_lb_member | playbook_number_unique (playbook, number) unique, SUCCESS | 0 | yes |
| OBJ_lb_routing_rule | LB Routing Rule | 8 | dropped app_json, app_order; conditions help now says values are picklist CODES of OBJ_lb_request (type, team, paper, source), free text for where/mentions, a number for value | assign_to → OBJ_lb_member | by_order (rule_order) SUCCESS | 0 | yes |
| OBJ_lb_request | LB Request | 45 | dropped app_json, app_order; added missing_details (string[]), overdue_notified_at, completed_at (date-time, epoch), thread_ref {channel, thread_id, message_id, url, from_address} | counterparty → OBJ_lb_counterparty, deal → OBJ_lb_deal, submitter → OBJ_lb_member, assignee → OBJ_lb_member, rule → OBJ_lb_routing_rule | status_due, assignee_due, submitter_created, created_desc: all SUCCESS (source's 4 kept) | 0 | yes |
| OBJ_lb_request_activity | LB Request Activity | 18 | request now optional; added contract (lookup); help on both: "exactly one of request or contract is set" | request → OBJ_lb_request, who → OBJ_lb_member, version_ref → OBJ_lb_document_version, contract → OBJ_lb_contract | request_seq SUCCESS, contract_seq (contract, seq) SUCCESS | 0 | yes |
| OBJ_lb_request_document | LB Request Document | 10 | request now optional; added contract (lookup) | request → OBJ_lb_request, contract → OBJ_lb_contract | request_order SUCCESS, contract_order (contract, doc_order) SUCCESS | 0 | yes |
| OBJ_lb_document_version | LB Document Version | 15 | none | document → OBJ_lb_request_document, by → OBJ_lb_member | document_number (document, number) unique, SUCCESS | 0 | yes |
| OBJ_lb_contract | LB Contract | 26 | dropped app_json, app_order, review_source_json, review_extra_json, activity, files; added request, playbook (lookups), review_playbook_version (integer), completed_at, cancelled_at (date-time, epoch); status gains cancelled "Cancelled"; playbook_key kept with help "legacy, use playbook"; first_pass_flags kept | requester → OBJ_lb_member, counterparty → OBJ_lb_counterparty, request → OBJ_lb_request, playbook → OBJ_lb_playbook | status_updated SUCCESS, request SUCCESS, playbook_status SUCCESS | 0 | yes |
| OBJ_lb_contract_review_clause | LB Contract Review Clause | 26 | added playbook_clause (lookup), decision (open, tracked, clean, comment, accepted, dismissed; default open), decided_by (lookup), decided_at (date-time, epoch); status gains unscored "Not graded yet"; rule kept | contract → OBJ_lb_contract, playbook_clause → OBJ_lb_playbook_clause, decided_by → OBJ_lb_member | contract_n SUCCESS, playbook_clause_status SUCCESS | 0 | yes |

## Source objects unchanged

I re-counted `OBJ_clavia_*` after the build. The counts are identical to before: member 20, counterparty 12, deal 12, workspace 1, connector 22, playbook 5, playbook_clause 58, playbook_version 14, routing_rule 8, request 14, request_activity 119, request_document 16, document_version 27, contract 12, contract_review_clause 46. Nothing was written to them; they were only read.

## Deviations from the brief

1. **No lookup was turned into text.** No source lookup on these 15 objects points outside the set. template_key, template_keys and source_template were already plain strings, and there are no approvals, signers or deal-team lookups on them.
2. **Seed, transforms and record spot-checks were not run.** Sujal held the seed. That covers: rows copied with the same keys; contract.playbook and review_playbook_version filled; contract.activity[] and files[] turned into activity and document rows; review_clause.playbook_clause and decision; routing condition codes; playbook.applies_to. It also means the brief's 3-records-per-object spot check could not be done.
3. **Choices the brief left open:**
   - New fields sit next to related fields.
   - New index names: request, playbook_status, playbook_clause_status, status_updated (playbook), contract_seq, contract_order.
   - The new playbook index is (status asc, updated_at asc). The kept contract index stays (status asc, updated_at desc).
4. **Some titles and help still say "Clavia"**, because field titles and help were copied word for word. Examples: the playbook_version.snapshot help, and the "Clavia, end to end" handling option title.

## Needs confirmation

- **captureReporting is off on all 15 copies.** The sources have it on. With it off, Analytics/SQL can't see LB rows, and only rows saved after it is switched on reach Analytics. So decide **before** seeding.
- **Routing-rule "value" conditions are strings** (`values: string[]`, kept as the source shape), so a number like 50000 is stored as "50000". Changing it to a number means changing the schema.
- **Some rules can't be enforced by storage:** "exactly one of request or contract" on activity and document rows, and first_pass_flags being bounded by the clause count. An automation has to enforce them.
