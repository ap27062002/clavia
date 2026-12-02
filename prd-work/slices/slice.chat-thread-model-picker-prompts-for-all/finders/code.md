---
finder: code
slice: slice.chat-thread-model-picker-prompts-for-all
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the screen opens Prompts to everyone, but the prompt automations deployed on QA may still refuse a caller off the legal side | the screen hides Prompts again after the first List answers NOT_ALLOWED, so the change looks done locally and fails on QA until the automations are redeployed | fe:clavia/chat/prompts/usePromptAccess.ts "allowed: !me.loading && !!me.userId && !refused" |
| code.2 | the model id rides on the send, but nothing in the screen proves the agent answers with it | the old picker was inert because the send never read it; a send that carries the id to an agent that ignores it is inert again | fe:clavia/chat/Composer.tsx "modelId: modelIdForSend(models.pick) ?? null" |
| code.3 | a kept model the workspace turned off must resolve to Auto before any send | a stale id sent to the agent could fail the message or answer with a model the workspace took away | fe:data/modelPick.ts "return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO" |
| code.4 | SharePoint's submenu has no recent files, unlike the other three drives | listing them would be a new read of the person's SharePoint, a privacy door | fe:clavia/chat/Composer.tsx "reads files only through Microsoft's picker, so it has no recent list to show" |
