---
finder: code
slice: slice.canvas-open-playbook
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `CaseChatHeader` is shared by four mounts — the playbook chat, the assistant chat (`ClaviaCopilot.tsx`), `AskAboutRequest.tsx` and `AssistantScreen.tsx`. | A prop that is required, or a control drawn whatever the caller passes, would put an Open button on the assistant chat's header, whose conversation is about no playbook; the quick link must be optional and draw nothing when it is left out. | fe:clavia/assistant/ClaviaCopilot.tsx "CaseChatHeader" |
| code.2 | The playbook chat's way to its playbook is a ref (`openCard.current`), set by `ImportAgentPlaybook` after render, and on a new chat it first imports Clavia's playbook. | Passing a plain `openPlaybook()` would lose the one-at-a-time guard and the import a Build with AI chat needs; the quick link must call the same ref the reply's card and the Outputs row already call. | fe:clavia/playbooks/ImportAgentPlaybook.tsx "openCard.current = () => {" |
| code.3 | The header draws its controls only once `useCaseControls` answers; before that it returns null. | A control added above that guard would draw on a chat whose access is still being read; the quick link must sit inside the header's own render, after the guard, as the Outputs button does. | fe:clavia/chat/CaseChatHeader.tsx "if (!chatCase || hiding) return null" |
| code.4 | Beside the chat, the canvas must not be full screen and must start at the latest version, which comes from what the open writes rather than from the shortcut. | The shortcut must not add its own `full` or version argument; the playbook chat's open already writes `vi: null` with no `full`, and a second path with its own values would differ from the reply card's. | fe:clavia/artifact/artifactStore.ts "set({ open: { artifact, vi: null, route, fromList, published, page }" |
