# Plan: part-1-chat, the master AI surface (run of 2026-10-29)

Way 3: the book exists (`part-0-front` and `part-4-requests` are written) and one part is being
added. This plan writes **part-1-chat** and nothing else. It does not plan part-2-playbooks, and it
does not move, rename or re-own one row of part-4-requests.

Inputs read in full: `.claude/skills/write-prd/STRUCTURE.md` and `CONTRACT.md` (both re-read today,
including `book/templates/conventions.md` and K68), `agents/planner.md`, `SKILL.md` Way 1 step 2 and
Way 3, `prd-work/pm/request-2026-10-29-chat.md`, `prd-work/repoint/inventory.json`,
`prd-work/notes/repoint-note.md`, `prd-work/findings.md`, `prd/part-0-front/features.md`,
`prd/part-4-requests/` (for the boundary), and the chat layer on disk:
`fe:clavia/chat/*` (chatStore, planner, cost, types, ThreadScreen, Composer, Trace, sessions),
`fe:clavia/artifact/artifactStore.ts`, `fe:clavia/artifact/ArtifactPanel.tsx`,
`fe:clavia/home/HomeScreen.tsx`, `fe:clavia/Shell.tsx`, `fe:clavia/intake/draftStore.ts`,
`fe:clavia/intake/RequestArtifact.tsx`, `fe:App.tsx`, and the four backend workflow definitions
named in §4.

**Which inventory.** `prd-work/repoint/inventory.json` (26 things, 32 actions, 26 screen controls,
135 screen texts, 54 kinds), not `prd-work/inventory.json`. It is the newer read, it is the one that
holds the chat's stored tables and the three chat screen controls, and it is the one the open change
note `chg.2026-10-29.intake-moves-to-legal-objects` is written against. The older inventory has no
chat row at all.

---

## 0. The one thing to read before anything else: this part has no stored table

Every store the master chat writes is a plain `zustand` `create(...)` with no `persist` middleware,
so every one of them resets on reload. Verified, not assumed:

| store | file | middleware |
|---|---|---|
| `useChatStore` (`threads`) | `fe:clavia/chat/chatStore.ts:45` `export const useChatStore = create<ChatStore>((set, get) => {` | none |
| `useArtifactStore` | `fe:clavia/artifact/artifactStore.ts:39` `export const useArtifactStore = create<ArtifactStore>((set) => ({` | none |
| `useDraftStore` | `fe:clavia/intake/draftStore.ts:26` `export const useDraftStore = create<DraftStore>((set) => ({` | none |
| `usePlaybookStore`, `useIntakeStore`, `useTemplateStore`, `useProjectStore`, `useVaultStore` | `fe:clavia/data/*Store.ts` | none |

`grep -rn "persist\|localStorage\|sessionStorage" app/src/clavia app/src/components app/src/data`
returns four hits, all of them the word `persistOnce` in `fe:clavia/playbooks/usePlaybookEditor.ts`
(the live playbook editor, part-2). Not one is storage of chat.

And nothing behind it: `grep -rn "fetch(\|executeWorkflow\|axios\|useQuery\|useCreateRequest"` over
`clavia/chat/`, `clavia/artifact/`, `clavia/intake/draftStore.ts` and
`clavia/playbooks/playbookChat.ts` returns **zero hits**. `planner.ts` is 8 regex-matched canned
turns (`PLANS` at `:40`, seven inline plus `ACME_REPLY` at `:16`) plus `FALLBACK` at `:207`; every
trace step, row, citation, count, artifact card and suggestion in them is a literal in that file.
`chatStore.ts:18` says so in the code's own words: *"There is no model behind this"*.

So part-1-chat is the first part of this book whose things are not rows in a database. §1 works out
what that means for ids and folders, because it decides the whole part's shape.

---

## 1. How a thing with no stored table gets an id and a folder

**The answer: it gets a folder, and its id comes from the shape the code declares, in plain words.
Not a target table name.** The reasoning, because this is the one decision everything else rests on.

### 1.1 The split test never mentions storage

`STRUCTURE.md` §"How things are split" is two separate sentences doing two separate jobs:

> A thing gets its own folder if a person acts on it by itself, or another record stores its id, or
> the same JSON shape is stored inside 2 or more things. Otherwise it is a field.
> The thing's id is its stored table name, so two agents cut the list the same way.

The first sentence is the **test**: three legs, and not one of them asks whether a table exists. The
second is the **naming rule**, and it states its own purpose — determinism, "so two agents cut the
list the same way." It is a tie-breaker for what to call a thing, not a precondition for having one.
Reading it as a precondition would make the first sentence's first leg ("a person acts on it by
itself") unreachable for anything not in a table, which contradicts both reference documents:

- `STRUCTURE.md`'s own worked example gives `checklist-item` a folder: *"it is JSON inside the task
  row, but a person acts on it by itself"* (`agents/planner.md` §4, Taskboard). No table.
- `agents/planner.md` §4, Law-firm matters, gives `party` a folder and says in terms: *"`party` is
  not a table, so it has no inventory thing row"* — and then gives it a folder anyway, with no
  actions, because its changes are actions on the things that hold it.

So a folder for a thing with no table is not a departure. It is precedent, twice.

### 1.2 Nothing in the checks wants a table either

The INV checks run one way only. `CONTRACT.md`: *"Every inventory thing has a folder or a
`not-written` reason"* (INV4). There is no check that every folder is an inventory thing, and
`check.py` has no test that a thing folder holds at least one action page (the only folder-level
tests are `:1860` "the book has no thing pages" and `:1862` "the book has no action pages", both
book-wide). A folder for an unstored thing costs the checks nothing. A folder with no action pages
costs nothing either, which §3 relies on.

### 1.3 Why not a target table name

The tempting alternative is to invent the table this will one day have — `legal_chat_thread`, say —
and use `legal-chat-thread` as the id, matching the `legal-*` ids the repoint brought in. Rejected,
for three reasons:

1. **It is a one-way door an agent would be closing alone.** `STRUCTURE.md`: ids are *"never
   reused"*, and `old_ids:` exists precisely because a rename is expensive. Whether a conversation
   is one row with a JSON message array or a thread row plus a turn row is the single biggest open
   question of this part (`q.chat-is-not-stored`, §7). Naming the folder after one of those answers
   writes the answer into every id in the part before the PM has seen the question.
2. **It would be the only invented id in the book.** part-4 handled "behaviour the code does not have
   yet" with `ours: no-code-yet` pages **under the existing thing's folder, under the existing
   thing's id** (`prd-work/plan.md` §4b). It never invented a thing id. There is no precedent for
   inventing a table name, and one part should not start one.
3. **It does not even serve the naming rule's purpose.** The rule exists so two agents cut the list
   the same way. Two agents reading `fe:clavia/chat/types.ts` both find `interface Thread`; two
   agents guessing at a future schema do not agree on anything.

### 1.4 The rule this plan uses instead

> When a thing has no stored table, its id is the name the code declares for its shape, lowercased
> and hyphenated, prefixed where the bare word would be ambiguous in the book's one id space. Its
> source is the `interface` line, quoted.

That gives three ids, every one of them traceable to a line on disk:

| id | the shape it names | source |
|---|---|---|
| `chat-thread` | `interface Thread` | `fe:clavia/chat/types.ts:81 "export interface Thread {"` |
| `chat-turn` | `type Message = UserMessage \| BotMessage` | `fe:clavia/chat/types.ts:79 "export type Message = UserMessage \| BotMessage"` |
| `canvas` | `interface OpenArtifact` | `fe:clavia/artifact/artifactStore.ts:7 "export interface OpenArtifact {"` |

`chat-` prefixes `thread` and `turn` because both words are already load-bearing elsewhere in this
book in another sense: `thread_ref.thread_id` on the request is *an outside_ chat thread, not one of
these (`prd-work/plan.md` §3), and "thread" is what `part-4-requests` calls a request's activity
list. `canvas` takes no prefix: it is the PM's own word for it and nothing else in the book claims
it. `OpenArtifact` is not used as the id because "artifact" in this book already means the platform's
`e_artifact_detail` row (§4) and the card on a turn — three meanings for one word, so the glossary
gets a row and the folder takes the PM's word.

**This rule needs a decision page, not a silent choice.** `dec.2026-10-29.a-thing-with-no-table`,
written by `front-pages` in wave 3, `decided_by` the project owner (step: recommended), options:
*name from the code's declared shape | invent the target table name | no folders, everything a field
of a single `chat` page*. Chosen: the first. It also records that the three ids do not move whichever
way `q.chat-is-not-stored` is answered — which is the point of naming from the code rather than from
a schema.

