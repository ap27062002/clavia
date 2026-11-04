---
nebula: 3
slug: "legal-intake-before-turn"
name: "Legal Intake | Before Turn"
summary: "Clavia's prerequisite action before each turn: the chat's model, then a hidden note with a brief of the chat's request on its first turn, or what changed on the request since the person's previous message."
entities: [{"kind":"automation","name":"Legal Intake | Before Turn"}]
planIds: []
updatedAt: "2026-11-05T21:00:00.000Z"
---
Automation id `6adcef0b3eb44e40e00be9a4`, saved version 6, deployed as version 7 on orbit UAT (2026-11-05, LB-480). Export: `backend/entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json` (draft v6, the deployed one).

## What it does

1. **The model** (`n_mdSess`, `n_mdAgent`, `n_mdPick`, `n_mdSet`): when the chat picked no model, the agent's own model is put in the session, so the round after a tool gets a model id.
2. **Which turn** (`n_turn`): from the chat's case, its request draft and its messages, `brief` (the first turn about a request), `note` (a later one) or `none`.
3. **The brief** (`n_brief`, first turn): the request, its people, its documents (each with its doc id, or "a file only"; a comparison is named "a comparison" and is not called read-only since LB-480), comments and recent activity, posted to the chat as a hidden message (`n_tellB`).
4. **The note** (`n_note`, later turns): what changed on the request since the person's previous message, posted as a hidden message (`n_tell`) when there is anything; LB-425 names the person's own card edits as their answers.

## Versions on orbit

- v4 (2026-10-31): the `n_pb*` steps that told the chat about changed playbooks were taken out; that note is its own automation now (`Clavia | Playbooks note`, switched off, see `backend/docs/agents/clavia-agent.md`). The repo's `_2` export still had them; this export does not.
- v6 (2026-11-04, LB-425): `n_note` names card edits as the person's own answers.
- v7 (2026-11-05, LB-480): `n_brief` no longer says "a comparison (read-only)"; a comparison reads ", a comparison, doc <id>" (or ", a comparison, a file only" for one saved before LB-480). Tested old against new on four documents: only the two comparison lines changed.
