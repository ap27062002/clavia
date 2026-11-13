---
slice: slice.lb-633-close-canvas-on-qa
kind: today-check
checker: today-checker-lb-633-close-on-qa
made_at: 2026-11-13T13:45:00Z
status: done
skill_version: git:5dc6b3f5 files:aab010e1
---

# Today check: New Chat docks the playbook where the SDK patch is not applied too

Sample from `check.py --sample`: t.02 (1 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | quote is verbatim at ImportAgentPlaybook.tsx line 103, in closeNow, reached only when the SDK's closeCanvas is missing. Run locally against QA with closeCanvas taken out of the installed SDK, as QA's publish has it: a New Chat playbook never drew the copilot's canvas (none seen at 16 ms sampling), the URL stayed on /chat/c/, our frame showed at 39.6 s and the playbook docked with Publish at 51.8 s |