### 1.5 The glossary rows this forces

`front-pages` adds four rows to `prd/part-0-front/glossary.md`, each naming the others under "not the
same as": `word.chat-thread` (a conversation in the master chat) vs `word.activity-thread` (a
request's activity list, part-4) vs `word.service-hub-case` (the platform's stored chat, §4); and
`word.canvas` (the second column) vs `word.artifact-card` (the card on a turn) vs
`word.e-artifact-detail` (the platform's stored canvas row).

---

## 2. Parts

Part order and folder names are unchanged: the nav rail's own order
(`fe:clavia/Shell.tsx:23 "const NAV: NavItem[] = ["`). Only part-1's feature ids are new.

| part folder | menu area | order | feature ids |
|---|---|---|---|
| part-0-front | (no menu area: the front matter) | 0 | n/a: holds every feature row |
| **part-1-chat** | **New Chat** (`Shell.tsx:24 "{ to: '/', label: 'New Chat', icon: 'plus', primary: true }"`) | **1** | **feat.chat-ask, feat.chat-threads, feat.chat-flows, feat.chat-canvas** |
| part-2-playbooks | Playbooks | 2 | not written; see §8 |
| part-3-templates | Templates | 3 | not written |
| part-4-requests | Intake | 4 | the six `feat.intake-*`, written, untouched by this plan |
| part-5-agents | Agents | 5 | not written |
| part-6-vault | Vault | 6 | not written |
| part-7-contracts | Contracts | 7 | not written |
| part-8-projects | Projects | 8 | not written |
| part-9-settings | Settings | 9 | not written |

### 2.1 Four features, because the part holds four jobs

`agents/planner.md` rule 6 gives one `feat.<part slug>` unless a part holds two or more features.
This one holds four distinct jobs, each with its own controls and its own failure:

| feature id | one-line job | depth proposed | why |
|---|---|---|---|
| feat.chat-ask | ask Clavia something and read how it got there | medium | the trace, the citations, the suggestions and the composer. Nothing is stored and no model answers, so most rules are `today` statements about a prototype |
| feat.chat-threads | keep, find, rename and delete your conversations | medium | the rail's History, the title menu, the More menu. Two of its eleven controls do something; nine are toasts |
| feat.chat-flows | every AI flow starts here, and the right one runs | **full** | this is the PM's sentence. Which flow runs is decided by a string prefix on an id nobody set deliberately (§5.3), and one of the three flows tells a person their work is filed when it is not (`f.submit-with-ai-reports-a-success-it-did-not-have`) |
| feat.chat-canvas | the thing the flow is working on, beside the conversation | medium | the frame only: one at a time, expand, resize, version, and closed by any route change. What is inside it belongs to part-2 and part-4 |

Depth is the PM's call, not the planner's: `q.chat-depth` in §7, recommended as the table above, with
a default. This mirrors `q.intake-depth`, which the owner answered for part-4 on 2026-10-28.

---

## 3. Things

| thing id | part folder | owner agent | placed by rule | source |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/ | **chat-writer** | split rule leg 1 (a person renames and deletes one by itself) and leg 2 (an artifact card stores its id). Part by rule 1: every control that writes it is a chat control | fe:clavia/chat/types.ts:81 "export interface Thread {" |
| chat-turn | part-1-chat/chat-turn/ | **chat-writer** | split rule leg 1 only: five controls act on one turn by itself. Holds no action pages — see §3.2 | fe:clavia/chat/types.ts:79 "export type Message = UserMessage \| BotMessage" |
| canvas | part-1-chat/canvas/ | **canvas-writer** | split rule leg 1: six controls act on it by itself, and its six writes have no other home. Part by rule 1 | fe:clavia/artifact/artifactStore.ts:7 "export interface OpenArtifact {" |
| service-hub-case | not written | — | the platform's stored chat, and it is the copilot's, not the master chat's. §4 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_0.json:295 "service_hub_case" |
| service-hub-message | not written | — | the platform's stored turns, the copilot's. §4 | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_0.json:390 "service_hub_message" |
| e-ai-agent-conversation-state | not written | — | the platform's record of which agent is in a chat, read by two Legal automations and written by none. §4 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_0.json:1082 "e_ai_agent_conversation_state" |
| e-artifact-detail | not written (**reason reworded**, §9.1) | — | the platform's stored canvas row. Its present reason in `features.md` is wrong twice over. §4 | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:574 "e_artifact_detail" |

Three folders. Four `not-written` reasons, of which three are new rows and one is a rewording.
The other 19 inventory things are untouched by this plan: see §10.

**The shape of this part, in one line:** every thing with a folder has no stored table, and every
stored table gets a `not-written` reason. That inversion is the part, and the book should say it out
loud on `feature-chat-flows.md`.

### 3.1 Why `chat-thread` earns a folder even though pin and archive are toasts

The brief this plan was given says a thread is *"a thing a person acts on by itself (rename, pin,
archive, delete)"*. Two of those four are real. **Pin, Mark as unread and Archive are toasts, and
`interface Thread` has no field for any of them** (`types.ts:81-87`: `id`, `title`, `meta`,
`messages`, and nothing else). The real writes are `rename` (`chatStore.ts:281`) and `remove`
(`:282`). The folder is earned on those two plus leg 2 — a bot turn's artifact card stores a thread
id in its own `href` (`chatStore.ts:95 "href: \`/chat/${threadId}\`"`), and `ThreadScreen.tsx:100`
reads it back out with a regex. Leg 2 satisfied; the folder stands. The nine dead menu items become
§7's questions and §6's `no action:` rows, not fields.

### 3.2 Why `chat-turn` earns a folder, and why it holds no action pages

Leg 1, with five controls that act on one turn by itself, three of which are in the inventory:

| control | what it does | source |
|---|---|---|
| screen.user-turn.copy | copies that turn's text | `fe:clavia/chat/ThreadScreen.tsx:223 "Copy"` (inventory id, `browser_only: true`) |
| screen.user-turn.edit | toast "Editing a sent message comes with a live model." | `ThreadScreen.tsx:224` |
| screen.bot-turn.copy | copies that turn's text | `ThreadScreen.tsx:173 "Copy"` (inventory id) |
| screen.bot-turn.retry | toast "Retry comes with a live model." | `ThreadScreen.tsx:174` |
| screen.bot-turn.more | that turn's own menu | `ThreadScreen.tsx:178` (inventory id) |

It holds **no action pages**, and this is correct rather than a gap. Every write in the chat layer
writes `threads[]` — `start`, `ask`, `seed`, `requestThread`, `playbookThread`, `rename`, `remove`,
and the internal `patchBot`/`append` helpers all `set((s) => ({ threads: ... }))`. A turn is never
written by itself; it is written as part of a thread write. `agents/planner.md` rule 4 — *"Place each
action under the folder of the thing it writes. Never move an action to another thing"* — therefore
puts all seven under `chat-thread/`. The `party` precedent in §1.1 is exactly this: a folder, no
actions, *"I did not invent actions for it."*

What the folder is **for** is one home each for four fact families that would otherwise crowd the
thread page: the trace (`TraceStep`, `TraceRow`), the citations (`Cite`), the artifact card
(`ChatArtifact`) and the per-turn cost. Plus one fact that needs saying once, loudly:

**A turn has no identity.** It is addressed by array index — `patchBot(threadId, index, ...)`
(`chatStore.ts:46`), `thread.messages.map((m, i) => ...)` keyed by `i`
(`ThreadScreen.tsx:401-403`). There is no turn id anywhere in `types.ts`. That is why Retry and Edit
can only ever be toasts, and it is the strongest argument for option (b) of `q.chat-is-not-stored`.
One rule, `chat-turn.r.a-turn-has-no-id`, status `today`, on `chat-turn/00-about.md`.

The option rejected: make a turn a field of `chat-thread`, put the five controls on the screens page
as `no action:` rows, and send cost formatting to a conventions page. Rejected because the trace,
cites, card and cost are four unrelated families, and the thread page's job is the conversation a
person renames and deletes. The cost **format** does go to a conventions page (§6.2); the cost
**rule** stays on the turn.

### 3.3 Why `canvas` is part-1 and what is not its

