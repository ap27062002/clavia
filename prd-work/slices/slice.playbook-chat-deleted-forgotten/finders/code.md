---
finder: code
slice: slice.playbook-chat-deleted-forgotten
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | A chat is deleted from three places (History row, rail row, the chat's own header). | Clearing the memory in one screen would leave the others. | fe:data/chatCase.ts "remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId))," | closed: all three call useChatCaseActions().remove, which now forgets the chat after the delete answers |
| code.2 | The memory is keyed by playbook and person, and the deleting screen knows neither. | The entry must be found by the chat id it holds. | fe:clavia/playbooks/PlaybookAgentThread.tsx "const caseMemory = (playbookKey: string, userId: unknown)" | closed: forgetChatEverywhere scans lb.playbookCase.* for that id and removes only those (test) |
| code.3 | CaseChatHeader's redirect is shared by New Chat and the playbook chat. | Sending a deleted chat to onGone must not move New Chat's chats. | fe:clavia/chat/CaseChatHeader.tsx "if (denied) navigate('/', { replace: true })" | closed: only the playbook chat passes onGone (grep of CaseChatHeader); without it a gone chat still goes Home, and a refused one always does |
| code.4 | The playbook row's chat_id is not cleared by any automation on delete. | A stale chat_id stops a new chat being saved on the row (chatIdToSave keeps an existing id). | fe:clavia/playbooks/playbookChat.ts "if (row.chat_id?.trim()) return undefined" | open: backend, reported to the lead; the lookup already passes over a stored chat that reads back as nothing |
