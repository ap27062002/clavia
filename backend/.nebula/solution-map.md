# Solution map

Solution: `Legal Brain` (e_6ad809ea14919005cd488483) · tenant orbit.uat.unifyapps.com

## Entities

| Kind | Name | Id | Version | Stale |
|---|---|---|---|---|
| automation | `LB \| playbook.archive` | 6ae182ccf0959a6e5a711f6f | 0 | no |
| automation | `LB \| playbook.publish` | 6ae185a10b29da15b96fce87 | 0 | no |
| automation | `LB \| playbook.restore_version` | 6ae185a8dd4a2e2af451e16b | 0 | no |
| automation | `LB \| playbook.duplicate` | 6ae185aef0959a6e5a716110 | 0 | no |
| automation | `LB \| playbook.on_clause_change` | 6ae1882cc683b83e439326f7 | 1 | no |
| automation | `LB \| playbook.match_contract` | 6ae1a13d557e6b6abcc046bf | 0 | no |
| automation | `LB \| contract.open_from_request` | 6ae1a1900b29da15b974fb0c | 0 | no |
| automation | `LB \| review.start` | 6ae1a21ce88be842a131aa2f | 0 | no |
| automation | `LB \| review.decide_clause` | 6ae1a26a0b29da15b9799184 | 0 | no |
| automation | `LB \| review.complete` | 6ae1a2b0ee6a624e0e15f782 | 1 | no |
| automation | `LB \| intake.post_activity` | 6ae1a2d3ee6a624e0e15fa3d | 1 | no |
| automation | `LB \| intake.change_status` | 6ae1a2dedd4a2e2af4580aec | 1 | no |
| automation | `LB \| intake.check_details` | 6ae1a3c8e88be842a131fa90 | 1 | no |
| automation | `LB \| playbook.import_from_eb` | 6ae1a3d90b29da15b98ab40e | 0 | no |
| automation | `LB \| intake.route_request` | 6ae1a3f1dd4a2e2af4583dcf | 1 | no |
| automation | `LB \| intake.create_request` | 6ae1a4eee88be842a1321ac6 | 3 | no |
| automation | `LB \| intake.resolve_actor` | 6ae1ad46c683b83e43c3378f | 0 | no |
| object | `LB Member` | OBJ_lb_member | 2 | no |
| object | `LB Counterparty` | OBJ_lb_counterparty | 1 | no |
| object | `LB Workspace` | OBJ_lb_workspace | 1 | no |
| object | `LB Connector` | OBJ_lb_connector | 1 | no |
| object | `LB Routing Rule` | OBJ_lb_routing_rule | 1 | no |
| object | `LB Deal` | OBJ_lb_deal | 1 | no |
| object | `LB Playbook` | OBJ_lb_playbook | 1 | no |
| object | `LB Playbook Clause` | OBJ_lb_playbook_clause | 2 | no |
| object | `LB Request` | OBJ_lb_request | 2 | no |
| object | `LB Playbook Version` | OBJ_lb_playbook_version | 1 | no |
| object | `LB Contract` | OBJ_lb_contract | 1 | no |
| object | `LB Request Document` | OBJ_lb_request_document | 1 | no |
| object | `LB Contract Review Clause` | OBJ_lb_contract_review_clause | 1 | no |
| object | `LB Request Activity` | OBJ_lb_request_activity | 1 | no |
| object | `LB Document Version` | OBJ_lb_document_version | 1 | no |

## Wiring