The PM's sentence is *"rest tthe flows the canvas evrything remains according to the flow"* — the
canvas follows whichever flow is running. So the cut is: **the canvas's frame is part-1; the canvas's
contents belong to the flow.** The frame is `ArtifactPanel.tsx:638-659`, which is all of fourteen
lines and holds the resize separator plus a two-line switch on `open.kind`; everything below it
(`PlaybookArtifactLive`, 500 lines) is the live playbook editor and is part-2.

Two fields of `useArtifactStore` are the playbook canvas's, not the frame's, and are `not-written`:
`flash` (*"A clause just changed from chat"*, `artifactStore.ts:33`) and `idxHidden` (*"Hides the
clause list on every playbook"*, `:35`). Both are written from the chat — `chatStore.ts:70`
`setFlash(spec.clauseId)` — but both are facts about a playbook clause list, and rule 1 places them
where the controls that act on them are. Reason: part-2-playbooks, not written. `vi`/`setVersion`
**stays** in part-1, because `chatStore.ts:71` `setVersion(null)` is the chat writing it and the
field is declared generically (*"The version being read; null is the latest"*).

### 3.4 Things that became fields, and things that are not even fields

| name | held in | reason |
|---|---|---|
| `ChatArtifact` (the card on a turn) | chat-turn.f.artifact | leg 1 holds (a person clicks it) but it writes nothing of its own, and the shape is stored in exactly one place, `BotMessage.artifact` (`types.ts:72`). A field, with a kinds list for its five values (§5.1). Source: `types.ts:54 "export interface ChatArtifact {"` |
| `TraceStep`, `TraceRow` | chat-turn.f.steps | stored only on `BotMessage.steps` (`types.ts:69`). One field; the trace's own open/close is screen state. Its `source` values are a kinds list (§5.1) |
| `Cite` | chat-turn.f.cites | stored only on `BotMessage.cites` (`types.ts:71`); a citation is a pointer into the trace, resolved by index at `ThreadScreen.tsx:53` |
| the per-turn and per-thread cost | chat-turn.f.cost (derived), chat-thread.f.cost (derived) | not stored at all: computed on read from word and row counts, memoised in a `WeakMap` (`fe:clavia/chat/cost.ts:11`). Written as two derived-value rules plus `q.chat-cost-is-invented` |
| `Pill` and `PillKind` (what / who / skill / where / src) | **nothing** | not a thing and not a field. Component state (`Composer.tsx:140 "const [pills, setPills] = useState<Pill[]>([])"`), flattened into the message text at `:240` and discarded at `:243`. The only trace it leaves in a record is the `"{labels joined by ' · '} — {text}"` prefix of `UserMessage.text`. Written as the five values in a closed value list in `chat-thread.ask`'s fields, exactly as part-4 wrote its eight unlisted pick lists, plus one rule `chat-thread.ask.r.pills-are-flattened-into-the-text` |
| `MODELS` (six models) | **nothing** | component state (`Composer.tsx:146`), read by the button's own label at `:499` and by nothing else. `submit()` (`:237-246`) never reads it. Not a kinds page: no field holds it. `q.chat-model-picker-does-nothing` |
| `APPS` (five apps) | **nothing** | component state (`Composer.tsx:142`); the toggle at `:327` writes only itself, and the only reader is the counter at `:374`/`:465`. `q.chat-apps-toggles-connect-nothing` |
| `SKILLS` (6), `AGENTS` (7), `PROJECTS` | **nothing** | module constants at `Composer.tsx:72-77`; picking one adds a pill, which §3.4 row 5 covers. `PROJECTS` is read from `SEED_PROJECTS`, a part-8 seed |
| the cost `TIER` table (`opus`, `sonnet`) | **nothing** | a hardcoded two-row table at `cost.ts:6-9`, with tier names matching none of the six models offered. Part of `q.chat-cost-is-invented` |
| `DraftState` / `RequestDraft` (`useDraftStore`) | — | not part-1 at all. It is the request taking shape, and the boundary keeps the request and its create action in part-4-requests. part-1 holds only the rule that an `rq-ses-` thread runs that flow (§5.3) |
| `Thread.meta` (`"4m"`, `"2h"`, `"now"`) | chat-thread.f.meta | a field, and a strange one: a pre-rendered string, not a timestamp (`types.ts:84-85`), set to the literal `'now'` by every one of the five makers. So the rail cannot age a conversation. One `today` rule and a findings row (§11) |

No new `json_id_paths` work: the repoint inventory's 16 rows are all on `legal_*` and `OBJ_lb_*`
holders and belong to the repoint note, not to this plan.

---

## 4. The stored chat things: what they really are, and whose

The brief named two. There are **four**, and all four are platform rows that belong to the
`/assistant` copilot's lineage, not to the master chat. None is defined as an `ENTITY_TYPE` anywhere
in this repo (`backend/entities/ENTITY_TYPE/` holds 21 files, all `OBJ_lb_*` or `legal_*`); each is
referenced by table name from a Legal automation, which is exactly what a platform-owned object looks
like in this export.

| inventory thing | what it really is | written by anything here? | whose |
|---|---|---|---|
| `service-hub-case` | the platform Enterprise Chat conversation row. The case a chat runs in, titled by `properties.subject`, carrying `additional.runtimeContext.legalRequestId` | **yes, once.** `Legal Intake \| Update Draft` node `n_subj`, *"Title the chat after the request"*, `storage_by_unifyapps_update_records`, sets `properties.subject` on the case matched by `n_req.outputs.properties.draftCaseId` (`be:.../6adcfd7f230de622dde3affc_0.json:1051`) | the copilot's |
| `service-hub-message` | its turns. Keyed by `properties_caseId`, typed `properties_type: "fan"`, agent-internal turns marked `internalMessageType: "AGENT_INTERNAL_RESPONSE"` | read only here (`Legal Intake \| Before Turn` node `n_msgs`, *"The person's messages, newest first"*, `fetch_records`, limit 10). Turns are created by a **platform** automation, `67a31b86addac8605df79166`, called from `:835` *"Brief the agent, hidden from the person"* | the copilot's |
| `e-ai-agent-conversation-state` | the platform's record of **which agent is currently in that chat**. Exactly one field is ever read: `currentAIAgentId` | **no.** Two read-only `fetch_records` nodes, both titled *"Is the agent in that chat?"* — in `Legal Intake \| Update Draft` (`:1082`) and `Legal Document \| Save Version` (`be:.../6adf4d0a923f9d23880fb640_0.json:858`), each feeding an `EXISTS` branch titled *"The agent is there?"* | the copilot's |
| `e-artifact-detail` | the platform's **canvas/artifact record** — the doc editor and the playbook viewer. Fields touched: `properties.caseId`, `properties.artifactType` (`DOC_EDITOR`, `PLAYBOOK`), `properties.versionDetails[]`, `properties.artifactName`, `properties.pageInputs` | **no.** Read by `Legal Intake \| After Turn` (`:574` *"Their docs' named versions"*, `:625` *"Docs made in this chat"*) and by `LB \| playbook.import_from_eb` (`:550` *"Read the Enterprise Brain artifacts"*) | the copilot's, and the Enterprise Brain's |

### 4.1 What follows from that

1. **The master chat's own persistence is entirely unbuilt.** The only stored conversation, the only
   stored turns, the only stored canvas and the only record of which agent is answering all belong to
   the platform surface that `/assistant` mounts. `grep` over `app/src` finds **no** reference to
   `service_hub_case`, `service_hub_message`, `e_ai_agent_conversation_state`,
   `6adcef0b3eb44e40e00be9a4`, `6adcfd7f230de622dde3affc` or `6adf523fdc9159704c39f9f3`. The three
   `e_artifact_detail` hits in `app/src` are comments (`components/artifacts.tsx:14`, `:37`,
   `data/automationTypes.ts:344`); the one live binding is the playbook import
   (`data/callables.ts:319 "automationId: \"6ae1a3d90b29da15b98ab40e\""`).
2. **So the four get `not-written` reasons, not folders** — even though they are the only things in
   this part that satisfy `STRUCTURE.md`'s id sentence perfectly. The PM confirmed the master chat is
   the target; a copilot table is outside it. This is the inversion named at the end of §3.
3. **It sharpens `q.chat-is-not-stored` into a real option (c)**: rebuild the master chat on the
   platform's own Enterprise Chat runtime, which already has a case row, a turn row, an agent-state
   row and a canvas row, and already has the Legal Intake agent wired into `user_prompt_submit` and
   `post_agent_response`. That option is not a guess — it is four saved automations deep.
4. **`legal-request.legal-intake-update-draft` writes a chat table from another part's action.** Its
   inventory `thing` is `legal-request`, so it belongs to the repoint change note and part-4, and
   this plan does not claim it. But it is the same shape as `prd-work/plan.md` §9 row 1
   (`obj-lb-request-activity.lb-review-complete`): an action whose page sits in one part while one of
   its writes lands in another's table. Default, as that row's default was taken: leave the action
   with its own thing, and say on the `service-hub-case` `not-written` row that this automation
   renames the case. Named in §9.3 for the lead, not spent as a PM question.

---

## 5. What the surface holds

Re-verified line by line. Where the brief and the code differ, the code wins and §11 records it.

### 5.1 Kinds lists

| list | file | part folder | owner | held in field | values |
|---|---|---|---|---|---|
| kinds-trace-source.md | `types.ts:6-28 "export type SourceKey ="` | part-1-chat | chat-writer | `chat-turn.f.steps[].source`, `.rows[].source`, `.cites[].source` — three fields, one list | 22: internal, web, read, think, skill, doc, edit, playbook, project, registry, request, template, imanage, sharepoint, box, drive, outlook, gmail, slack, teams, salesforce, word |
| kinds-chat-artifact.md | `types.ts:55 "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'"` | part-1-chat | chat-writer | `chat-turn.f.artifact.kind` | 5: playbook, template, contract, doc, request |
| kinds-canvas.md | `artifactStore.ts:8 "kind: 'playbook' \| 'request'"` | part-1-chat | canvas-writer | `canvas.f.kind` | 2: playbook, request |

Each kind row must call action ids, as `STRUCTURE.md` requires. The two canvas kinds call
`canvas.open-playbook` and `canvas.open-request`. The five card kinds are the more interesting page,
because **the two lists do not line up**, and that is a verified behaviour, not a doubt:
`useOpenArtifact` (`ThreadScreen.tsx:98-104`) opens the canvas for a `playbook` href and an
`rq-ses-` href and calls `navigate(a.href)` for everything else. So `template`, `contract` and `doc`
cards leave the conversation instead of opening beside it. Three kind rows call
`no action: navigates away, see chat-turn.r.three-card-kinds-leave-the-chat`.

The 54 inventory `kinds` rows are all `OBJ_lb_*`/`legal_*` and belong to other parts. All three pages
above are read from the frontend's own type declarations, which is the same route part-4 took for its
eight unlisted pick lists (`f.reader-missed-pick-lists`).

### 5.2 Screen controls: one id list, one owner

`prd/screens/part-1-chat.md`, owned by **chat-screens-writer** alone, is the single home for every
part-1 control id. No other agent invents one; an action page names the id and stops. Three ids come
from the inventory and are kept **verbatim** so they are not orphaned: `screen.user-turn.copy`,
`screen.bot-turn.copy`, `screen.bot-turn.more` (all three in the repoint inventory's
`gaps.browser_only_controls`, all three `calls: "none: browser only"`). The rest are read from the
frontend with a `file:line` and an exact quote each, as part-4's 84 were.

The groups, with the count the screens writer must produce and the action cell each row takes:

| group | file | rows | notes |
|---|---|---|---|
| Home | `fe:clavia/home/HomeScreen.tsx` | 1 | `screen.home-screen.send` → `chat-thread.start` (`:22 "void navigate(\`/chat/${start(text)}\`)"`) |
| Rail | `fe:clavia/Shell.tsx` | 6 | new-chat, collapse, history-toggle (`:88`), history-chevron (`:95`), history-item (`:106`), **history-see-all** (`:92`, no `onClick` at all → `no action:` + question) |
| Thread header | `fe:clavia/chat/ThreadScreen.tsx` | 11 | title-menu (`:266`), pin (`:273`), mark-unread (`:274`), rename (`:276`), add-to-project (`:284`), delete (`:286`); thread-rename input (`:248`, Enter and blur save, Escape cancels); cost button (`:351`); share (`:360`); artifact-shortcut (`:436`); more (`:378`) |
| Thread More menu | same | 4 | view-files (`:386`), pin-chat (`:387`), archive (`:388`), move-to-project (`:390`) — four toasts |
| Turns | same | 10 | user copy (`:223`), user edit (`:224`), bot cost-chip (`:169`), bot copy (`:173`), bot retry (`:174`), bot more (`:178`), more-copy (`:181`), more-move-to-project (`:182`), cite (`:56`), artifact-card (`:110`), suggestion (`:190`) |
| Trace | `fe:clavia/chat/Trace.tsx` | 1 | `screen.trace.toggle` (`:89 "<button className=\"trace-head\" type=\"button\" aria-expanded={open}"`) |
| Composer | `fe:clavia/chat/Composer.tsx` | 24 | §5.2.1 |
| Canvas frame | `fe:clavia/artifact/ArtifactPanel.tsx` | 6 | resize separator (`:651`), generic full-screen (`:677`) and close (`:680`); the request panel's full-screen (`:677`) and close (`:680`) are the same two rows; the playbook header's back (`:456`), full-screen (`:540`), close (`:544`) and version-history (`:510`) are **part-2's rows except** version-history and close, which write `canvas` fields — see §5.2.2 |
| Route change | same | 1 | `event: auto`, `ArtifactPanel.tsx:622-627 "if (o && pathname !== o.route) close()"` → `canvas.close`. `CONTRACT.md` allows an `event: auto` start that no person clicks |

**The composer is one component in two shapes, so it gets ONE set of ids.** `Composer.tsx` is
rendered by `HomeScreen.tsx:17` (full, two rows) and by `ThreadScreen.tsx:411` (`mini`, one row,
`key={thread.id}`). The screens writer must not produce two sets, and the `send` row's action cell
is the `<a> or <b>` shape `CONTRACT.md` allows: `chat-thread.start or chat-thread.ask` (home starts a
thread, a thread appends to it).

#### 5.2.1 Composer rows

`screen.composer.` + `send` (`:526`), `enter` (`:425`, Enter without Shift), `backspace-eats-pill`
(`:420`), `pill-remove` (`:380`), `plus` (`:433`), `upload-file` (`:450`, toast), `web-search` and
`deep-research` (`:456`, each toggles a `src` pill), `apps` (`:463`, cascade), `app-toggle` (`:327`,
one row covering all five apps), `skills` (`:470`), `agents` (`:471`), `projects` (`:472`),
`cascade-pick` (`:354`, one row for all three cascades), `cascade-search` (`:341`),
`create-document` / `-presentation` / `-sheet` / `-app` / `-routine` (`:474-482`, five rows, each
adding a `what` pill with its own placeholder hint), `model` (`:487`), `model-pick` (`:505`),
`token-menu` (`@` and `/`, `:258 "const m = /(^|\\s)([@/])([^@/\\s]{0,24})$/.exec(...)"`),
`token-pick` (`:538`), `token-arrows` (`:402`, ArrowUp/ArrowDown/Enter/Tab/Escape).

#### 5.2.2 The canvas rows that are part-1's and the ones that are not

`ArtifactPanel.tsx` is 690 lines and most of it is the live playbook editor. The screens page takes
only the rows whose `onClick` writes `useArtifactStore`: the resize separator (`:651` →
`canvas.set-width`, committed on pointer-up at `:641`), full-screen (`:677` → `canvas.set-expanded`),
close (`:680` → `canvas.close`), the playbook header's close and full-screen (`:544`, `:540` →
`canvas.close`, `canvas.set-expanded`, via `doClose`/`toggleFull` at `:351`/`:363`), and the version
menu's pick (`:585 "onPick={(i) => setVersion(i === versions.length - 1 ? null : i)}"` →
`canvas.set-version`). Everything else on that file — publish, archive, restore, rename, new clause —
is `not-written: part-2-playbooks`. One row is worth naming because it crosses both ways:
`:363 toggleFull` calls `editWithChat` (`:356`) when a full-screen playbook opened from the list is
toggled, which navigates into a `pb-ses-` thread. Its action cell is
`canvas.set-expanded or chat-thread.playbook-thread`.

