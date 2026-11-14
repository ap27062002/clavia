---
slice: slice.obj-lb-playbook-set-audience
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: sonnet (agent, LB-765)
made_at: 2026-11-15T00:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.lb-765-edit-ops-replace-direct-writes
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: the Publish, Share and import writes go through LB | playbook.edit, not the browser

## 1. The ask
Atlas LB-765: the Publish and Share dialogs, and the chat's import, wrote `audience`,
`shared_with`, `unique_name` and `source_eb_playbook_id` straight onto `OBJ_lb_playbook` from the
browser, with no server check — a code bug against
obj-lb-playbook.r.every-write-checks-the-editor and
obj-lb-playbook.r.the-browser-writes-the-row-itself.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook.set-audience | marked-not-built | obj-lb-playbook.set-audience | the Publish and Share dialogs wrote audience/shared_with onto the row with no automation |
| missing-action:obj-lb-playbook.set-link-name | marked-not-built | obj-lb-playbook.set-link-name | the Publish dialog wrote unique_name onto the row with no automation |
| rule-differs:screen.share-playbook-dialog.not-ok-answer | rule-differs | screen.share-playbook-dialog | a refused write was never surfaced; an answer with no success field was taken as success |

Seeds: obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook.r.every-write-checks-the-editor.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.the-browser-writes-the-row-itself | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the browser no longer writes the row itself | t.01 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the three new ops are now called under this rule | t.02 |
| obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | changes | the import now calls set_source_eb | t.03 |
| obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back | part-2-playbooks/obj-lb-playbook/set-audience.md | changes | the audience is written after publish lands, not before and rolled back | t.04 |
| obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | part-2-playbooks/obj-lb-playbook/set-link-name.md | changes | the link name is written after publish lands, not before and rolled back | t.05 |
| obj-lb-playbook-version.lb-playbook-publish.r.the-dialog-waits-while-it-publishes | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changes | nothing is put back on a failed publish, since nothing is written until it lands | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/playbookActions.ts | n/a | n/a | yes | setAudienceInput, setLinkNameInput, setSourceEbInput build the three ops' input |
| fe:data/automationTypes.ts | n/a | n/a | yes | EditPlaybookOp gains set_audience, set_link_name, set_source_eb |
| fe:data/callables.ts | n/a | n/a | yes | EDIT_PLAYBOOK's parameters gain audience, shared_with, link_name, source_eb_playbook_id |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | calls set_link_name and set_audience after publish lands, instead of writing the row |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | Share's write calls set_audience instead of updatePlaybook |
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | n/a | n/a | yes | the import calls set_source_eb instead of useEditPlaybook |
| fe:data/playbooks.ts | n/a | n/a | yes | useEditPlaybook and useUpdatePlaybook (the direct-write path) removed; no caller is left |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 (app-side export; the op is LB \| playbook.edit v11 on QA, not yet re-exported) | 3 | yes | the saved export predates the three new ops; the coordinator confirmed v11 is deployed on QA with the contract this PR calls |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Publish dialog, the Share dialog and the import no longer write `audience`, `shared_with`, `unique_name` or `source_eb_playbook_id` onto the row themselves. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (!linkSet) await edit(setLinkNameInput(pb.id, name_))" | no |
| t.02 | They call `set_link_name`, `set_audience` and `set_source_eb` on `LB \| playbook.edit` instead. | obj-lb-playbook.r.every-write-checks-the-editor | fe:data/playbookActions.ts "op: 'set_audience'," | yes |
| t.03 | The import calls `set_source_eb` through `usePlaybookEdit`, not `useEditPlaybook`. | obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | fe:clavia/playbooks/ImportAgentPlaybook.tsx "await edit(setSourceEbInput(playbookKey, agent.entityId))" | no |
| t.04 | `set_link_name` and `set_audience` are sent only after `publish` has landed, so a failed publish never writes either. | obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (contentChanged) await publish({ playbookKey: pb.id })" | no |
| t.05 | A refusal from any of the three ops is thrown with the automation's own message (`unwrap`), shown with `toast.error(failureMessage(...))`, and the dialog stays open with its input. | rule-differs:screen.share-playbook-dialog.not-ok-answer | fe:clavia/playbooks/playbookRowDialogs.tsx "toast(failureMessage(failure, 'Something went wrong'))" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped app/src for shared_with, unique_name, source_eb_playbook_id as plain fields (none are JSON-folded) | 0 |
| used-by | grepped app/src for useEditPlaybook, useUpdatePlaybook, editOpInput callers | 0 (both hooks now have no caller; removed) |
| history | the edit automation writes no history row (unchanged by this PR) | 0 |
| timer | none | 0 |
| shared-code | playbookActions.ts's three new builders are called from 3 files, same automation EDIT_PLAYBOOK as rename/set_description | 3 |
| copy | obj-lb-playbook.lb-playbook-duplicate never copies audience/shared_with/unique_name/source_eb_playbook_id (unchanged) | 0 |

### Found
None new. The shared-code row above is the three new callers of the same automation; no new JSON-folded link was added.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.03 | obj-lb-playbook.r.the-browser-writes-the-row-itself, obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | the browser writes the row itself, today | the browser no longer does; both ops moved into LB \| playbook.edit | missing-in-book (closed by this change note: marked status removed) |
| d.02 | t.04 | obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link | a failed publish takes a written value back | the value is never written until publish lands; nothing to take back | source-stale (closed by this change note) |

## 7. Already true?
Answer: no. The direct-write rule described a real gap, and the code had to change (this PR) to
close it. Not "already true": the book was accurate about yesterday's code; it is `chg.md` that
brings it current.

## 8. Open points
None that are one-way doors. The two ops' contracts (owner-only for set_audience/set_link_name,
archived refused, blank/taken link name refused; set_source_eb open to the owner or a chat
Admin/Contributor) were fixed by the ticket and deployed on QA (v11) before this PR; no new
question is opened here. The pre-existing open questions on this page
(q.playbook-sharing-who-publishes, q.playbook-sharing-view-choices) are untouched by this PR and
stay open for the PM.
