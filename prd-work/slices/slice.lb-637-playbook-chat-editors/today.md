---
slice: slice.lb-637-playbook-chat-editors
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb637
made_at: 2026-11-13T16:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-13.lb-637-playbook-chat-editors
skill_version: git:a264ba28 files:829bc25f
---

# Today: a person a playbook's chat is shared with cannot edit the playbook, whatever their role on the chat

## 1. The ask
> Sharing chat not working

Atlas LB-637, from QA: a playbook keeps the chat it was built in (`chat_id`). The owner shares that
chat (roles Admin, Contributor, Commenter), and the person it is shared with is still told "This chat
is the owner's" and cannot edit the playbook. The book had decided on 2026-10-31 that anyone who may
open the chat behind a playbook may edit it (pm:answers.md "besides its owner, anyone who can open the
chat behind a playbook may edit it"). On 2026-11-13 Nishtha Sharma answered on LB-637 that a Commenter
does not edit: pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook".

The build ran beside this step (the screens on this branch), so the claims below read the code on
this branch, which is the fix. The edit, import and restore automations were changed on QA only;
their exports are not in this repo's `backend/` (UnifyApps Headless only), so the backend claim reads
the copy saved here, which is still owner-only.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, canvas.r.who-may, obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything, obj-lb-playbook.r.every-write-checks-the-editor.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | not touched | thing of canvas.r.who-may; LB-637 changes only who edits and sees a playbook | n/a: not touched |
| canvas.r.who-may | part-1-chat/canvas/00-about.md | changes | its quotes of the playbook viewer now pass the chat rights | t.01, t.06 |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of the seeds; LB-637 changes only who edits and sees a playbook | n/a: not touched |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the owner, or an Admin or a Contributor on the playbook's chat; a Commenter reads only | t.01, t.02, t.03 |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | changes | anyone the playbook's chat is shared with, any role, sees it | t.04 |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | part-2-playbooks/obj-lb-playbook/00-about.md | changes | the decided rule is narrowed to Admin and Contributor by the 2026-11-13 answer | t.01, t.02, t.03, t.05, t.07 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | changes | its note says the saved edit automation is still owner-only, and QA's copies now check the chat role | t.09 |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | part-2-playbooks/obj-lb-playbook/00-about.md | changes | its quote of the playbook viewer now passes the chat rights | t.06, t.10 |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | reads | added by reader: its ripple names the editors rule; it still holds (the chat keeps its address and opens for an editor) | t.05 |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | added by reader: names the editors rule; it still holds | t.05 |
| q.obj-lb-playbook-chat-commenter-edits | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the question Sujal Aggarwal asked on LB-637, answered | t.03 |
| obj-lb-playbook.x.a-chat-commenter-reads-only | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: the example of a Commenter and a Contributor on one playbook | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: canEdit and canSee take the chat rights |
| fe:data/chatShare.ts | n/a | n/a | yes | added by reader: chatRightsOf and usePlaybookChatRights read the chat's role rows |
| fe:clavia/playbooks/PlaybookChatGate.tsx | n/a | n/a | yes | added by reader: who the playbook's chat opens for |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: who edits and who sees the docked playbook |
| fe:clavia/playbooks/playbookTitleMenu.ts | n/a | n/a | yes | added by reader: which title-menu items an editor who is not the owner gets |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 | 3 | yes | added by reader: LB playbook.edit as saved here, owner-only |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The playbook viewer lets the person edit when canEdit passes with their rights on the playbook's chat, and never on its link page. | obj-lb-playbook.c.may-edit | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const owner = !!row && canEdit(row, me.userId, chat.rights) && !open.published" | yes |
| t.02 | A person's chat rights come from their own role row on the chat, else the link's row, never from the record's merged rights. | obj-lb-playbook.c.may-edit | fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')" | yes |
| t.03 | Only the Admin and the Contributor roles give the right to work on the playbook; a Commenter gets comment only. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:data/chatShare.ts "return { canSend: works, canComment: works" | yes |
| t.04 | Anyone with rights on the playbook's chat, any role, may see the playbook. | obj-lb-playbook.c.may-see | fe:data/playbookAccess.ts "if (chat) return true" | yes |
| t.05 | The rights are read only for the chat kept on the playbook (`chat_id`), never for a chat named in the address. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:clavia/playbooks/PlaybookChatGate.tsx "const chat = usePlaybookChatRights(row?.chat_id, me.userId)" | yes |
| t.06 | The viewer draws the blocked page for a person who may not see the playbook, once their chat rights are read. | obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "!canSee(row, me.userId, chat.rights)" | yes |
| t.07 | Publish, and the title menu's Rename, Versions and Archive, stay the owner's; an editor who is not the owner gets only Restore version there, and may still type a new name in the playbook's own title. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return [...(restoreVersion" | yes |
| t.08 | When the chat's role rows cannot be read, the person opens the chat and edits nothing. | obj-lb-playbook.c.may-edit | fe:data/chatShare.ts "if (grants.error) return { rights: { canSend: false, canComment: false }, loading: false }" | yes |
| t.09 | The edit automation saved in this repo refuses anyone but the owner. | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "Only the owner of this playbook can edit it. Nothing was written." | yes |
| t.10 | The screens apply the rule; the platform grants every user every record. | obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | fe:data/playbookAccess.ts "THIS IS THE APP'S RULE, NOT THE PLATFORM'S." | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at OBJ_lb_playbook or service_hub_case: none (touched.json json paths 0) | 0 |
| used-by | grep app/src for chat_id and usePlaybookChatRights: the gate and the viewer read the playbook's `chat_id` | 1 |
| history | grep the changed files for a history or activity write: none | 0 |
| timer | inventory timers that read playbooks or chat roles: none | 0 |
| shared-code | canEdit and canSee are also called by the Playbooks list and rowOpensAt with no chat rights, so the owner rule holds there | 0 |
| copy | duplicate copies a playbook into a new key with no chat_id of the old one; the copy's rights start from its own owner | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | obj-lb-playbook | chat-thread | `chat_id` | who may edit the playbook now hangs on the role rows of the chat this id names; a wrong or cleared id takes the shared editors' rights away | obj-lb-playbook.l.chat | fe:clavia/playbooks/PlaybookChatGate.tsx "const chat = usePlaybookChatRights(row?.chat_id, me.userId)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- The code on this branch follows the book as the 2026-11-13 answer narrows it (t.01 to t.08). It is not proved on UAT, and UAT's edit, import and restore automations still let the owner alone (t.09), so the slice goes on to the proofs.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | UAT's edit, import and restore automations still refuse an Admin or a Contributor on the chat; they must take QA's check before the next UAT changeset, or a shared editor's save is refused there. | no | t.09 |