#### 5.2.3 Controls that start a part-1 action from another part's screen

Each of these is a `started_from` ref for a part-1 action page. **The control row lives on the other
part's screens page, and part-1 must not redefine it.** For part-4 that page is written, and
`screen.intake-list.new-with-ai` is already defined on it (`prd-work/plan.md` §4c).

| control | starts | source |
|---|---|---|
| screen.intake-list.new-with-ai ("Submit with AI") | chat-thread.request-thread | `fe:clavia/intake/IntakeListScreen.tsx:219 "run: () => navigate(\`/chat/${requestThread()}\`)"`. **Already on `prd/screens/part-4-requests.md`** — cite it, do not redefine |
| the request canvas's Submit | chat-thread.ask (with the literal text `'Submit the request'`) | `fe:clavia/intake/RequestArtifact.tsx:31 "ask(threadId, 'Submit the request')"`. A part-4 control; cite it |
| the request page's Ask Clavia box | chat-thread.start | `fe:clavia/intake/RequestPage.tsx:421 "navigate(\`/chat/${start(...)}\`)"`, submitted by Enter at `:802`. A part-4 control; cite it. **Not currently on part-4's screens page** — §9.2 |
| Vault: Ask Clavia about a vault, and about a file | chat-thread.start | `fe:clavia/vault/VaultPage.tsx:28`, called at `:293` (the vault) and `:327 "{ label: 'Ask Clavia', onSelect: (f) => ask(v, f) }"` (a file). part-6, not written → the action page's `started_from` names them and the screens page carries a `not-written` pointer |
| a project's chat | chat-thread.seed | `fe:clavia/projects/ProjectPage.tsx:45 "id: \`proj-ses-${p.id}-${c.id}\`"`. part-8, not written |
| a template's Create draft | chat-thread.seed | `fe:clavia/templates/TemplatePage.tsx:265 "id: \`tpl-ses-${pbUid('draft')}\`"`. part-3, not written |
| the canvas's Edit with chat | chat-thread.playbook-thread | `fe:clavia/artifact/ArtifactPanel.tsx:357 "const id = playbookThread(pb.id)"`. part-2, not written |

