# Code finder: slice.lb-2021-playbook-chat-one-open-button

| file | line | what | change |
|---|---|---|---|
| app/src/clavia/playbooks/PlaybookAgentThread.tsx | ~418 | passes `outputs` (one item: the same playbook as `quickLink`) to CaseChatHeader | remove the `outputs` prop |
| app/src/clavia/chat/CaseChatHeader.tsx | ~138 | draws Outputs and files only when `outputs` is given | none: the template chat still passes its own outputs (screen.template-chat.outputs), which can list several templates |

Callers of CaseChatHeader's `outputs` (`git grep "outputs=" app/src`): the playbook chat (removed here) and the template chat (kept).
