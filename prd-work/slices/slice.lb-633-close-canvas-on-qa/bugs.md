---
slice: slice.lb-633-close-canvas-on-qa
kind: bugs
skill_version: git:5dc6b3f5 files:aab010e1
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.canvas-shows-without-sdk-patch | S1 | on QA the copilot's canvas showed for the whole reply, then New Chat moved and reloaded, because the canvas was closed only through the SDK patch | fe:clavia/playbooks/ImportAgentPlaybook.tsx "return clickCanvasClose(root?.current)" | code | book is right: obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | n/a | n/a |