Because five of these seven live in parts that are not written, the five action pages they start
carry `started_from` refs that no screens page defines yet. `K44` accepts a value *"named by the
inventory"* or *"defined in the book"*; neither holds for a part-6 control. **The five must be
defined on `prd/screens/part-1-chat.md` as rows marked `other part: part-6-vault` (and so on), with
their own `fe:` quote**, exactly as part-4 defined its own controls when the reader missed them
(`f.reader-missed-controls`). The screens writer owns them; no future part re-owns them without an
`old_ids:` rename. Flagged to the lead in §9.4 because it is a boundary decision, not a style one.

### 5.3 Flow dispatch is by thread-id prefix

`chatStore.ts:181-217` is `run`, and the dispatch is its first four lines:

```
const pbId = pbIdOfThread(threadId)            // :188
if (pbId) return playbookTurn(...)             // :189
const draftId = draftIdOfThread(threadId)      // :190
if (draftId) return requestTurn(...)           // :191
const turn = planTurn(prompt)                  // :193
```

The prefix test is in the helpers, one line each:
`fe:clavia/playbooks/playbookChat.ts:9 "threadId.startsWith('pb-ses-') ? threadId.slice(7) : null"`
and `fe:clavia/intake/draftStore.ts:41 "threadId.startsWith('rq-ses-') ? threadId.slice(7) : null"`.
`ThreadScreen.tsx:318` tests `'rq-ses-'` a third time, independently, to open the canvas.

Every prefix in the app, and which flow each gets:

| prefix | made by | flow it runs | where it is written |
|---|---|---|---|
| `pb-ses-<pbId>` | `playbookChat.ts:8` | the playbook flow | part-2, **not written** (§8) |
| `rq-ses-<draftId>` | `chatStore.ts:237` | the intake flow | the conversation here; the request and its create action in part-4 |
| `live-<n>` | `chatStore.ts:225` | the canned planner | part-1 |
| `ses-<slug>` | `sessions.ts:9, :68, :102, :138, :172` (5 seeds) | the canned planner | part-1 |
| `proj-ses-<p>-<c>` | `ProjectPage.tsx:45` | the canned planner — **no project flow exists** | part-1 names it; part-8 not written |
| `tpl-ses-<uid>` | `TemplatePage.tsx:265` | the canned planner — **no template flow exists** | part-1 names it; part-3 not written |

So the last two prefixes look like flows and are not: a project thread and a template thread are
seeded with one canned bot turn and then fall through to `planTurn`, which matches on words and
knows nothing of the project or the template. One rule, `chat-thread.ask.r.dispatch-is-by-prefix`,
status `today`, with every prefix in it, and one `today` rule saying the two fall through. This is
the heart of `feat.chat-flows` and the reason that feature is the only one proposed at full depth.

### 5.4 The canned planner, written as what it is

`feat.chat-ask` must not describe `planTurn` as a model. Three `today` rules on
`chat-thread.ask`, each with a source: the plan is chosen by the first of eight regexes that matches
the lowercased prompt (`planner.ts:227-230`), the trace steps and their counts are literals
(`:17-29` and seven more), and the fallback admits it found nothing (`:221 "Nothing in our playbooks
or vaults answers that directly."`). The title is cut to 38 characters on a word boundary
(`:233-237`) — one rule, because the rail's History shows it. Nine named rules at most; the eight
plans themselves are not nine rules, they are one rule plus one example.

---

## 6. Actions per owner

Thirteen action pages. **Under 20, so part-1 is not split by the size rule** — but it has three thing
folders and the split rule gives each folder one owner, so it has two writing owners.

| owner agent | action ids |
|---|---|
| chat-writer | chat-thread.start, chat-thread.ask, chat-thread.seed, chat-thread.request-thread, chat-thread.playbook-thread, chat-thread.rename, chat-thread.remove |
| canvas-writer | canvas.open-playbook, canvas.open-request, canvas.close, canvas.set-expanded, canvas.set-version, canvas.set-width |

Every one of the thirteen writes the record of the thing whose folder it is in. Verified per action:

| action id | what it writes | started_from | source |
|---|---|---|---|
| chat-thread.start | prepends a thread with one user turn, then runs the turn | screen.home-screen.send; screen.composer.send; the request page's Ask box; Vault ×2 | `chatStore.ts:224-230` |
| chat-thread.ask | appends a user turn, then runs the turn | screen.composer.send (mini); screen.bot-turn.suggestion; the request canvas's Submit | `chatStore.ts:231-234` |
| chat-thread.seed | adds a thread made elsewhere, unless its id is already there | ProjectPage; TemplatePage | `chatStore.ts:254-257` |
| chat-thread.request-thread | makes a draft, then a thread `rq-ses-<draftId>` with one canned bot turn | screen.intake-list.new-with-ai | `chatStore.ts:235-253` |
| chat-thread.playbook-thread | makes `pb-ses-<pbId>` with two canned turns, or returns the one that is there | the canvas's Edit with chat | `chatStore.ts:258-280` |
| chat-thread.rename | sets `title` | screen.title.rename, screen.thread-rename.commit | `chatStore.ts:281` |
| chat-thread.remove | drops the thread from the list and navigates to `/` | screen.title.delete | `chatStore.ts:282`, `ThreadScreen.tsx:292-294` |
| canvas.open-playbook | sets `open` to a playbook and `expanded` | screen.bot-turn.artifact-card, screen.thread-screen.artifact-shortcut, the canvas's Edit with chat; also `chat-thread.playbook-thread` via `started_by` | `artifactStore.ts:45-46` |
| canvas.open-request | sets `open` to a request draft | the `rq-ses-` effect at `ThreadScreen.tsx:317-320` (`event: auto`); screen.bot-turn.artifact-card | `artifactStore.ts:47` |
| canvas.close | clears `open` and `expanded` | screen.canvas.close ×2; the route-change effect (`event: auto`) | `artifactStore.ts:48`, `ArtifactPanel.tsx:622-627` |
| canvas.set-expanded | sets `expanded` | screen.canvas.full-screen ×2 | `artifactStore.ts:49` |
| canvas.set-version | sets `open.vi` | the version menu's pick; also `chat-thread.ask` (the playbook flow calls `setVersion(null)`) via `started_by` | `artifactStore.ts:50`, `chatStore.ts:71` |
| canvas.set-width | sets `width` on pointer-up | screen.canvas.resize | `artifactStore.ts:51`, `ArtifactPanel.tsx:641` |

### 6.1 Three actions `chat-thread.ask` must not be made to carry

