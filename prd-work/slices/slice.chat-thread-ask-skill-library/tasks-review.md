---
id: tasks-review.chat-thread-ask-skill-library
kind: tasks-review
slice: slice.chat-thread-ask-skill-library
reviewed_by: size-checker-clever-feynman
verdict: pass
goes_to: none
cost: 1 reader (me), no sub-agents started; about 20 minutes; ~15 bash/read calls (weigh.py, check.py, grep/read of app/src/clavia/chat/Composer.tsx, CopilotDock.tsx, app/src/data/composerPlatform.ts, prd/proofs.md, cases.md, chg.md, limits.md, today.md, size-first.json)
task_count: 10
range: 9 to 10
judged: 50ec0cc01d3dacd4ee7cb8c2c1d871ffd1ebc9f1295702fe2b7436df9a41ad80
skill_version: git:c887d863 files:882d9a07
---

# Size check: slice.chat-thread-ask-skill-library

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full, chosen | features.md: full, chosen (weigh.py prints "depth full (chosen)") | yes |
| c.rows | rows to cover | 6 | 6: 1 from cases.md section 4 (chat-thread.ask~chat-turn.s.running), plus 5 rule/case rows from chg.md (.r.slash-opens-the-skill-library, .r.a-picked-skill-is-loaded, .r.pills-are-flattened-into-the-text, .k.empty-input, .k.call-fails). The x.* examples, feat.scope row and screen.composer.* control rows in chg.md are not rule/ripple/part-way/field/link/state/condition/history/keep/case/screen-text rows, so they don't count, and weren't counted | yes |
| c.nobuild | rows that need no build | 6 | 6: all 6 rows to cover are in section 4, each with a code quote I found in its named file (see section 2 below) | yes |
| c.build | build items / layers / data moves | 0 / 0 / 0 | 0 / 0 / 0: section 2 says "None: nothing to build" and I found no build or data-move row anywhere else in tasks.md | yes |
| c.proofs | proofs | 9 | 9 agreed rows in prd/proofs.md, all status `agreed`, each proving a rule this slice touches (checked every one by id: ana-opens-the-skill-library-in-new-chat, the-new-chat-skill-library-cannot-be-read, the-new-chat-skill-library-has-nothing-to-show, new-chat-skill-library-lists-live-and-not-capped, the-projects-ask-box-keeps-its-own-skill-list, ana-asks-new-chat-with-the-nda-skill, new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip, refuses-a-second-typed-message-while-a-reply-runs, new-chat-composer-stays-one-row-at-two-widths) | yes |
| c.range | range (size sum) | 9 to 10 | build tasks max(0, ceil(0/3)) to max(0,0) = 0 to 0; data moves 0; test tasks: 9 proofs, one `screen, stored` oracle (proof.ana-asks-new-chat-with-the-nda-skill) needs both test agents so it alone adds a 2nd task at the high end = 9 to 10; sum = 9 to 10. `weigh.py` printed the same: "range 9 to 10 (first range 10 to 11)" | yes |
| c.count | tasks | 10 | 10 test tasks counted in section 3 (test-skill-library-opens-and-narrows, -cannot-be-read, -empty, -lists-live-and-not-capped, test-projects-box-keeps-its-own-list, test-composer-one-row-at-two-widths, test-picked-skill-chip-shown-screen, test-picked-skill-id-rides-stored, test-pills-flatten-skill-rides-as-chip, test-second-message-refused-while-running); inside 9 to 10 | yes |
| c.per-proof | test tasks per proof | 1, except 2 for the dual-oracle proof | 8 proofs → 1 test task each; proof.ana-asks-new-chat-with-the-nda-skill (oracle "screen, stored") → 2 test tasks (test-picked-skill-chip-shown-screen for screen, test-picked-skill-id-rides-stored for stored), matching "Which agent runs a test" in SKILL.md | yes |
| c.script | check.py | all blocking 0 | ran `check.py prd <slice-dir>`: every P-check (P01-P22) printed `block 0`; only report line is `P15 report 1 tasks-review.md is missing`, which this file now answers | yes |

