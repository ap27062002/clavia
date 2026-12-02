---
id: feat.playbooks-list
kind: feature
title: Find a playbook
part: part-2-playbooks
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester]
---

# Find a playbook

## 1. Job
When legal keeps many playbooks, some mine and some shared with me, I want to find the one I need by its status, its name or its owner, so I can open it and use it or change it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.playbooks-list.scope.tabs | in | the tabs All, Yours and Shared with you, each with its count. They are hidden while sharing is off | a person first asks which playbooks are theirs and which were shared with them | fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {" |
| feat.playbooks-list.scope.status-filter | in | a status filter: Any status, Published, Draft or Archived. The stored word for Published is `live` | a reviewer wants only the playbooks that are live | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'live', label: 'Published' }," |
| feat.playbooks-list.scope.search-and-sort | in | one search box, and a sort on each column: Name, Status, Clauses, Version, Owner, Last updated | people look for a playbook by its name or its owner | fe:clavia/playbooks/PlaybooksListScreen.tsx "label: 'Name'," |
| feat.playbooks-list.scope.paging | in | the list shows 25 rows at a time as you scroll, with no count line under it, as Intake has none. The read stays whole, every playbook page by page, so search, sort and the tabs work on every row it read | the PM asked for scrolling lists in Intake and in Playbooks | pm:request-2026-11-02-infinite-scroll-lists.md "For both intake as well as the playbook." · pm:request-2026-11-11-lb-568-569-playbook-list.md "Keep the behavior same as this intake page." · fe:clavia/playbooks/PlaybooksListScreen.tsx "drawn 25 at a time as you scroll" |
| feat.playbooks-list.scope.who-sees-what | in | the list shows only the playbooks this person may see, and the server decides it, not the screen | a restricted playbook must not reach a person who calls the server directly | pm:answers.md "the list returns only what this person may see" |
| feat.playbooks-list.scope.row-menu | in | a row's menu holds Copy Link and Download | the PM chose the ChargePoint menu for a list row | pm:answers.md "a Playbooks list row's menu holds Copy Link and Download only" |
| feat.playbooks-list.scope.old-row-menu | out | Clone, Delete, Edit with chat and Restore to drafts on a list row. Today's menu still has them, which is a gap | they stay where the playbook itself offers them | pm:answers.md "stay where the playbook itself offers them" |
| feat.playbooks-list.scope.applies-to-filter | out | a filter on what a playbook applies to (NDA, contract review and so on) | no screen sets that field yet, so a filter on it would hide most playbooks; q.obj-lb-playbook-applies-to-has-no-editor is open | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "OBJ_lb_playbook" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.playbooks-list.step.tab | pick All, Yours or Shared with you | screen.playbooks-list-screen.tab-yours | n/a: it narrows the rows already read and writes nothing |
| feat.playbooks-list.step.status | pick a status | screen.playbooks-list-screen.status-filter | n/a: it narrows the rows already read and writes nothing |
| feat.playbooks-list.step.search | type a word from the name, the owner or the description | screen.playbooks-list-screen.search | n/a: it narrows the rows already read and writes nothing |
| feat.playbooks-list.step.sort | sort by a column | screen.playbooks-list-screen.sort | n/a: it orders the rows already read and writes nothing |
| feat.playbooks-list.step.open | open the playbook you want | screen.playbooks-list-screen.row | canvas.open-playbook |
| feat.playbooks-list.step.copy-link | copy its link to send to someone | screen.playbooks-list-screen.copy-link | n/a: it puts the link on the clipboard and writes nothing |
| feat.playbooks-list.step.download | download it as a Word `.docx` file | screen.playbooks-list-screen.download | n/a: the browser builds the file and writes nothing |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.playbooks-list.work.agent-reads | Clavia's tools read the live playbooks this person could open, to pick one for a contract | actor.clavia | n/a: a read; its rules are on obj-lb-playbook/00-about.md |

## 5. Targets
None: no target with a number has been set for Playbooks yet. The list's 25 rows at a time is a rule on obj-lb-playbook/00-about.md, not a target.

## 6. Slices
None: no slice is written yet for part-2-playbooks.

## 7. Questions about scope
None: depth is full, from [dec.2026-11-02.playbooks-depth](../decisions/dec.2026-11-02.playbooks-depth.md). The row menu and who sees what come from [dec.2026-10-31.playbook-publish-follows-chargepoint](../decisions/dec.2026-10-31.playbook-publish-follows-chargepoint.md).