`ask` → `run` dispatches to three different turn runners, and only one of them is part-1's. The
intake flow (`requestTurn`, `chatStore.ts:84-179`) writes `useDraftStore`, `useIntakeStore` and
`useTemplateStore`; the playbook flow (`playbookTurn`, `:57-80`) writes `usePlaybookStore` and
`useArtifactStore`. By rule 4 those writes are actions on **other** parts' things, so
`chat-thread.ask`'s page gets one ripple row per flow pointing out of the part, and the flows'
substance is `not-written` with the reasons in §8. `chat-thread.ask` itself writes `threads[]` and
`chat-thread.f.title` (`chatStore.ts:177`, the intake flow renames the thread after the draft).

### 6.2 Two conventions pages

`conventions/<area>.md` (template `book/templates/conventions.md`, kind `conventions`, id
`conv.<area>`, rules `conv.<area>.r.<slug>`), owned by **chat-screens-writer**, because its screen
text rows are the things that cite them and `K42` would otherwise bite on the repetition.

| page | rule it holds | why it is a convention and not an action's rule |
|---|---|---|
| `conventions/money.md` | `conv.money.r.how-money-is-shown`: under a cent and above zero reads `<$0.01`; otherwise two decimals with a leading `$` | `cost.ts:37 "(n < 0.01 && n > 0 ? '<$0.01' : \`$${n.toFixed(2)}\`)"`. Cited by the cost button, the cost chip and two tooltips — four rows, one rule |
| `conventions/not-built-yet.md` | `conv.not-built-yet.r.a-control-that-is-not-built-says-so`: a control with nothing behind it shows a toast naming what it waits for, and changes nothing | **eleven** chat toasts share this shape, every one of them in the repoint inventory's `screen_texts`: "Retry comes with a live model.", "Editing a sent message comes with a live model.", "Sharing a conversation comes in a later phase.", "File upload comes with the Vault, in a later phase.", "No files in this conversation yet.", "Pinned." ×2, "Marked unread.", "Archived.", "Moving chats into projects comes with the project page." ×2, "Adding chats to projects comes with the project page." |

`conv.not-built-yet` also covers part-4's four document stubs, which today carry their own text. §9.5
asks the lead whether to repoint those four rows in the same change note; this plan does **not** let
any agent edit a written part-4 page on its own initiative.

The eleven toast texts also force one real finding into the open: two of them say the same thing in
two different wordings ("Moving chats into projects…" at `ThreadScreen.tsx:182` and `:390`, against
"Adding chats to projects…" at `:284`), and "Pinned." appears twice from two different menus
(`:273`, `:387`) for a thing with no field. Both become screen-text rows citing the one rule, plus
`q.chat-thread-has-no-pin-unread-or-archive`.

---

## 7. Questions for the PM

Ten. Every one has a `recommended` option, so `K49` cannot fire on an open one-way door. One is a
one-way door. None is a guess dressed as a rule: every dead control below is a question, with the
recommendation stated as a recommendation.

| id | one-way? | ask | options | recommended |
|---|---|---|---|---|
| **q.chat-is-not-stored** | **yes** | The master chat stores nothing: reload and every conversation is gone. Where does a conversation live? | (a) one thread row with the turns as JSON on it; (b) a thread row plus a turn row, each turn with its own id; (c) rebuild the master chat on the platform's Enterprise Chat, which already has `service_hub_case`, `service_hub_message`, `e_ai_agent_conversation_state` and `e_artifact_detail`, and the Legal Intake agent wired into it; (d) it stays a prototype and nothing is stored | **(b)** — a turn has no id today (`chat-turn.r.a-turn-has-no-id`), which is exactly why Retry and Edit can only be toasts, and why the cost chip cannot be attributed. (c) is the cheapest and should be priced before (b) is built, because all four tables already exist and are already wired |
| q.chat-depth | no | How deep should the four chat features be written? | as proposed (medium, medium, full, medium); full for all four; medium for all four; small for all four | **as proposed** — full for `feat.chat-flows` because flow choice turns on an undocumented id prefix and one flow reports a success it did not have |
| q.chat-model-picker-does-nothing | no | Six models are offered and the chosen one is never used: `submit()` (`Composer.tsx:237-246`) does not read `model`. Should the choice reach the turn, or should the picker go? | carry the chosen model with the ask and record it on the turn; keep the picker and let Auto always win, saying so on screen; remove the picker until a model answers | **carry it with the ask** — this is the only place a person says which model should answer, the cost chip already claims a tier per turn, and a master surface where every AI flow starts needs that on the record |
| q.chat-apps-toggles-connect-nothing | no | The composer's Apps menu toggles five apps and reads "{n} connected". Nothing outside the menu reads the toggles, and the state dies with the component. What does a tick mean? | make the composer read the workspace's connectors and connect through Settings → Channels only; let the composer scope one ask to chosen apps, without changing what is connected; remove the menu | **read the connectors, connect in Settings** — "connected" is a claim about the workspace, and `OBJ_lb_connector` is already the record that holds it (part-9). Scoping one ask is a separate, smaller feature |
| q.chat-see-all-has-no-screen | no | The rail's History has a `See All` button with no `onClick` at all (`Shell.tsx:92-94`). What should it open? | a History screen listing every conversation, with search and the title menu on each row; expand the rail's own fold in place; remove it | **a History screen** — the rail's fold shows every thread today only because there are five seeds; with a real store it is a short list and the overflow needs somewhere to go |
| q.chat-presence-is-empty | no | The thread header has `<div className="presence" />` with nothing in it (`ThreadScreen.tsx:349`), while Share is a toast. Who is meant to appear there? | nothing until sharing exists: remove the element; show who else is reading this chat, once a chat can be shared; show which agent is answering | **remove it until sharing exists** — and if it comes back, note that the platform already stores which agent is in a chat (`e_ai_agent_conversation_state.currentAIAgentId`), which is the third option on a plate |
| q.chat-cost-is-invented | no | Every turn shows a price in dollars to two decimals, and a chat shows a running total against a $5 budget. The number is computed from word and row counts against a two-row table whose tiers (`opus`, `sonnet`) name none of the six models offered (`cost.ts:6-9`). Is a money figure right? | show nothing until a real model bills a turn; show a non-money usage indicator (the ring without the dollars); keep the figure and label it an estimate; keep it as is | **show nothing until a model bills it** — a figure to the cent reads as billing, people will quote it, and today it is arithmetic over the length of a canned sentence. The ring is worth keeping on its own |
| q.chat-thread-has-no-pin-unread-or-archive | no | Pin, Mark as unread and Archive appear in two menus and are toasts; `interface Thread` has no field for any of them, and "Pinned." is shown from two places. Which are real? | all three become fields and sort the rail; pin only; none of the three, and the menu items go | **pin only** — pinning is what the rail's order needs and the only one with a visible job; unread needs a read marker per person and archive needs a second list, both of which are new features rather than fields |
| q.chat-move-to-project-says-two-things | no | Putting a chat in a project is offered from three menus with two different wordings, and all three are toasts. Is it one behaviour? | one behaviour, one wording, on the thread and nothing else; two behaviours (a chat into a project, a single turn into a project); drop it until projects are written | **one behaviour on the thread** — a single turn in a project with no turn id cannot be pointed at (`chat-turn.r.a-turn-has-no-id`), so the bot-turn menu's copy of it should go |
| q.chat-three-card-kinds-leave-the-chat | no | A turn's card has five kinds; the canvas opens two. A `template`, `contract` or `doc` card navigates away and closes the canvas. Should they open beside the conversation? | all five open in the canvas; the two that do stay, and the other three say where they are taking you before they go; as today | **all five open in the canvas** — the PM's sentence is that the canvas follows the flow, and leaving the conversation to read a template is the one thing that sentence rules out |

Not asked, because they are already filed for the devs and `agents/planner.md` §4 (Taskboard) says a
code defect goes in the notes, not the plan's behaviour: the five rows in §8.2.

---

## 8. Not written

### 8.1 Things and actions

