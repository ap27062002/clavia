# chat-planner

Job: plan `part-1-chat`. Wrote exactly two files: `prd-work/plan-chat.md` and this one. Nothing in
`prd/` was created, edited or read-for-writing. Nothing under
`.claude/skills/write-prd/eval/` was opened.

## 1. What I verified rather than took on trust

Everything in the brief was re-checked against the files. Where it differs, the plan follows the
code.

| claim | verdict | evidence |
|---|---|---|
| no `persist` middleware on any chat store | **true** | the only hits for `persist\|localStorage\|sessionStorage` under `app/src/clavia`, `app/src/components`, `app/src/data` are four occurrences of the word `persistOnce` in `clavia/playbooks/usePlaybookEditor.ts` (the live playbook editor, part-2) |
| no `fetch(`, no `executeWorkflow`, no data import in the chat layer | **true**, zero hits over `clavia/chat/`, `clavia/artifact/`, `clavia/intake/draftStore.ts`, `clavia/playbooks/playbookChat.ts` | — |
| `planner.ts` is 8 canned turns plus a fallback | **true** | `PLANS` at `:40` holds 8 entries (`ACME_REPLY` at `:16` plus 7 inline); `FALLBACK` at `:207` |
| `chatStore.ts:18` says "There is no model behind this" | **true**, verbatim | `:18-19` |
| dispatch at `chatStore.ts:181-217` by thread-id prefix | **true but the prefix test is not in those lines** | `:181-217` is `run`; the test is one line in each helper, `playbookChat.ts:9` and `draftStore.ts:41`. `ThreadScreen.tsx:318` tests `rq-ses-` a third time, independently |
| `OpenArtifact.kind` is only `playbook \| request` | **true** | `artifactStore.ts:8`. But `ChatArtifact.kind` has **five** values (`types.ts:55`), and the mismatch is a verified behaviour — see §3 |
| one artifact at a time, closed by any route change | **true** | `artifactStore.ts:39-47` (one `open` field); `ArtifactPanel.tsx:622-627` |
| six-model picker: `submit()` never reads the model | **true** | `Composer.tsx:146` holds it, `:499` labels the button with it, `:237-246` does not read it |
| Apps counter reads "{n} connected" and nothing outside the menu reads the toggles | **true** | `:327` toggles, `:374` counts, `:465` renders. No other reader |
| rail's `See All` has no `onClick` at all | **true** | `Shell.tsx:92-94` |
| `<div className="presence" />` empty in the thread header | **true** | `ThreadScreen.tsx:349` |
| cost: dollars to two decimals, from word and row counts, tiers `opus`/`sonnet` matching none of the six models | **true on all four points** | `cost.ts:6-9` (the table), `:16-18` (rows and words), `:37` (the format); the six models are `auto`, `fable`, `sonnet`, `gpt`, `qwen`, `luna` at `Composer.tsx:86-93` — `sonnet` is a *model id*, not a tier name match, and `opus` is offered nowhere |
| pills flattened as `{pills} — {text}` | **true**, joined with `' · '` | `Composer.tsx:240-241` |
| composer is one component in two shapes | **true** | `HomeScreen.tsx:17` (full), `ThreadScreen.tsx:411` (`mini`) |
| threads are acted on by "rename, pin, archive, delete" | **half wrong** | only `rename` (`chatStore.ts:281`) and `remove` (`:282`) are writes. Pin, Mark as unread and Archive are toasts and `interface Thread` has no field for any of them (`types.ts:81-87`). The folder still stands; §3 |
| the two stored things are `e-ai-agent-conversation-state` and `e-artifact-detail` | **incomplete: there are four** | `service-hub-case` and `service-hub-message` are also in the repoint inventory, and they are the stored conversation and the stored turns. §2 |

## 2. The four stored chat things, and the one the brief missed

The brief named two. I found four, all platform-side, all the copilot's.

`service_hub_case` is the platform Enterprise Chat conversation row and `service_hub_message` its
turns — and **one Legal automation writes the case**: `Legal Intake | Update Draft` node `n_subj`,
*"Title the chat after the request"* (`be:.../6adcfd7f230de622dde3affc_0.json:1051`), sets
`properties.subject` on the case matched by `draftCaseId`. `Legal Intake | Before Turn`
(`6adcef0b3eb44e40e00be9a4`) reads the last ten `fan` messages of a case, and creates turns through a
**platform** automation, `67a31b86addac8605df79166`, called twice as *"Brief the agent, hidden from
the person"* / *"Tell the agent, hidden from the person"*.

That is the sharpest form of the finding the brief was reaching for: there **is** a stored
conversation, stored turns, a stored canvas and a stored record of which agent is answering. All four
are the copilot's. The master chat has none of them, and `grep` over `app/src` finds no reference to
any of the four tables or to any of the three agent-facing automation ids. It also turns
`q.chat-is-not-stored` option (c) from a hypothetical into a costed one: the runtime exists and the
Legal Intake agent is already wired into `user_prompt_submit` and `post_agent_response`.

`e_ai_agent_conversation_state` is thinner than it sounds: exactly one field is ever read,
`currentAIAgentId`, by two read-only nodes both titled *"Is the agent in that chat?"*. It is not a
conversation store. It is a "which agent is in this chat" pointer — which, incidentally, is the third
option of `q.chat-presence-is-empty` already built.

