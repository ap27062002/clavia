---
slice: slice.ask-clavia-thoughts-summary
kind: today-check
checker: today-checker-ask-clavia-thoughts-summary
made_at: 2026-11-12T10:15:00Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: Clavia's steps in the Ask Clavia tab fold under one line that says how long it thought and what it did

Sample from `check.py --sample`: t.02 (1 of 2 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | app/src/ask/copilotSettings.ts:46 has real code `enableThoughtDetails: true,` inside `appearance`, not a comment; in the installed SDK (0.10.3) dist/Copilot-CUdSB2kt.js:8829 the thoughts row uses `gt(!1)` (toggle hook, initial closed) with `onClick: d` opening it, so steps start folded and open on click |

Evidence (3 lines):
1. `app/src/ask/copilotSettings.ts` line 46: `enableThoughtDetails: true,` is live code inside the `appearance` object passed to the copilot, lines 42-49 confirm it is not commented or stale.
2. `app-builder-sdk` 0.10.3 (`app/node_modules/@unifyapps/app-builder-sdk/package.json`) dist/Copilot-CUdSB2kt.js line ~8829: `const [l, { toggle: d }] = gt(!1)` initializes the thoughts-row expand state to false (collapsed), and the header's `onClick: d` toggles it open — matching "sit folded... open when the person opens it."
3. Claim holds: found and holds both yes, no missed `&&`/limit/early-return that would contradict the fold/open behavior.