## 2. Rows I opened
All 6 rows to cover are no-build (section 4) with a code-file source, not a book row at status `today`, so the card requires opening every one — more than the 1-in-5/at-least-5 floor.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | chat-thread.ask.r.slash-opens-the-skill-library | task:test-skill-library-opens-and-narrows (+4 others) | yes: `useAgentSkills(copilot?.agentId)` reads clavia_agent's offered skills and draws the "/" menu; `cascadeWrap('skills', 'skills', 'Skills', <Arw />)` (the old "+" menu Skills row) sits only in the `cp ? ... : (...)` **false** branch of Composer.tsx, where `cp = !!copilot` — i.e. the no-copilot (Projects) box, never New Chat's own (copilot-bound) branch. Confirms both "New Chat's / is its only door in" and "the Projects box keeps its own list" | app:app/src/clavia/chat/Composer.tsx:244 "const agentSkills = useAgentSkills(copilot?.agentId)"; app/src/clavia/chat/Composer.tsx:239 "const cp = !!copilot"; app/src/clavia/chat/Composer.tsx:901 "{cascadeWrap('skills', 'skills', 'Skills', <Arw />)}" (inside the `: (` branch opened at line 879) |
| s.2 | chat-thread.ask~chat-turn.s.running | task:test-second-message-refused-while-running | yes: CopilotDock already blocks a second send while generating, unchanged by this slice | app:app/src/clavia/chat/CopilotDock.tsx:191 "if (isGenerating) return false" |
| s.3 | chat-thread.ask.r.a-picked-skill-is-loaded | task:test-picked-skill-chip-shown-screen, task:test-picked-skill-id-rides-stored | yes: Composer sends `skillIds` apart from the words, CopilotDock passes it through to `sendMessage` | app:app/src/clavia/chat/Composer.tsx:463 "...(skillIds.length ? { skillIds } : {})," ; app/src/clavia/chat/CopilotDock.tsx:202 "...(extra?.skillIds?.length ? { skillIds: extra.skillIds } : {})," |
| s.4 | chat-thread.ask.k.empty-input | task:test-skill-library-empty | yes: the empty-list line is already drawn and doesn't block Send | app:app/src/clavia/chat/Composer.tsx:521 "'No skills are offered here.'" |
| s.5 | chat-thread.ask.k.call-fails | task:test-skill-library-cannot-be-read | yes: the failed-read line is already drawn and doesn't block Send | app:app/src/clavia/chat/Composer.tsx:517 "'Skills could not be loaded. You can still send your message.'" |
| s.6 | chat-thread.ask.r.pills-are-flattened-into-the-text | task:test-pills-flatten-skill-rides-as-chip | yes: the flatten line already excludes skill pills (`!p.skillId`) and the message is built from skill-chip labels plus typed text separately | app:app/src/clavia/chat/Composer.tsx:467 "const line = sorted.filter((p) => !p.skillId)"; app/src/clavia/chat/Composer.tsx:466 "const words = [...skillChips.map((p) => p.label), t].filter(Boolean).join(' ')" |

Also opened, since it drives the "too few" question (an item the rows reach that no task touches) and the scale claim behind task:test-skill-library-lists-live-and-not-capped:

| id | row | task | check | evidence |
|---|---|---|---|---|
| s.7 | scale: the skill read's own page loop | task:test-skill-library-lists-live-and-not-capped | `readAgentSkills` loops on `offset += SKILL_PAGE` until `hasMore` is false or a short page — no fixed cap. The `limits.md` candidate at `composerPlatform.ts:78` (`page: { limit: 50, offset: 0 }`) is a different function, `useAgentStandardTools`, reading `e_action_ai_agent` for standard-tool toggles — not called by this slice's touched action. Section 5's "left out: out of slice" line holds | app:app/src/data/composerPlatform.ts:61,78 "export function useAgentStandardTools" / "page: { limit: 50, offset: 0 }," (a different lookup); app/src/data/composerPlatform.ts:100,111,129,139 "export const SKILL_PAGE = 50" / "for (let offset = 0; ; offset += SKILL_PAGE)" / "page: { limit: SKILL_PAGE, offset }," / "if (!answer.response?.hasMore \|\| rows.length < SKILL_PAGE) break" |
| s.8 | the range-change note (10 to 11 → 9 to 10) | n/a (section 6 note) | today.md d.04 really does record the "+" menu Skills row as drawn only in Composer's non-enterprise (Projects) branch, matching the re-trace that dropped the build row to no-build | prd-work/slices/slice.chat-thread-ask-skill-library/today.md:105 "the row is drawn only in Composer's non-enterprise branch; real New Chat's composer is always the enterprise branch, which never had this row" |

Too-few check: with 0 build items, the main risk is a writer or caller this slice should reach but doesn't (P22). There is nothing to build, so P22 doesn't apply, and no automation writes a field this slice changes (the slice changes behaviour only inside Composer.tsx/CopilotDock.tsx, already built). Too-many check: 10 tasks against a 9-to-10 range with 9 proofs is the tight minimum (1 task per proof, 2 for the one dual-oracle proof) — no re-check-of-one-row padding, no build/verify twins (there's nothing to build).

## 3. Send back
None: every count matches what I found by hand, the range and task count were produced by `weigh.py`/`check.py` and I reproduced the same numbers independently, every code quote in section 4 and the limits table resolves in the cited file at the cited (or equivalent current) line, the "+" menu claim (Skills cascade only in the non-copilot/Projects branch) checks out against the actual `cp ? ... : (...)` split in Composer.tsx, and the dual-oracle proof correctly gets 2 test tasks on the 2 required agents.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
