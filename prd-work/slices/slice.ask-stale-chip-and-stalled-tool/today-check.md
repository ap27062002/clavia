---
slice: slice.ask-stale-chip-and-stalled-tool
kind: today-check
checker: today-checker-askstall
made_at: 2026-11-16T12:00:00Z
status: done
skill_version: git:c887d863 files:882d9a07
---

# Today check: a stale clause chip selects nothing; a stalled tool is answered after a remount

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06 (6 of 6 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | locatorBody.ts line 98 has the quoted `var needed = Math.max(Math.min(5, Math.ceil(C.length * 0.3)), needle.minShare ...)`; before this commit `needed` was always `Math.min(5, Math.ceil(C.length * 0.3))` (git show 4c642d99^:app/src/word/bridge/locatorBody.ts confirms) |
| t.02 | yes | yes | yes | AskScreen.tsx line 217-218 has the quoted comment and `host.goto(text, { strict: true })`; wordActions.ts line 82-84 reads `options.strict` and adds `minShare: STRICT_SHARE` (0.6) to the needle |
| t.03 | yes | yes | yes | review/session/goToClause.ts line 13: `if (clause?.position !== 'missing') return host.goto(text)`, no options; grepped every other caller of `.goto(` in app/src, none but AskScreen.tsx's citation watcher passes `{ strict: true }` |
| t.04 | yes | yes | yes | clientToolWatchdog.ts line 72 has `const pending = new Map<string, Pending>()` at module scope, above `startClientToolWatchdog` (line 135); `git show 4c642d99^` confirms these were declared inside the function before this commit |
| t.05 | yes | yes | yes | clientToolWatchdog.ts line 136, 140, 145-146 have `if (users === 0) { ... }`, `users++`, `users--`, `if (users > 0) return`; before this commit `stop()` unconditionally removed the listeners and cleared every pending call (confirmed against 4c642d99^) |
| t.06 | yes | yes | yes | clientToolWatchdog.ts line 93-98: `onInvoke` checks `pending.get(id)` first and updates `watched.copilotId`; the quoted comment "The answer goes to the copilot that asked" is on line 96. Ran `npx vitest run src/word/bridge/__tests__/clientToolWatchdog.test.ts`: 7 passed, including the 2 new ones ("keeps watching a call through an unmount...", "two chats mounted share one watch...") |

All 6 sampled claims hold. No round 2 needed.