| id | reason |
|---|---|
| service-hub-case | not-written: the platform's Enterprise Chat conversation row, and it is the copilot's, not the master chat's. One Legal automation writes it: `Legal Intake \| Update Draft` renames the case after the draft request (`be:.../6adcfd7f230de622dde3affc_0.json:1051 "Title the chat after the request"`). The master chat has no stored conversation at all; see q.chat-is-not-stored |
| service-hub-message | not-written: the platform's stored turns, keyed by case. Read by `Legal Intake \| Before Turn`; written only by a platform automation (`67a31b86addac8605df79166`), never by this app's code |
| e-ai-agent-conversation-state | not-written: the platform's record of which agent is in a chat. Two Legal automations read `currentAIAgentId` and none writes the row |
| e-artifact-detail | not-written, **reason reworded** (§9.1): the platform's canvas/artifact record — the doc editor and the playbook viewer. Read by `Legal Intake \| After Turn` as well as by the playbook import, so the present reason ("an import-only shape in Playbooks") is wrong on both counts |
| the playbook flow's substance | not-written: **part-2-playbooks is not written.** `playbookTurn` (`chatStore.ts:57-80`) bumps a version on `usePlaybookStore` and flashes a clause on the canvas; what a playbook is, what a version is and what a clause change means all live in part-2. part-1 writes only that a `pb-ses-` thread runs this flow, and one ripple row out of `chat-thread.ask` |
| canvas.set-flash | not-written: part-2-playbooks. The field is a playbook clause id (`artifactStore.ts:33`); the chat writes it, the playbook canvas reads it |
| canvas.set-idx-hidden | not-written: part-2-playbooks. "Hides the clause list on every playbook" (`artifactStore.ts:35`) |
| the `/assistant` copilot | not-written: the PM confirmed the master chat is the target. `App.tsx:61-64` still calls which of the two survives an open product decision; that is recorded on `feature-chat-flows.md` as a scope row, not left as a rule. `app/src/components/copilot.tsx` is 275 lines with no importer (§8.2) |
| the composer's Create targets (Document, Presentation, Sheet, App, Routine) | not-written: picking one adds a pill with a placeholder hint and nothing more (`Composer.tsx:474-482`). Five future surfaces, none of them in this book. One `today` rule on `chat-thread.ask` says a `what` pill only changes the prompt's text |
| the 6 inventory things of the `legal-*` layer | not this plan's: `legal-activity`, `legal-comment`, `legal-document`, `legal-intake-settings`, `legal-request`, `legal-template` all belong to the open note `chg.2026-10-29.intake-moves-to-legal-objects`. §10 |

### 8.2 Known defects — filed, and **not** planned as behaviour

| id | where it is filed | what part-1 does with it |
|---|---|---|
| f.submit-with-ai-reports-a-success-it-did-not-have | `prd-work/findings.md` (devs) | nothing as behaviour. `feat.chat-flows` carries one scope row naming it; the reply text (`chatStore.ts:116`) is a screen-text row whose rule cell says the store it writes is read by no screen |
| the playbook thread mutates the seed while the canvas renders live records | `prd-work/findings.md` (§11 adds the row) | a scope row on `feature-chat-flows.md`; the behaviour belongs to part-2 |
| contract cards link `/requests/RQ-149` while the handle is `REQ-149` | §11 adds the row | one screen-text row on `chat-turn`, and `q.chat-three-card-kinds-leave-the-chat` names it. Not a rule saying the card works |
| `app/src/components/copilot.tsx`, 275 lines, no importer | `prd-work/findings.md` | the `/assistant` `not-written` row above |
| f.reader-missed-controls / f.reader-missed-pick-lists | `prd-work/findings.md` | the reason the screens page is read from the frontend by hand (§5.2) and the three kinds pages from `types.ts` (§5.1) |

---

## 9. What this plan asks of pages that are already written

**No writing agent of this run edits a part-4 page, `features.md` or a decision page on its own
initiative.** Everything below is a request to `front-pages` in wave 3, or to the lead.

1. **`e-artifact-detail`'s not-written reason** (`features.md`, Not written table). Today: "an
   import-only shape read by a Playbooks action". It is a platform canvas record read by **two**
   automations, one of them an Intake/chat one (`Legal Intake | After Turn`). `front-pages` rewords
   it to §8.1's reason. This is the only existing row this plan changes.
2. **`screen.request-page.ask-clavia` is missing from part-4's screens page.** It starts
   `chat-thread.start` (`RequestPage.tsx:418-422`, Enter at `:802`) and part-4's 84 verified rows do
   not include it — `prd-work/notes/screen-controls.md` is a record of the **old** frontend
   (`repoint-note.md` §6). Options: (a) part-1's screens page defines it as an `other part:` row, as
   §5.2.3 does for the five unwritten parts; (b) the repoint change note adds it to part-4's page.
   **Default: (a)**, because part-4's screens page is being rewritten by the repoint note anyway and
   two agents must not both touch it.
3. **`legal-request.legal-intake-update-draft` writes `service_hub_case`.** An action in another
   part's folder writing a chat table. Default, matching `prd-work/plan.md` §9 row 1's default:
   leave the action where its own thing is, and name the write on `service-hub-case`'s not-written
   row. Raised here for the lead; not spent as a PM question.
4. **Five `started_from` controls live in parts that are not written** (§5.2.3). part-1's screens
   page defines them with `other part: <folder>` and an `fe:` quote, so `K44` passes and no future
   part silently re-owns the id. Lead's call; this is the shape the plan assumes.
5. **`conv.not-built-yet` should be cited by part-4's four document stubs** (§6.2). Not done by this
   run. Listed as an item for the change note so the lead can decide whether it belongs to this note
   or the repoint one.
