---
slice: slice.legal-document-ask-skill-library
kind: today-check
checker: today-checker-lb840
made_at: 2026-11-15T12:00:00Z
status: done
skill_version: git:3c1df3f5 files:a85c1012
---

# Today check: the skill library in the Word add-in's Ask Clavia tab

Sample from `check.py --sample`: t.01, t.02, t.04 (3 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | only one version of `app/src/ask/copilotSettings.ts` and `app/src/ask/AskScreen.tsx` on disk; both quotes are verbatim ("no extra buttons — no Skills, no" / "`actions: []` so none come back" at copilotSettings.ts:54-55,58; "the model picker and skills" / "buttons are left off" / "need SDK 0.9.0" at AskScreen.tsx:10-12); grepped AskScreen.tsx for any other `actions:`/composer config and the only use of `useCopilotActions` is `newChat` (line 174), not a skill picker — nothing re-enables the menu |
| t.02 | yes | yes | yes | `data/wordAsk.ts:31` `const WORD_AGENT_ID = CLAVIA_AGENT_ID`, `clavia/assistant/agent.ts:12` `export const CLAVIA_AGENT_ID = 'clavia_agent'`, both exact matches, single version each; `clavia/intake/DocAsk.tsx` mounts the same `AskScreen` (line 25,100) which calls `useWordAskSettings()` -> `agentId: WORD_AGENT_ID`, so the request document's side pane genuinely shares the same agent id with the Word pane, not just by claim |
| t.04 | yes | yes | yes | absence claim re-checked: grepped "skill" across `app/src/ask/`, `data/wordAsk.ts`, `clavia/intake/DocAsk.tsx`, `word/WordPane.tsx` -- the only UI-facing hits are the same "no Skills" comment (t.01) and `wordSystemPrompt.txt`'s plain-text `/skill-name` convention read by the model itself (not a composer chip or a structured field); `WordAskSettings`/`useWordAskSettings` (wordAsk.ts:49-94) carries `agentId`, `modelSelectorEnabled`, `models`, `loading` only -- no skill field anywhere in the payload sent with a question |
