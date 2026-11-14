---
slice: slice.lb-621-commenter-chat
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb621
made_at: 2026-11-14T12:00:00Z
status: draft
slice_kind: bug
---

# Today: a Commenter on a shared playbook chat can prompt, and cannot comment

The code was read on origin/main 1f1097cb, and the QA automation Legal Playbook | Comments at saved v4 (deployed v3).

## 1. The ask
> commenter able to give promt to the chat which should not happen. Commenter should be only able to comment in the comment section which is failing

(Atlas LB-621, Nishtha Sharma's comment of 13 Nov on QA, with two screenshots: the Commenter's prompt "fg" answered in the playbook's chat, and the playbook's Comments panel saying "The comments could not be loaded: Workflow execution failed".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.r.editors-are-the-owner-and-chat-openers.commenter-gets-a-composer | rule-differs | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | a Commenter gets the composer; the agent answers |
| rule-differs:obj-lb-playbook.r.editors-are-the-owner-and-chat-openers.commenter-cannot-comment-on-a-draft | rule-differs | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | the playbook's comments refuse a Commenter on its chat while the playbook is a draft |

Seeds: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers; chat-thread.r.only-the-starter-may-read-it and dec.2026-10-31.chat-sharing-follows-the-enterprise-chat (the role table).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | part-2-playbooks/obj-lb-playbook/00-about.md | reads | seed; a Commenter on the playbook's chat reads and comments, with no composer | t.01, t.02, t.03 |
| chat-thread.r.only-the-starter-may-read-it | part-1-chat/chat-thread/00-about.md | reads | each chat control follows the right the person's role gives (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat) | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/chatShare.ts | n/a | n/a | yes | `useCaseAccess` turns the case record's merged `currentUserPermissions` into the chat's capabilities |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | `can: access`, read by the header for the composer, Rename, Delete and Comments |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | hides the composer only when `canSend` is false; used by the playbook's chat (PlaybookAgentThread) and saved chats |
| fe:data/playbookAccess.ts, fe:data/chatShare.ts `chatRightsOf` | n/a | n/a | yes | LB-637 already reads the playbook's rights from the chat's own role rows |
| be:Legal Playbook \| Comments (6ae85901f6f76639f80ab5ec), QA | v4 | v4 | yes | gate: owner, or live and visible; nothing about the chat |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat's controls follow the record's merged rights, and those add the app-wide role every user holds (CREATE and EDIT on chats), so a Commenter reads as able to send: the composer shows and the agent answers. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:data/chatShare.ts "return { canSend: may('CREATE'), canComment: may('COMMENT'), canEdit: may('EDIT'), canDelete: may('DELETE'), canShare: may('SHARE') }" | no |
| t.02 | The playbook's comments refuse anyone but the owner, or someone who can see a live playbook, so a Commenter on the chat of a draft playbook gets "Workflow execution failed". | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json "if (!callerOwns && !visible) throw new IllegalArgumentException(notFound)" | no |
| t.03 | The first two errors in the ticket's description ("You need access to this artifact", "This chat is the owner's… Clone it first") were LB-637's: #586 lets anyone the playbook's chat is shared with open it. | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | fe:clavia/playbooks/PlaybookChatGate.tsx "if (!row \|\| canEdit(row, me.userId, chat.rights) \|\| chat.rights) return <>{children}</>" | yes |

## 5. Bug class
Code error: the book is right. LB-637 fixed the same trap (the merged rights) for the playbook's own rights,
but not for the chat's controls, and the comments automation was not part of it. The step that should have
caught it: write-proofs, with a proof row for "a Commenter on the playbook's chat comments, with no composer"
run as a Commenter on QA. Found by a person (QA).