| From | Part | To | Via | Fields |
|---|---|---|---|---|
| automation `LB \| playbook.archive` | `node Read the playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.archive` | `node Count every contract that references the playbook` | object `LB Contract` | storage read |  |
| automation `LB \| playbook.archive` | `node Count the open contracts among them` | object `LB Contract` | storage read |  |
| automation `LB \| playbook.archive` | `node Put the playbook back to draft` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.archive` | `node Put the playbook back to live` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.archive` | `node Remove its clause rows` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.archive` | `node Remove its version rows` | object `LB Playbook Version` | storage write |  |
| automation `LB \| playbook.archive` | `node Remove the playbook row` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.archive` | `node Archive the playbook` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.publish` | `node Read the playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.publish` | `node Read its clauses` | object `LB Playbook Clause` | storage read |  |
| automation `LB \| playbook.publish` | `node Read its existing versions, to find the highest number` | object `LB Playbook Version` | storage read |  |
| automation `LB \| playbook.publish` | `node Read the member who is publishing` | object `LB Member` | storage read |  |
| automation `LB \| playbook.publish` | `node Write the version snapshot` | object `LB Playbook Version` | storage write |  |
| automation `LB \| playbook.publish` | `node Read the version numbers again` | object `LB Playbook Version` | storage read |  |
| automation `LB \| playbook.publish` | `node Write the version snapshot again` | object `LB Playbook Version` | storage write |  |
| automation `LB \| playbook.publish` | `node Set the playbook live at the new version` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.restore_version` | `node Read the playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.restore_version` | `node Read the playbook's versions` | object `LB Playbook Version` | storage read |  |
| automation `LB \| playbook.restore_version` | `node Read the clause rows as they are now` | object `LB Playbook Clause` | storage read |  |
| automation `LB \| playbook.restore_version` | `node Find which of those clauses a contract review cites` | object `LB Contract Review Clause` | storage read |  |
| automation `LB \| playbook.restore_version` | `node Write the snapshot's clauses back` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.restore_version` | `node Delete one clause row` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.restore_version` | `node Stamp the playbook and mark it a draft` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.restore_version` | `node Stamp the playbook` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.duplicate` | `node Read the source playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.duplicate` | `node Read the source's clause rows` | object `LB Playbook Clause` | storage read |  |
| automation `LB \| playbook.duplicate` | `node Read the source's versions, for a copy taken from one of them` | object `LB Playbook Version` | storage read |  |
| automation `LB \| playbook.duplicate` | `node Read the keys already in use, so the new one is free` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.duplicate` | `node Read the candidate owners` | object `LB Member` | storage read |  |
| automation `LB \| playbook.duplicate` | `node Create the new playbook as a draft` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.duplicate` | `node Copy the clauses under the new keys` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.duplicate` | `node Record the starting version` | object `LB Playbook Version` | storage write |  |
| automation `LB \| playbook.on_clause_change` | `node Storage by UnifyApps` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.on_clause_change` | `node Stamp the playbook's edit time` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.match_contract` | `node Read the contract` | object `LB Contract` | storage read |  |
| automation `LB \| playbook.match_contract` | `node Read the playbook asked for, if any` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.match_contract` | `node Read the contract's request` | object `LB Request` | storage read |  |
| automation `LB \| playbook.match_contract` | `node Read the live playbooks` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.match_contract` | `node Set the contract's playbook` | object `LB Contract` | storage write |  |
| automation `LB \| contract.open_from_request` | `node Read the request` | object `LB Request` | storage read |  |
| automation `LB \| contract.open_from_request` | `node Read any contract already opened from it` | object `LB Contract` | storage read |  |
| automation `LB \| contract.open_from_request` | `node Read the REQ- contract keys, to find the highest number` | object `LB Contract` | storage read |  |
| automation `LB \| contract.open_from_request` | `node Create the contract` | object `LB Contract` | storage write |  |
| automation `LB \| contract.open_from_request` | `node Read the REQ- keys again` | object `LB Contract` | storage read |  |
| automation `LB \| contract.open_from_request` | `node Create the contract again` | object `LB Contract` | storage write |  |
| automation `LB \| contract.open_from_request` | `node Match a playbook for the new contract` | automation `LB \| playbook.match_contract` | call node | `candidates`, `message`, `playbook_key` |
| automation `LB \| review.start` | `node Read the contract` | object `LB Contract` | storage read |  |
| automation `LB \| review.start` | `node Read the playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| review.start` | `node Read the contract's documents, by contract or by its request` | object `LB Request Document` | storage read |  |
| automation `LB \| review.start` | `node Read the member starting the review` | object `LB Member` | storage read |  |
| automation `LB \| review.start` | `node Find a counterparty version on those documents` | object `LB Document Version` | storage read |  |
| automation `LB \| review.start` | `node Read the published playbook version` | object `LB Playbook Version` | storage read |  |
| automation `LB \| review.start` | `node Read the playbook's clause keys` | object `LB Playbook Clause` | storage read |  |
| automation `LB \| review.start` | `node Read existing review clauses for this contract or under its key prefix` | object `LB Contract Review Clause` | storage read |  |
| automation `LB \| review.start` | `node Delete the contract's earlier review clauses` | object `LB Contract Review Clause` | storage write |  |
| automation `LB \| review.start` | `node Clear the earlier first pass` | object `LB Contract` | storage write |  |
| automation `LB \| review.start` | `node Create the review clauses` | object `LB Contract Review Clause` | storage write |  |
| automation `LB \| review.start` | `node Pin the playbook version on the contract` | object `LB Contract` | storage write |  |
| automation `LB \| review.start` | `node Read the highest activity seq for this contract or its request` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.start` | `node Log the activity` | object `LB Request Activity` | storage write |  |
| automation `LB \| review.start` | `node Read the highest activity seq again` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.start` | `node Log the activity again` | object `LB Request Activity` | storage write |  |
| automation `LB \| review.decide_clause` | `node Read the named review clauses` | object `LB Contract Review Clause` | storage read |  |
| automation `LB \| review.decide_clause` | `node Read the deciding member` | object `LB Member` | storage read |  |
| automation `LB \| review.decide_clause` | `node Set the status` | object `LB Contract Review Clause` | storage write |  |
| automation `LB \| review.decide_clause` | `node Set the decision` | object `LB Contract Review Clause` | storage write |  |
| automation `LB \| review.decide_clause` | `node Stamp who decided and when` | object `LB Contract Review Clause` | storage write |  |
| automation `LB \| review.decide_clause` | `node Read all of the contract's review clauses` | object `LB Contract Review Clause` | storage read |  |
| automation `LB \| review.decide_clause` | `node Read the contract` | object `LB Contract` | storage read |  |
| automation `LB \| review.decide_clause` | `node Write the counts on the contract` | object `LB Contract` | storage write |  |
| automation `LB \| review.decide_clause` | `node Read the highest activity seq for this contract or its request` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.decide_clause` | `node Log the activity` | object `LB Request Activity` | storage write |  |
| automation `LB \| review.decide_clause` | `node Read the highest activity seq again` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.decide_clause` | `node Log the activity again` | object `LB Request Activity` | storage write |  |
| automation `LB \| review.complete` | `node Read the contract` | object `LB Contract` | storage read |  |
| automation `LB \| review.complete` | `node Read the contract's review clauses` | object `LB Contract Review Clause` | storage read |  |
| automation `LB \| review.complete` | `node Read the review's playbook` | object `LB Playbook` | storage read |  |
| automation `LB \| review.complete` | `node Read the member completing the review` | object `LB Member` | storage read |  |
| automation `LB \| review.complete` | `node Write the first pass on the contract` | object `LB Contract` | storage write |  |
| automation `LB \| review.complete` | `node Read the highest activity seq for this contract or its request` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.complete` | `node Log the activity` | object `LB Request Activity` | storage write |  |
| automation `LB \| review.complete` | `node Read the highest activity seq again` | object `LB Request Activity` | storage read |  |
| automation `LB \| review.complete` | `node Log the activity again` | object `LB Request Activity` | storage write |  |
| automation `LB \| intake.post_activity` | `node Resolve who is acting, and whether they may act on this request` | automation `LB \| intake.resolve_actor` | call node | `full_name`, `may_act`, `member_key`, `message`, `success` |
| automation `LB \| intake.post_activity` | `node Read the request` | object `LB Request` | storage read |  |
| automation `LB \| intake.post_activity` | `node Read the highest activity seq on this request` | object `LB Request Activity` | storage read |  |
| automation `LB \| intake.post_activity` | `node Write the activity` | object `LB Request Activity` | storage write |  |
| automation `LB \| intake.post_activity` | `node Stamp the request as updated` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Resolve who is acting, and whether they may act on this request` | automation `LB \| intake.resolve_actor` | call node | `full_name`, `may_act`, `member_key`, `message`, `success` |
| automation `LB \| intake.change_status` | `node Read the request` | object `LB Request` | storage read |  |
| automation `LB \| intake.change_status` | `node Read the highest activity seq on this request` | object `LB Request Activity` | storage read |  |
| automation `LB \| intake.change_status` | `node Apply the status, stage and stage index` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Set waiting on` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Clear waiting on` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Stamp completed at` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Clear completed at` | object `LB Request` | storage write |  |
| automation `LB \| intake.change_status` | `node Log the status activity` | object `LB Request Activity` | storage write |  |
| automation `LB \| intake.check_details` | `node Read the request` | object `LB Request` | storage read |  |
| automation `LB \| intake.check_details` | `node Read the workspace settings` | object `LB Workspace` | storage read |  |
| automation `LB \| intake.check_details` | `node Read the documents already on the request` | object `LB Request Document` | storage read |  |
| automation `LB \| intake.check_details` | `node Read the linked deal` | object `LB Deal` | storage read |  |
| automation `LB \| intake.check_details` | `node Store the missing details on the request` | object `LB Request` | storage write |  |
| automation `LB \| playbook.import_from_eb` | `node Read the Enterprise Brain artifacts` | object `e_artifact_detail` | storage read |  |
| automation `LB \| playbook.import_from_eb` | `node Read the Enterprise Brain playbook records` | object `e_playbook` | storage read |  |
| automation `LB \| playbook.import_from_eb` | `node Read the Clavia playbooks` | object `LB Playbook` | storage read |  |
| automation `LB \| playbook.import_from_eb` | `node Read the clause rows as they are now` | object `LB Playbook Clause` | storage read |  |
| automation `LB \| playbook.import_from_eb` | `node Read the members` | object `LB Member` | storage read |  |
| automation `LB \| playbook.import_from_eb` | `node Create the new playbook drafts` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.import_from_eb` | `node Update one playbook's content fields` | object `LB Playbook` | storage write |  |
| automation `LB \| playbook.import_from_eb` | `node Write the clause rows` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.import_from_eb` | `node Delete one clause row` | object `LB Playbook Clause` | storage write |  |
| automation `LB \| playbook.import_from_eb` | `node Write the version snapshots` | object `LB Playbook Version` | storage write |  |
| automation `LB \| intake.route_request` | `node Read the request` | object `LB Request` | storage read |  |
| automation `LB \| intake.route_request` | `node Resolve who is acting, and whether they may act on this request` | automation `LB \| intake.resolve_actor` | call node | `may_act`, `member_key`, `message`, `success` |
| automation `LB \| intake.route_request` | `node Read the rules that are switched on, in rule order` | object `LB Routing Rule` | storage read |  |
| automation `LB \| intake.route_request` | `node Read the team, to name the owner in plain words` | object `LB Member` | storage read |  |
| automation `LB \| intake.route_request` | `node Read the last activity entry, for the next sequence number` | object `LB Request Activity` | storage read |  |
| automation `LB \| intake.route_request` | `node Read the linked deal, for its value` | object `LB Deal` | storage read |  |
| automation `LB \| intake.route_request` | `node Write the owner, handling and due date` | object `LB Request` | storage write |  |
| automation `LB \| intake.route_request` | `node Write the owner and handling, keeping the due date` | object `LB Request` | storage write |  |
| automation `LB \| intake.route_request` | `node Mark it triaged but unassigned, for a lawyer to pick up` | object `LB Request` | storage write |  |
| automation `LB \| intake.route_request` | `node Add the assign entry` | object `LB Request Activity` | storage write |  |
| automation `LB \| intake.create_request` | `node Resolve who is filing this request from the signed-in user` | automation `LB \| intake.resolve_actor` | call node | `may_act`, `member_key`, `message`, `role`, `success` |
| automation `LB \| intake.create_request` | `node Only RQ- keys: other rows (TEST- fixtures) sort above them and would hide the real highest.` | object `LB Request` | storage read |  |
| automation `LB \| intake.create_request` | `node Create the request` | object `LB Request` | storage write |  |
| automation `LB \| intake.create_request` | `node Re-read the highest RQ- keys in use` | object `LB Request` | storage read |  |
| automation `LB \| intake.create_request` | `node Create the request after a key collision` | object `LB Request` | storage write |  |
| automation `LB \| intake.create_request` | `node Read the request back, for its record id` | object `LB Request` | storage read |  |
| automation `LB \| intake.create_request` | `node Store whose paper it is` | object `LB Request` | storage write |  |
| automation `LB \| intake.create_request` | `node Store the team it came from` | object `LB Request` | storage write |  |
| automation `LB \| intake.create_request` | `node Store where the request came from` | object `LB Request` | storage write |  |
| automation `LB \| intake.create_request` | `node Store the document` | object `LB Request Document` | storage write |  |
| automation `LB \| intake.create_request` | `node Store its first version` | object `LB Document Version` | storage write |  |
| automation `LB \| intake.create_request` | `node Add the submitted entry` | object `LB Request Activity` | storage write |  |
| automation `LB \| intake.create_request` | `node Check the details` | automation `LB \| intake.check_details` | call node | `message`, `missing_details`, `success` |
| automation `LB \| intake.create_request` | `node Route the request` | automation `LB \| intake.route_request` | call node | `assignee`, `due`, `due_source`, `handling`, `matched`, `message`, `needs_contract`, `rule_key`, `success` |
| automation `LB \| intake.resolve_actor` | `node Read the team, to match the signed-in user against a member record` | object `LB Member` | storage read |  |
| automation `LB \| intake.resolve_actor` | `node Read the request being acted on` | object `LB Request` | storage read |  |

## Not checked

- none
