---
slice: slice.lb-633-close-canvas-optional
kind: bugs
skill_version: git:53349cbd files:437bcb17
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.publish-build-without-sdk-patch | S1 | QA's publish failed: TS2339, closeCanvas does not exist on CopilotActions, because the publish installs the SDK without our patch | fe:clavia/playbooks/ImportAgentPlaybook.tsx "as Omit<CopilotActions, 'closeCanvas'> & { closeCanvas?: () => void }" | code | book is right: obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | n/a | n/a |
