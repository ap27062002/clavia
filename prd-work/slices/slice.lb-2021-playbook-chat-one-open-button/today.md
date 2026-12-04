---
slice: slice.lb-2021-playbook-chat-one-open-button
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-2021
made_at: 2026-12-02T18:30:00Z
status: draft
slice_kind: bug
---

# Today: a playbook chat's header draws two buttons that both open the playbook

The code was read on origin/main (a81ef8405).

## 1. The ask
> Playbooks: two header buttons in the chat both open the playbook

(Atlas LB-2021, reported by Vinay Khatri on 2 Dec 2026 with a screenshot of Build with AI's chat.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-chat.open-playbook.lb-2021 | rule-differs | screen.playbook-chat.open-playbook | the header draws Open <the playbook's name> and, beside it, an Outputs and files button whose only item opens the same playbook |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbook-chat.open-playbook | screens/part-2-playbooks.md | reads | the one header control the book gives a playbook chat to open its playbook; the code must follow it | t.01 |
| dec.2026-11-29.the-playbook-chats-header-opens-its-playbook | decisions/dec.2026-11-29.the-playbook-chats-header-opens-its-playbook.md | reads | decided the header shortcut, the same control the main conversation's header draws | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | passes the playbook to CaseChatHeader twice: as quickLink and as the one item of outputs |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | draws the quick link button, and the Outputs and files button only when outputs is given |

## 4. Claims
| id | claim | source |
|---|---|---|
| t.01 | The playbook chat's header passes one playbook as both quickLink and outputs, so two buttons open it | fe:clavia/playbooks/PlaybookAgentThread.tsx "outputs={[" |
| t.02 | CaseChatHeader draws Outputs and files only when the caller passes outputs | fe:clavia/chat/CaseChatHeader.tsx "{outputs ? (" |

## 5. Bug class
Code error: the book gives a playbook chat one header control to open its playbook (screen.playbook-chat.open-playbook); the Outputs and files button came from LB-229, before that decision, and was not removed when the shortcut was added for LB-1152.
