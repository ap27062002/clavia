---
slice: slice.lb-633-close-canvas-optional
kind: today-check
checker: today-checker-lb-633-close-canvas
made_at: 2026-11-13T11:30:00Z
status: done
skill_version: git:53349cbd files:437bcb17
---

# Today check: the app builds where the SDK patch is not applied

Sample from `check.py --sample`: t.01 and t.03 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | quote is verbatim at ImportAgentPlaybook.tsx line 77. Checked by removing closeCanvas from the installed SDK's copilot.d.ts: main's code fails tsc -b --force with TS2339 at (73,11), as QA's publish did; this branch passes; with the patch back it passes too |
| t.03 | yes | yes | yes | quote is verbatim at ImportAgentPlaybook.tsx line 312; the attribute is set only after the effect has checked closeCanvas exists, and the clavia.css rule needs that attribute, so nothing is hidden |
