---
finder: code
slice: slice.chat-turn-reply-rating-dialog
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The overflow rule is keyed on `:has(.MuiModalDialog-root)` inside `.cv-copilot`, so any SDK dialog drawn there lifts the clip of `.view` and `.cv-copilot`, not only the rating dialog. | If the column ever scrolled, lifting its overflow while a dialog is open could move content. | fe:clavia/clavia.css ".view:has(.cv-copilot .MuiModalDialog-root)" | closed: measured on the playbook chat, the request chat (/assistant) and the home chat: `.view` and `.cv-copilot` scrollHeight equal clientHeight (900/900), scrollTop 0, and the copilot's rect is the same with overflow visible |
| code.2 | Three screens draw the copilot inside `.cv-copilot`: the playbook chat, the request chat and the home chat. | A style for one could change the others. | fe:clavia/assistant/AssistantScreen.tsx "className=\"cv-copilot flex h-full min-h-0 flex-col\""; fe:clavia/playbooks/PlaybookAgentThread.tsx "className=\"cv-copilot flex h-full min-h-0 flex-col\"" | closed: the home chat shows no reply actions, so its dialog never opens; the request chat has the same 396 px column as the playbook chat |
