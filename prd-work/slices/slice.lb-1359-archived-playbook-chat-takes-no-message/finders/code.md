---
finder: code
slice: slice.lb-1359-archived-playbook-chat-takes-no-message
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the playbook's status is read in PlaybookCopilot, where the chat is composed, not in the dock | the dock is shared by every copilot chat (New Chat, Submit with AI, Ask about a request) and reads no playbook, so the status must be read where the playbook is and the dock simply not mounted | fe:clavia/chat/CopilotDock.tsx "hidden={hidden || asked}" |
| code.2 | the chat stays readable: only the box goes | the conversation, its messages and a reply already running are the copilot's, and the rule says they are still read; hiding the whole chat body would lose them | fe:clavia/playbooks/PlaybookAgentThread.tsx "<CopilotChat onGeneratingResponseChange={onGeneratingChange} />" |
| code.3 | the access check still fails closed while archived | `hiding` and `accessCheckFailed` are about who may read the chat, not its status; the shut line must not be drawn as if the chat had been read by a person who may not | fe:clavia/playbooks/PlaybookAgentThread.tsx "const accessCheckFailed = rawHiding && checkTimedOut" |
| code.4 | a playbook archived while its chat is open must shut the box on the next read | the playbook row is read again by usePlaybook as the page re-renders, so the shut line follows the status without a reload; the same shape the templates' chat uses | fe:clavia/templates/chat/TemplateChatThread.tsx "beside.status === 'archived'" |
| code.5 | the import's refusal is untouched | ImportAgentPlaybook shows the automation's own reason; this slice must not replace it with its own words, or the two would drift | fe:clavia/playbooks/ImportAgentPlaybook.tsx "result?.skipped?.[0]?.reason" |
| code.6 | a Commenter's rights are known only to the chat's own access check | `canSend` is what `CaseChatHeader` reports from the case's sharing, so the box's place must wait for it: reading it before the check answers would show the Commenter's line to an owner for a render, and `hiding` covers the same window | fe:clavia/chat/CaseChatHeader.tsx "useEffect(() => onCanSend(canSend), [canSend, onCanSend])" |
| code.7 | the brief must not go for a person who may not send | SendOnce finds the copilot's own textarea, which CSS only hides, so a Commenter's Send to Clavia brief would still be sent unless the brief is withheld | fe:clavia/playbooks/PlaybookAgentThread.tsx "{!archived && canSend && brief ? <SendOnce" |
