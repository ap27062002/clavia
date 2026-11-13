---
slice: slice.lb-633-request-chats-playbook-import
kind: today-check
checker: today-checker-lb-633-request-chats
made_at: 2026-11-13T10:45:00Z
status: done
skill_version: git:0454eecc files:53bcda81
---

# Today check: in a chat about a request, the agent's playbook is brought in too

Sample from `check.py --sample`: t.01 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | quote is verbatim at AssistantScreen.tsx line 341, inside the CopilotProvider after CopilotDock. Seen on QA on 13 Nov in Submit with AI: a licensee-side software license playbook was brought in, the copilot's canvas closed, the toast read "Software License Agreement Playbook (Licensee) is saved in Playbooks." and the chat stayed at /assistant with the request beside it |
