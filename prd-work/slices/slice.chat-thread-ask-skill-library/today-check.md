---
slice: slice.chat-thread-ask-skill-library
kind: today-check
checker: today-checker-lb870
made_at: 2026-11-15T00:00:00Z
status: done
skill_version: git:629e0ae1 files:a44bee62
---

# Today check: the skill library that LB-840 built for the Word add-in, put in New Chat too

Sample from `check.py --sample`: t.01 to t.10 (10 of 10 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | Composer.tsx line 131 has the literal `SKILLS` array; line 475 `tokItems` returns `SKILLS.map((n) => ({ n }))` for the "/" menu, and line 512 the same array feeds the "+" menu's Skills cascade; no id field anywhere on these entries |
| t.02 | yes | yes | yes | Composer.tsx line 986 `onMouseDown={(e) => { e.preventDefault(); tokChoose(x.n) }}` is the pick; line 1001 the row draws only `<span className="nmm">{x.n}</span>` plus an optional bot/tint icon; `className={i === tok!.act ? 'act' : ''}` is a CSS class only, no description-card element exists in the `tokmenu` block (lines 978-1006) |
| t.03 | yes | yes | yes | Composer.tsx line 166 `interface Pill { kind; label; icon?; tint?; hint?; key? }` has no id field; line 454 `const m = sorted.length ? sorted.map((p) => p.label).join(' · ') : null` joins every pill's label with no kind check; line 455 `onSend(m ? \`${m} — ${t}\` : t, extra)` sends the joined line, a skill pill included |
| t.04 | yes | yes | yes | Composer.tsx line 235 `const cp = !!copilot`; line 853 `{cascadeWrap('skills', 'skills', 'Skills', <Arw />)}` sits only inside the `cp ? (...) : (...)` else-branch of the "+" menu (lines 786-867); CopilotDock.tsx line 187 always passes `copilot={{ agentId: CLAVIA_AGENT_ID }}` to this same Composer, so New Chat's real mount is always `cp === true` and never draws this row |
| t.05 | yes | yes | yes | ProjectPage.tsx line 170-173 mounts `<Composer className="mx-proj-ask" ... ariaLabel="Ask about this project" ...>` with no `copilot` prop, so it takes the same non-enterprise branch as t.04 and shares the same "/" and "+"-menu Skills picker |
| t.06 | yes | yes | yes | composerPlatform.ts line 61 `export function useAgentStandardTools(agentId: string...` and line 70 `entity_type: 'e_action_ai_agent'` are the only agent-scoped ENTITY lookup in the app, and it reads a different entity type for a different purpose; `grep -rn` for `e_skill_ai_agent`, `accessibleTo` and `isHidden` (case-insensitive too) across all of `app/src` returns zero hits anywhere, not only "outside the Word add-in's own menu-styling code" as the claim's parenthetical implies — the Word add-in's own files (`skillTooltipKeyboard.ts`, `AskScreen.tsx`, `word.css`) also have zero hits for these exact terms. The substance of the claim (nothing reads a skill-access record) still holds; the parenthetical overstates where a hit might be found |
| t.07 | yes | yes | yes | Composer.tsx line 131 `const SKILLS = [...]` is a plain module-level array literal with no fetch, `useQuery`, or `await` anywhere near its definition or its two uses (`tokItems`, `cascadeWrap`); there is no loading/error/empty state wired to it, confirming no code path can produce "cannot be read" or "empty list" |
| t.08 | yes | yes | yes | copilotSettings.ts line 35 `action: 'skillLibrary'` is the SDK's own composer action; CopilotDock.tsx line 6 comment reads verbatim "clavia.css hides the copilot's own composer there", matching clavia.css lines 6531-6536 (`[data-own-composer="true"]...{ display: none; }`); New Chat's "/" menu is Composer.tsx's own hand-rolled `tokmenu`, which cannot reach the hidden SDK composer's DOM |
| t.09 | yes | yes | yes | CopilotDock.tsx line 196 `sendMessage({ message: text.trim() \|\| ..., ...(files?.length ? { attachments: files } : {}) })` passes only `message` and optionally `attachments`; the SDK's own type (`app/node_modules/@unifyapps/app-builder-sdk/dist/copilot.d.ts`, `sendMessage: (input: { message?: string; attachments?: FileType[] }) => void`) has no `skillIds` field at all, confirming the claim is unproven rather than false |
| t.10 | yes | yes | yes | Composer.tsx line 139 `const AGENTS_IN_CHAT = false`; line 480 `scan()`'s regex is `AGENTS_IN_CHAT ? /(^|\s)([@/])(...)/ : /(^|\s)(\/)(...)/`, so with the flag false only "/" is ever tested and "@" opens nothing, predating this chg (LB-361, comment at line 471) |

All 10 sampled claims re-open as `found: yes`, `holds: yes`. No row goes back to the reader.
