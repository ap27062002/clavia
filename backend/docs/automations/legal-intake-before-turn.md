---
nebula: 3
slug: "legal-intake-before-turn"
name: "Legal Intake | Before Turn"
summary: "Clavia's prerequisite action before each turn: the chat's model, then a hidden note with a brief of the chat's request on its first turn, or what changed since the person's previous message, told only as much as that reader may read."
entities: [{"kind":"automation","name":"Legal Intake | Before Turn"}]
planIds: []
updatedAt: "2026-11-24T09:03:58.577Z"
---
Automation id `6adcef0b3eb44e40e00be9a4`. On QA: saved version 60, deployed as version 46 (2026-11-24, LB-1027), non-standard until uacode #65422 merges. Export: `backend/entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_60.json` (draft v60, the deployed one). The orbit versions below are the history before the QA move.

## What it does

1. **The model** (`n_mdSess`, `n_mdAgent`, `n_mdPick`, `n_mdSet`): when the chat picked no model, the agent's own model is put in the session, so the round after a tool gets a model id.
2. **Which turn** (`n_turn`): from the chat's case, its request draft and its messages, `brief` (the first turn about a request), `note` (a later one) or `none`.
3. **The brief** (`n_brief`, first turn): the request, its people, its documents (each with its doc id, or "a file only"; a comparison is named "a comparison" and is not called read-only since LB-480), comments and recent activity, posted to the chat as a hidden message (`n_tellB`).
4. **The note** (`n_note`, later turns): what changed on the request since the person's previous message, posted as a hidden message (`n_tell`) when there is anything; LB-425 names the person's own card edits as their answers.
5. **Who is reading** (`n_rdIf`, `n_rdWho`, `n_rdr`, since QA v45): decides once what the person in the chat may be told, and the brief and the note both use it (legal-request.r.a-read-asks-who-is-reading). The side and level come from the role ids in Settings `legalAccess` (dec.2026-11-19.side-and-level-roles-given-by-six-teams); who may read the request follows LB-1023 (a draft: its asker or an Admin; otherwise also the assignee and the deal team). The legal side hears every line; anyone else on the request hears only the lines their Activity and Comments tabs show; anyone else hears nothing about it, not even that it exists. A channel chat (Slack, DMs included) always gets the asker's view. The role lookup `n_rdWho` runs only for a signed-in person in the app (`n_rdIf`: not a channel chat and a user id above 0), because a Slack turn runs as the system user and the lookup fails for it. With `legalAccess` missing any of its five role lists, a reader in the app is told nothing.
6. **A joined ask** (`n_jrIf`, `n_jreq`, since QA v44): the request a channel ask joined is read only when the ask joined one (`joinedTo` exists); before, `n_jreq` failed on every run.

## Versions on orbit

- v4 (2026-10-31): the `n_pb*` steps that told the chat about changed playbooks were taken out; that note is its own automation now (`Clavia | Playbooks note`, switched off, see `backend/docs/agents/clavia-agent.md`). The repo's `_2` export still had them; this export does not.
- v6 (2026-11-04, LB-425): `n_note` names card edits as the person's own answers.
- v7 (2026-11-05, LB-480): `n_brief` no longer says "a comparison (read-only)"; a comparison reads ", a comparison, doc <id>" (or ", a comparison, a file only" for one saved before LB-480). Tested old against new on four documents: only the two comparison lines changed.

## Versions on QA (2026-11-24)

- v42: the thread-file instructions to the agent are gone; Take Channel Reply asks about files itself (see `legal-intake-slack-threads.md`).
- v43, v44: `n_jrIf` guards `n_jreq`, so a run no longer fails when the ask joined nothing.
- v45: the reader check (step 5). QA's v29 had one; a sync overwrote it and it was rebuilt on the six-team role ids. Tested on QA RQ-1802 in #clavia-test: with v44 Clavia was handed an internal note (C, the fee cap); with v45 the requester was told only the public line legal wrote to them, and legal (a direct run of `n_note`) still gets both.
- v46: `n_rdIf` guards the role lookup; Slack turns complete again with no failed step.

The repo copy is uacode `configs/platform-features/ai-agents/asset-repository/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4.json` (uacode #65422); its node cases are in `scripts/legal-intake/legal-intake-node-tests.json`.