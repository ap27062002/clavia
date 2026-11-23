---
finder: scale
slice: slice.obj-lb-playbook-admin-edit-with-chat
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | On a browser that does not remember it, the Admin's own chat is found only among the newest 20 of the Admin's chats (three list reads merged to 20), by a playbook tag the list rows may not carry, else by reading the newest 12; an Admin who works on many playbooks, each with its own chat, pushes older ones out, so a second device starts a new chat and History gains duplicates | with no kept id for the Admin, a capped recent list is the only way back to their chat across devices | fe:clavia/playbooks/PlaybookAgentThread.tsx "useRecentCases(20, { newChat: false })"; fe:clavia/playbooks/PlaybookAgentThread.tsx "cases.filter((c) => !first.includes(c.caseId)).slice(0, 12)" |
| scale.2 | The lookup gives up after 5 seconds and falls back to the kept id or the browser memory; for the Admin the kept id is nulled, so a slow look (up to 14 conversations read at once) opens a blank new chat, and its id then replaces the old one in this browser's memory | the timer was safe because it fell back to the stored chat; for the Admin it falls back to nothing | fe:clavia/playbooks/PlaybookAgentThread.tsx "const LOOKUP_TIMEOUT_MS = 5000"; fe:clavia/playbooks/PlaybookAgentThread.tsx "localStorage.setItem(CASE_KEY(playbookKey), caseId)" |

The read limits in limits.md inside LB | playbook.edit (200 and 500) read one playbook key's rows and its clauses, not chats, so they decide nothing for this change.
