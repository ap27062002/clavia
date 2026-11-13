---
slice: slice.lb-633-new-chat-playbook-import
kind: today-check
checker: today-checker-lb-633
made_at: 2026-11-13T08:45:00Z
status: done
skill_version: git:0454eecc files:53bcda81
---

# Today check: a playbook the agent builds in New Chat is brought in too

Sample from `check.py --sample`: t.02 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | quote is verbatim at ClaviaCopilot.tsx line 96; PlaybookCards.tsx lines 122 to 133 listen for the click in the capture phase, and on a playbook card call preventDefault and stopPropagation before calling onOpen, so the copilot's own handler never opens its canvas. Seen on QA on 13 Nov: a click on the Buy-Side card in New Chat e_6af6bd14eab8612052ffe4ab opened our playbook beside the chat, not the copilot's canvas |