6. **The change note.** Way 3 wants one: `prd/changes/open/chg.2026-10-29.chat-is-the-master-surface.md`,
   added rows by id, `changed:` holding only the one reworded not-written row,
   **`removed:` empty**. `repoint-note.md` §K65 is the reason: K65's removed test is `id not in
   defs`, so any non-empty `removed:` self-blocks the moment an added row lands. Owner: the
   integrator, written before wave 1 and moved to `changes/done/` at the end, with one line in
   `CHANGES.md`.

---

## 10. Counts, and the card's three numbers

### 10.1 Counts

| side | count |
|---|---|
| inventory things (`prd-work/repoint/inventory.json`) | 26 |
| of those, in a folder (both from the 2026-10-28 run: obj-lb-request, obj-lb-request-activity) | 2 |
| of those, with a not-written reason **before** this plan (one of them, e-artifact-detail, reworded by this plan) | 15 |
| of those, this plan gives a **new** not-written row | **3** (service-hub-case, service-hub-message, e-ai-agent-conversation-state) |
| of those, left to the open repoint note | **6** (legal-activity, legal-comment, legal-document, legal-intake-settings, legal-request, legal-template) |
| **things: 2 + 15 + 3 + 6** | **26** ✓ |
| things part-1 places in a folder that are **not** inventory rows | 3 (chat-thread, chat-turn, canvas) — they add 0 to the inventory side, as part-4's 4 target actions did |
| things that became fields | 11 (§3.4), of which 6 are not even fields |
| inventory actions | 32 |
| inventory actions this plan claims | **0** |
| action pages part-1 writes, none of them an inventory action | **13** — under 20, so part-1 is **not** split by the size rule |
| kinds pages | 3, holding 29 values (22 + 5 + 2), none of them from the inventory's 54 |
| conventions pages | 2 |
| feature pages | 4 |
| thing pages | 3 |
| screen control ids, all on `prd/screens/part-1-chat.md` by one owner | **65** (1 home + 6 rail + 11 header + 4 More + 10 turns + 1 trace + 24 composer + 6 canvas + 1 auto + 1 route-change effect counted in the 6) — the screens writer reports the exact figure it produces and this plan's figure is the target, not a cap |
| folders with two owners | **0** |
| files with two owners | **0** |

### 10.2 The three numbers `SKILL.md` Way 1 step 2 asks the lead to check

1. **Every inventory thing has one folder, or one `not-written` reason** — **NOT yet, and not by this
   plan alone.** 26 things; 20 covered after part-1 (2 folders + 18 not-written rows); **6
   outstanding**, every one of them a `legal-*` table owned by the open note
   `chg.2026-10-29.intake-moves-to-legal-objects`. `INV4` goes from 9 to 6. Reported as a fact, not
   smoothed over: this plan is one part of a book mid-repoint, and it must not claim coverage for
   rows another note owns.
2. **Every inventory action sits under the folder of its thing** — part-1 claims 0 inventory actions,
   so it neither helps nor hurts. `INV2` stays at 15, all 15 owned by the repoint note. Of part-1's
   own 13 action pages, all 13 write the record of the thing whose folder they are in (§6, verified
   line by line), and the three writes that reach **other** parts' stores are ripple rows pointing
   out, never actions moved in (§6.1).
3. **No folder has two owners** — **0 clashes.** 3 folders, 3 assignments: `chat-thread/` and
   `chat-turn/` to `chat-writer` (one owner, two folders — allowed), `canvas/` to `canvas-writer`.
   `prd/screens/part-1-chat.md` has one owner; each of the 2 conventions pages has one owner; each of
   the 3 kinds pages has one owner; each of the 4 feature pages has one owner.

---

## 11. Owners and waves

### 11.1 Folder and file owners — one owner each

| path | kind | owner agent |
|---|---|---|
| prd/part-1-chat/chat-thread/ | thing folder: 00-about.md + 7 action pages | **chat-writer** |
| prd/part-1-chat/chat-turn/ | thing folder: 00-about.md, **no action pages** (§3.2) | **chat-writer** |
| prd/part-1-chat/kinds-trace-source.md | kinds | chat-writer |
| prd/part-1-chat/kinds-chat-artifact.md | kinds | chat-writer |
| prd/part-1-chat/canvas/ | thing folder: 00-about.md + 6 action pages | **canvas-writer** |
| prd/part-1-chat/kinds-canvas.md | kinds | canvas-writer |
| **prd/screens/part-1-chat.md** | screens index | **chat-screens-writer** |
| prd/conventions/money.md | conventions | chat-screens-writer |
| prd/conventions/not-built-yet.md | conventions | chat-screens-writer |
| prd/part-1-chat/feature-chat-ask.md, -chat-threads.md, -chat-flows.md, -chat-canvas.md | feature | **front-pages** |
| prd/part-0-front/features.md (4 new feature rows, 3 new not-written rows, 1 reworded), glossary.md (4 rows), actors.md (§11.3) | front | front-pages |
| prd/decisions/dec.2026-10-29.a-thing-with-no-table.md | decision | front-pages |
| prd/changes/open/chg.2026-10-29.chat-is-the-master-surface.md | change | **integrator** |
| prd/part-4-requests/**, prd/part-0-front/overview.md, goals-duties-cost.md, prd/slices.md, prd/proofs.md | — | **not touched by this run** |
| prd/answers/, prd/generated/, prd/00-contents.md | generated | build.py only; the integrator runs it |

`prd/conventions/` does not exist yet; **chat-screens-writer** creates it.

### 11.2 Waves

| wave | agents running together | why they cannot clash |
|---|---|---|
| 0 | **integrator** (the change note only) | Way 3 step 2. One file, nobody else's |
| 1 | **chat-writer** (2 thing pages: chat-thread/00-about.md, chat-turn/00-about.md), **canvas-writer** (1: canvas/00-about.md) | disjoint folders. Action pages in wave 2 need the link, state and field ids these three define |
| 2 | **chat-writer** (7 action pages), **canvas-writer** (6 action pages) | disjoint folders. Both name control ids that wave 3 defines; both take them from this plan's §5.2, which is the one id list, so neither waits |
| 3 | **chat-screens-writer** (screens + 2 conventions), **chat-writer** (2 kinds pages), **canvas-writer** (1 kinds page), **front-pages** (4 feature pages, features.md, glossary.md, actors.md, the decision) | four disjoint file sets. `front-pages` runs here and not earlier so the 4 feature rows can name action ids that exist, and so the reworded not-written row lands after the thing pages have cited the automations |
| 4 | **reviewer**, then **integrator** | the reviewer reads every new page, `prd-work/findings.md` and every row of `generated/recheck.md`; the integrator then runs `build.py prd` and `check.py prd --inventory prd-work/repoint/inventory.json`. A coverage failure there traces back to this plan |

### 11.3 Actors

No new actor, and `front-pages` renames none. The six on `prd/part-0-front/actors.md` stand. Two need
a sentence added for part-1, not a new id:

- `actor.clavia` — in part-4 it is the program that does the first pass on a request. In part-1 it is
  the name the chat answers under, and there is no model behind it (`chatStore.ts:18`). One sentence.
- `actor.link-guesser` — `/chat/:threadId` is inside `Shell`, and a thread lives in the browser's own
  memory, so there is nothing to guess at today. One sentence saying the boundary moves the moment
  `q.chat-is-not-stored` is answered any way but (d).

No actor of type **timer**: the chat's four `setTimeout` schedules (`PACE`, `chatStore.ts:20-25`) are
a display pace inside one turn, not a timer that starts anything. One `today` rule on
`chat-thread.ask` says so, with the code's own reason quoted: *"a run you cannot read is not a
trace"*.

---

## 12. Ids this plan needed and did not find

| what was needed | where it should have been | what the plan does instead |
|---|---|---|
| a stored table for the master chat's conversation, turns and canvas | the backend. There is none; the four tables that exist are the copilot's (§4) | three folders with ids read from the code's own declared shapes, under `dec.2026-10-29.a-thing-with-no-table` (§1) |
| an id for one turn | `types.ts`. A turn is addressed by array index and has no id at all | `chat-turn.r.a-turn-has-no-id`, status `today`, and option (b) of `q.chat-is-not-stored` |
| an inventory row for any chat control beyond three | `screen_controls`. The repoint reader found 26 controls in the whole app and 3 in the chat, all 3 `browser_only` | 65 rows read from the frontend by hand onto `prd/screens/part-1-chat.md`, the same route part-4 took (`f.reader-missed-controls`) |
| inventory kinds for the chat's three closed lists | `kinds`. All 54 rows are `OBJ_lb_*`/`legal_*` | 3 kinds pages read from `types.ts` and `artifactStore.ts` (`f.reader-missed-pick-lists`, same root cause) |
| an inventory action for any chat write | `actions`. All 32 are backend automations; the chat calls none of them | 13 action pages, none of them an inventory action, every one with a frontend `started_from`. **They cannot carry `ours: no-code-yet`** — the code *does* have them; what it lacks is storage. So `INV1` does not apply (the inventory has no such action) and `INV2` is not satisfied by them either way. Flagged to the lead: a page for an action the code has and the inventory does not is a shape `CONTRACT.md` does not name, and the nearest existing escape (`ours: no-code-yet`) would be a false statement |
| a `started_from` that `K44` accepts for five controls in unwritten parts | the book. Those parts have no screens page | `other part: <folder>` rows on part-1's screens page, §5.2.3 and §9.4 |
| a timer actor | `automations`. Not one chat schedule starts anything | no timer actor; `PACE` is a display rule (§11.3) |

---

## 13. New findings rows this run adds

For `prd-work/findings.md`, written by this planner into `prd-work/notes/chat-planner.md` and copied
across by whoever owns findings. Four are new; one corrects the brief.

| id | kind | what |
|---|---|---|
| f.chat-artifact-card-links-a-wrong-handle | code | A contract card's `href` is `/requests/RQ-149` while the contract's handle is `REQ-149`, so the card lands on a not-found page. Two cards, both literals: `planner.ts:67 "href: '/requests/RQ-149'"` with `sub: 'Contract · REQ-149'`, and `:187` the same shape for RQ-150/REQ-150 |
| f.chat-thread-meta-is-a-literal | code | `Thread.meta` is a pre-rendered string, not a timestamp (`types.ts:84`), and every one of the five makers sets it to the literal `'now'` (`chatStore.ts:227`, `:241`, `:266`, `ProjectPage.tsx:47`, `TemplatePage.tsx:268`). Only the five seeds in `sessions.ts` carry a real-looking value, so the rail cannot age a conversation and every new chat reads "now" for ever |
| f.chat-project-and-template-threads-have-no-flow | code | `proj-ses-` and `tpl-ses-` look like flow prefixes and are not: `run` (`chatStore.ts:188-193`) tests only `pb-ses-` and `rq-ses-`, so both fall through to `planTurn`, which matches on words and reads nothing of the project or the template. A second question asked in a project chat is answered by the canned planner |
| f.chat-playbook-flow-writes-the-seed-beside-a-live-canvas | code | Already named in the brief; recorded with its lines. `playbookTurn` bumps `usePlaybookStore` (`chatStore.ts:69 "usePlaybookStore.getState().bump(pbId, spec.name, spec.change)"`), the prototype's seed, while the canvas beside it renders `PlaybookArtifactLive` off `usePlaybookEditor` (`ArtifactPanel.tsx:644`), which reads and writes the server |
| f.brief-said-pin-and-archive-are-real | doubt | Correction, recorded so the next agent does not inherit it: the brief for this plan described a thread as acted on by "rename, pin, archive, delete". Pin, Mark as unread and Archive are toasts and `interface Thread` has no field for any of them. The folder is still earned, on rename, delete and leg 2 (§3.1) |
