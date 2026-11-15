---
slice: slice.chat-thread-ask-skill-library
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader
made_at: 2026-11-15T16:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-15.new-chat-skill-library
skill_version: git:629e0ae1 files:a44bee62
---

# Today: the skill library that LB-840 built for the Word add-in, put in New Chat too

## 1. The ask
> "Main clavia agent me bhi kr dena ye"
> "Ui pé exposed hoti hai na"
> "Copilot me add on me Shayad"
> (in English, as the request records it) "do this in the main Clavia agent too", "it is exposed in
> the UI, right?", "maybe in the copilot add-on"
> The skill library LB-840 put in Ask Clavia (Word and the request document view) should be in New
> Chat too, Clavia's main chat. The same skills, the same picked-skill behaviour. How it opens: "/"
> only, the same as Word. New Chat's "+" menu Skills submenu goes.

Seeds given to find_touched.py: chat-thread.ask.r.slash-opens-the-skill-library,
chat-thread.ask.r.a-picked-skill-is-loaded, chat-thread.ask.r.pills-are-flattened-into-the-text,
screen.composer.skills, screen.composer.token-menu, screen.composer.token-pick.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seeded rules | n/a: context only |
| chat-thread.ask | part-1-chat/chat-thread/ask.md | reads | action of the seeded rules | n/a: context only |
| chat-thread.ask.k.call-fails | part-1-chat/chat-thread/ask.md | changes | case the book_change adds | t.07 |
| chat-thread.ask.k.empty-input | part-1-chat/chat-thread/ask.md | changes | case the book_change adds | t.07 |
| chat-thread.ask.r.a-picked-skill-is-loaded | part-1-chat/chat-thread/ask.md | changes | rule the book_change adds; seed | t.03, t.09 |
| chat-thread.ask.r.pills-are-flattened-into-the-text | part-1-chat/chat-thread/ask.md | changes | rule the book_change changes; seed | t.03 |
| chat-thread.ask.r.slash-opens-the-skill-library | part-1-chat/chat-thread/ask.md | changes | rule the book_change adds; seed | t.01, t.02, t.06, t.07 |
| chat-thread.ask.x.ana-asks-new-chat-with-the-nda-skill | part-1-chat/chat-thread/ask.md | changes | example the book_change adds | t.03, t.09 |
| chat-thread.ask.x.ana-opens-the-skill-library-in-new-chat | part-1-chat/chat-thread/ask.md | changes | example the book_change adds | t.01, t.02 |
| chat-thread.ask.x.the-new-chat-skill-library-cannot-be-read | part-1-chat/chat-thread/ask.md | changes | example the book_change adds | t.07 |
| chat-turn.f.text | part-1-chat/chat-turn/00-about.md | reads | field the flattened line is written into | n/a: context only |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision both new rules already cite | n/a: context only |
| screen.composer.skills | screens/part-1-chat.md | changes | control the book_change changes; seed | t.04, t.05 |
| screen.composer.token-menu | screens/part-1-chat.md | changes | control the book_change changes; seed | t.01, t.02, t.10 |
| screen.composer.token-pick | screens/part-1-chat.md | changes | control the book_change changes; seed | t.01, t.03 |
| chat-thread.ask.x.pills-are-flattened-into-the-text | part-1-chat/chat-thread/ask.md | changes | added by reader: chg.2026-11-15.new-chat-skill-library changes it and this slice touches it, but find_touched.py (run before this id existed in the book) did not list it | t.03 |
| feat.chat-ask.scope.pills-are-only-words | part-1-chat/feature-chat-ask.md | changes | added by reader: same reason as the row above | t.03 |
| screen.composer.cascade-search | screens/part-1-chat.md | changes | added by reader: same reason | t.04 |
| screen.composer.cascade-pick | screens/part-1-chat.md | changes | added by reader: same reason | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the "/" and "@" token menu, the "+" menu's cascades (Skills, Agents, Projects), the pill list and its flattening into the sent text — the one file every new and changed rule and control row is about |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | added by reader: New Chat's real composer dock; always passes `copilot={{ agentId: CLAVIA_AGENT_ID }}` to Composer, which switches Composer into its enterprise ("cp") branch |
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | added by reader: Submit with AI's own Composer mount, same `copilot={{ agentId: CLAVIA_AGENT_ID }}` pattern, confirming the pattern is not New-Chat-specific |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | added by reader: mounts the platform's real copilot (CopilotProvider/CopilotChat) with `agentId={CLAVIA_AGENT_ID}` for New Chat and a playbook's chat, confirming which agent id a skill lookup would key on |
| fe:data/composerPlatform.ts | n/a | n/a | yes | added by reader: the only ENTITY-lookup pattern in the app today (`useAgentStandardTools`), the nearest existing precedent for a skills lookup; it has nothing for skills |
| fe:clavia/assistant/agent.ts | n/a | n/a | yes | added by reader: `CLAVIA_AGENT_ID`, the one agent id every Clavia chat (including New Chat) uses |
| fe:clavia/projects/ProjectPage.tsx | n/a | n/a | yes | added by reader: cited only to show the Composer it mounts has no `copilot` prop, so it shares Composer's non-enterprise branch with New Chat's legacy, no-agent threads |
| fe:ask/copilotSettings.ts | n/a | n/a | yes | added by reader: the Word add-in's skill library is the platform SDK's own `skillLibrary` composer action, inside the SDK's own composer UI |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: `agent` is left undefined for a plain (no live agent) conversation, so its Composer's `copilot` prop is undefined and it renders the non-enterprise branch |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The "/" trigger opens a menu of `SKILLS`, a fixed six-item array baked into the file, the same list the "+" menu's Skills cascade uses; it is never Clavia's agent's own skills and carries no id. | chat-thread.ask.r.slash-opens-the-skill-library | fe:clavia/chat/Composer.tsx "const SKILLS = ['Contract review', 'Redline to playbook'" · fe:clavia/chat/Composer.tsx "SKILLS.map((n) => ({ n }))" | no |
| t.02 | The "/" menu has no description card and no single row that stays highlighted on hover: its buttons fire only on `onMouseDown` (the pick), arrow keys move `act` by index, and the row draws only its icon and name, nothing else. | chat-thread.ask.r.slash-opens-the-skill-library | fe:clavia/chat/Composer.tsx "onMouseDown={(e) => {" · fe:clavia/chat/Composer.tsx "<span className=\"nmm\">{x.n}</span>" | no |
| t.03 | A skill picked from "/" becomes a `Pill` with only `kind`, `label`, `icon` and `hint` — the `Pill` type carries no id field of any kind — and `submit()` always joins every pill's label (skill included) into one line placed in front of the typed words; nothing records that one of the pills was a skill. | chat-thread.ask.r.pills-are-flattened-into-the-text | fe:clavia/chat/Composer.tsx "interface Pill {" · fe:clavia/chat/Composer.tsx "const m = sorted.length ? sorted.map((p) => p.label).join" · fe:clavia/chat/Composer.tsx "const sent = onSend(m ? `${m} — ${t}` : t" | no |
| t.04 | The "+" menu's Skills row only exists in Composer's non-enterprise branch (`cp` false); real New Chat's composer (CopilotDock) always passes a `copilot` prop, which switches Composer into the enterprise branch, and that branch has no Skills row (or Agents/Projects cascade) at all today. | screen.composer.skills | fe:clavia/chat/Composer.tsx "const cp = !!copilot" · fe:clavia/chat/CopilotDock.tsx "copilot={{ agentId: CLAVIA_AGENT_ID }}" · fe:clavia/chat/Composer.tsx "{cascadeWrap('skills', 'skills', 'Skills', <Arw />)}" | no |
| t.05 | The same non-enterprise branch that draws the "+" menu's Skills row is not part-1-chat's alone: `ProjectPage.tsx` mounts the identical `Composer` with no `copilot` prop, so the project's own ask box (part-8-projects) shows the same fixed Skills cascade and the same "/" skill picker. | none | fe:clavia/projects/ProjectPage.tsx "ariaLabel=\"Ask about this project\"" | not-in-book |
| t.06 | Nothing in the app reads any record of Clavia's agent's skills: there is no `e_skill_ai_agent` lookup, no `accessibleTo` test and no `isHidden` test anywhere in `app/src` (grepped for all three; zero hits outside the Word add-in's own menu-styling code). The only existing agent-scoped ENTITY lookup, `useAgentStandardTools`, reads `e_action_ai_agent` records for the agent's standard tools, never skills. | chat-thread.ask.r.slash-opens-the-skill-library | fe:data/composerPlatform.ts "export function useAgentStandardTools(agentId: string" · fe:data/composerPlatform.ts "entity_type: 'e_action_ai_agent'" | no |
| t.07 | Because `SKILLS` is a plain, always-present six-item constant with no fetch behind it, there is no code path that can show an empty list or a list that "cannot be read": nothing calls a server for it, so the two new cases have nothing in today's code to produce them. | chat-thread.ask.r.slash-opens-the-skill-library | fe:clavia/chat/Composer.tsx "const SKILLS = ['Contract review', 'Redline to playbook'" | no |
| t.08 | The Word add-in's skill library (which this request copies) is the platform SDK's own `skillLibrary` composer action, drawn by the SDK's own composer UI (`[data-skill-id][role="option"]` rows, patched by `ask/skillTooltipKeyboard.ts`); New Chat's composer is this app's own hand-rolled `Composer.tsx`, and the SDK's own composer is hidden there (`clavia.css` hides it, so CopilotDock's hand-rolled box can send instead), so the SDK action and its row markup are not reachable from New Chat's "/" menu. | none | fe:ask/copilotSettings.ts "action: 'skillLibrary'" · fe:clavia/chat/CopilotDock.tsx "clavia.css hides the copilot's own composer there" | not-in-book |
| t.09 | unproven: CopilotDock's `sendMessage` call only ever passes `message` and, when there are files, `attachments`; nothing in this codebase sets a `skillIds` field on it, and no call made from this slice proves whether the SDK's `submitMessage` would carry a `skillIds` field through to the agent if one were added, since that field is not in `sendMessage`'s documented type. | chat-thread.ask.r.a-picked-skill-is-loaded | fe:clavia/chat/CopilotDock.tsx "sendMessage({ message: text.trim()" | not-in-book |
| t.10 | `screen.composer.token-menu`'s own current wording ("@ for an agent... opens the agent picker") is not true today: a module constant switches `@` off independently of this change, so `scan()`'s regex tests only "/" and `@` opens nothing. This predates this chg (LB-361) and is not the half of the row's text this chg's "what" cell changes. | screen.composer.token-menu | fe:clavia/chat/Composer.tsx "const AGENTS_IN_CHAT = false" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's `json_paths` is empty; grepped Composer.tsx, chatStore.ts and the chat-turn/chat-thread field files for any stored pill or skill id — pills live only in `useState<Pill[]>` and are never serialized; the sent message is one plain string | 0 |
| used-by | searched for a used-by list or edge naming a skill id; none exists because no skill id is stored anywhere yet | 0 |
| history | read chatStore.ts's history/turn writes; a turn only ever carries `thinking`, `steps`, `cites`, `suggest` and `text` — nothing about which pill or skill was picked | 0 |
| timer | read the pace timers (`PACE.lead/step/answer`) and the dictation timers; none is gated on a pill or a skill | 0 |
| shared-code | Composer.tsx's `pick`/`addPill`/`tokChoose`/`cascadeWrap`/`sorted`/`submit` are one set of functions shared by every mount of the component | 1 |
| copy | chat-thread.ask.k.copy is already n/a in the book ("nothing copies a turn or a conversation"); confirmed no code duplicates a pill or a skill chip either | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | chat-thread.ask (New Chat's and the legacy plain thread's composer) | project.ask (ProjectPage's own ask box, part-8-projects) | n/a: not stored — one shared component, `app/src/clavia/chat/Composer.tsx` | narrowing "/" to Clavia's offered skills, or removing the "+" menu's Skills cascade, in this one file also changes the Projects ask box, which this slice's book rows (part-1-chat only) do not cover | none | fe:clavia/chat/Composer.tsx "{cascadeWrap('skills', 'skills', 'Skills', <Arw />)}" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.ask.r.slash-opens-the-skill-library | "/" draws the skill library: the same 14 legal skills offered on Clavia's agent, narrowing as letters go in | "/" draws a fixed, hand-written six-item list (`SKILLS`) with no tie to any agent id | wrong-fact |
| d.02 | t.02 | chat-thread.ask.r.slash-opens-the-skill-library | hovering or arrow-stepping onto a row shows a small card beside it with the start of its description | the menu shows only an icon and a name; no card, and hover selects nothing | wrong-fact |
| d.03 | t.03 | chat-thread.ask.r.pills-are-flattened-into-the-text | a skill does not join the flattened line; it rides as its own "/name" chip whose id is sent with the message | a skill pill has no id field and is joined into the flattened line exactly like every other pill | wrong-fact |
| d.04 | t.04 | screen.composer.skills | "no action: gone... the code still draws this menu row today" | the row is drawn only in Composer's non-enterprise branch; real New Chat's composer is always the enterprise branch, which never had this row | wrong-fact |
| d.05 | t.05 | none | — | removing or narrowing the shared Skills cascade/picker for this slice also changes the Projects ask box (part-8-projects), a surface no row here names | missing-in-book |
| d.06 | t.06 | chat-thread.ask.r.slash-opens-the-skill-library | the menu lists "the same 14 legal skills offered on Clavia's agent" | no code anywhere reads any record of an agent's skills (`e_skill_ai_agent`, `accessibleTo`, `isHidden`); the one agent-scoped lookup that exists reads a different entity type for a different purpose | wrong-fact |
| d.07 | t.07 | chat-thread.ask.r.slash-opens-the-skill-library | "a list the server cannot fetch draws its own line about that" and "an agent offering no skills draws an empty list" | `SKILLS` is a literal array; there is no fetch to fail and no way the list is ever empty | wrong-fact |
| d.08 | t.08 | none | — | the Word add-in's description card and single highlight are a patch (`skillTooltipKeyboard.ts`) over the SDK's own `skillLibrary` menu DOM; New Chat's "/" menu is hand-rolled in `Composer.tsx` and cannot reach that SDK menu, so the same patch cannot be reused as-is | missing-in-book |
| d.09 | t.09 | none | — | unproven whether a `skillIds` field on `sendMessage`'s input would reach the agent; no call has been made to settle it | missing-in-book |
| d.10 | t.10 | screen.composer.token-menu | "@ for an agent... opens the agent picker under the box" | `AGENTS_IN_CHAT = false` makes `scan()` test only "/"; "@" opens nothing | wrong-fact |

## 7. Already true?
Answer: no
- The new and changed rules describe skills read from Clavia's agent, carried by id, with a description card and no "+" menu Skills row anywhere. None of that exists: today's "/" and "+" menu both use one hand-written six-name list (t.01), the picker shows no description card (t.02), a picked skill is just another label flattened into the text with no id (t.03), the "+" menu's Skills row still draws in some of Composer's mounts (t.04, t.05), and nothing anywhere reads the agent's own skill records (t.06, t.07).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | `Composer.tsx` is one shared file: should narrowing "/" to Clavia's offered skills, and removing the "+" menu's Skills row, apply everywhere the component is mounted (also the Projects ask box and any plain, no-agent thread), or only where Clavia's own agent is answering (New Chat, a playbook's chat, Submit with AI)? The request and this chg only name New Chat. | no | t.04, t.05 |
| o.02 | unproven: can a picked skill's id actually ride on `sendMessage({ message, attachments })` so Clavia reads it before answering? The `skillIds` field this slice was briefed with is not in `sendMessage`'s documented type, and nothing in this codebase sets it. Settling this needs one real call against the copilot block during build (T14), not a guess from the type. | no | t.09 |
| o.03 | The Word add-in's menu (highlight + description card) is a DOM patch over the SDK's own `skillLibrary` action, which New Chat's composer cannot reach (its own composer UI is hidden). Should New Chat's "/" menu be hand-built inside `Composer.tsx`'s existing `tokmenu` (adding the missing highlight-follows-hover and description card there), rather than attempting to turn on the SDK action for a surface that hides the SDK's composer? | no | t.02, t.08 |