## 3. The reasoning I would most like a reviewer to attack

1. **§1 of the plan: whether a thing with no table gets a folder.** I read `STRUCTURE.md`'s two
   sentences as a test and a naming rule, not as one conjunction, and I lean on the `checklist-item`
   and `party` precedents — both of which get folders without tables, the second explicitly so. If a
   reviewer reads the id sentence as a precondition instead, the whole part collapses into one
   `chat` page of fields and this plan is wrong from §3 down. I think the determinism argument
   settles it (two agents reading `types.ts` agree; two agents guessing a schema do not), but it is
   the one place I chose an interpretation.
2. **`chat-turn` getting a folder with no action pages.** Earned on leg 1 only, with five controls, of
   which three are inventory rows. It holds no actions because every chat write writes `threads[]`.
   I checked that no check requires an action page per folder (`check.py:1860`/`:1862` are both
   book-wide). The alternative — a turn as a field of the thread — is written out in the plan with
   the reason I rejected it. A reviewer who disagrees changes three files, not thirteen.
3. **The canvas's frame-versus-contents cut.** `flash` and `idxHidden` live in the chat's store and
   are facts about a playbook clause list, so I sent them to part-2 as not-written; `vi` stayed in
   part-1 because the chat itself writes it (`chatStore.ts:71`). That is two fields of one small
   store split across two parts, which is the kind of thing that reads as arbitrary later. The reason
   is rule 1 (where the controls that act on it are) and I would defend it, but it deserves a second
   look.
4. **Thirteen action pages for actions the inventory does not have.** This is a shape `CONTRACT.md`
   does not name. `ours: no-code-yet` is the nearest escape and it would be a **false statement** —
   the code has these actions, what it lacks is storage. `INV1` does not fire (the inventory has no
   such action), but nothing in the contract blesses the shape either. Raised in plan §12 for the
   lead and repeated in §5 below as a skill gap.

## 4. Decisions I made alone, as the card allows

- Part name, order and feature ids: four features (`feat.chat-ask`, `-threads`, `-flows`, `-canvas`),
  because the part holds four jobs with four distinct failures. `agents/planner.md` rule 6 allows
  more than one per part.
- Which candidates become fields (eleven, §3.4 of the plan), with a reason each, including six that
  are not even fields because they never reach a record.
- The three folder ids and the rule that produced them — though I wrote it up as a **decision page**
  for the owner rather than keeping it in the plan, because it is a departure from a sentence in
  `STRUCTURE.md` and should be visible.
- Owner names, waves, and that the composer gets one set of control ids rather than two.

## 5. Must-asks I raised rather than answered

To the PM, as ten questions in plan §7, each with a `recommended` option, one of them a one-way door
(`q.chat-is-not-stored`). Five of the ten are the dead controls I was told not to guess at.

To the lead, as plan §9, six items — of which these three are the ones that could go wrong quietly:

- `screen.request-page.ask-clavia` is a control on a **written** part-4 screens page that is not on
  it, because `prd-work/notes/screen-controls.md` records the old frontend. Two agents must not both
  add it.
- `legal-request.legal-intake-update-draft` writes `service_hub_case`: an action in another part's
  folder writing a chat table. Default taken from the part-4 precedent, not re-decided.
- `conv.not-built-yet` would be cited by four already-written part-4 rows. Not done; raised.

## 6. For `notes/skills-todo.md`

| step | what went wrong | smallest fix |
|---|---|---|
| `CONTRACT.md` / `INV1` | there is no shape for an action the **code has** and the **inventory lacks**. `ours: no-code-yet` is the only escape and it says something false about such an action. A whole part of this app (every write of the master chat) is in that position: thirteen action pages, each with a real frontend `started_from` and no inventory row, because the reader reads backend automations and the chat calls none | add a front-matter key beside `ours: no-code-yet` for "the code has it, the inventory's reader cannot see it" — e.g. `ours: frontend-only` — which `INV1` skips and a report line lists, so the gap is counted rather than hidden |
| `readers/unifyapps` | the reader found 3 chat controls out of ~65 and marked all 3 `none: browser only`, and 0 of the chat's 3 closed type lists. It reads backend automations and `screen_texts` well (26 chat texts, all useful) but does not read a frontend store's writes as actions at all | read zustand (and comparable) store mutators as actions when nothing backend answers for them, so a frontend-only surface is not invisible to `INV2` |
| `STRUCTURE.md` | the split test and the id rule sit in one bullet list and read as one rule, which is why this plan had to spend a section arguing that a thing with no table can have a folder. Both worked examples in the skill contradict the strict reading | split the two sentences, and say in one clause what the id is when there is no table (the code's declared shape) |

## 7. What I did not do

- Did not plan part-2-playbooks. The playbook flow has a `not-written` reason naming it (plan §8.1).
- Did not touch part-4-requests, `features.md`, any decision page or any inventory.
- Did not plan the known defects as behaviour. The five in plan §8.2 stay filed; four appear only as
  scope rows or screen-text rows, never as a rule saying the thing works.
- Did not write the change note. Way 3 wants one and plan §9.6 names it, its shape (empty `removed:`,
  for the K65 reason `repoint-note.md` found) and its owner.
