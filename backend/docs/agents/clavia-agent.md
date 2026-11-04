# Clavia (AI agent `clavia_agent`)

Read from orbit.uat.unifyapps.com on 2026-11-04 with get_agent. Export: `backend/entities/ai_agent/clavia_agent_110.json`.

**Two sources, and they differ.** The export holds the agent record only. The tool list, skills, publish state and
turn hooks below come from get_agent's live reply (tool records and the agent's state), which the export does not
contain. The export's own `defaultTools` switches (for example `"requestClarification": false`) are a separate
setting from the tool records: get_agent reports a `requestClarification` tool record that is enabled, and its
capability list shows `requestClarification` on.

## What it is for

One agent for the legal team's assistant: a new chat, Submit with AI (building a new legal request in chat), the
Ask box on an existing request, and building negotiation playbooks. Role: "Legal assistant". Goal: "Take what someone
needs from legal to a complete request, help legal work on it once it is in, and build the legal team's playbooks."
It picks the work by loading a skill; per its instructions, "the tools for a request come with its skill".

- Kind: Advanced (`ai-agent`). Can run: yes (nothing missing).
- Version 110 (draft). Published version 101, so the draft is 9 versions ahead (get_agent reports `needsPublish: true`; the export shows `version` 110 and `deploymentState.version` 18).
- Deployed to the UnifyApps copilot (deployment `e_6ae61140b4f0d14b27b7b7b2`, switched on).
- Model, all three slots: `e_69b9900c5739ad5159baa133` (runs, picks task, answer generation).

## Agent-level tools

From get_agent's tool records (not in the export file).

| Name | Record id | Automation |
|---|---|---|
| read_playbooks | `e_6ae66ca6b4f0d14b27cd10a4` | `6ae66c7b659a54485dfe7843` Clavia \| Read playbooks |
| requestClarification (built-in, the model sees ClarifyFromUser / RequestClarification) | `e_6ae6d008b4f0d14b27d2b6a5` | none |
| analyseFile (built-in) | `e_6ae67576b4f0d14b27cd92fc` | none |
| createPlaybook (built-in) | `e_6ae477370a5537168a91ad83` | none |
| webSearch (built-in) | `e_6ae477360a5537168a91ad80` | none |
| createDocxOrPdf (built-in, editable document) | `e_6ae477360a5537168a91ad7d` | none |

Other capabilities on: executeCodeInSandbox, loadSkill (LoadSkill is offered; 5 enabled skills).

Prerequisite actions (run around a turn, not called by the model):

| Event | Automation |
|---|---|
| user_prompt_submit | `6adcef0b3eb44e40e00be9a4` Legal Intake \| Before Turn |
| post_agent_response | `6adf523fdc9159704c39f9f3` Legal Intake \| After Turn |
| off_session_start, off_post_agent_response (switched off) | `6ae6803e662b51356ccece5e` Clavia \| Playbooks note |

## Skills

Five skills are attached, all enabled, each attached only to this agent. A skill's tools are separate tool records
that point at the skill (`skillId`), not at the agent. get_agent does not return them, and no tool in this route
reads them, so the tool lists below are the tools each skill's own text names. Which automation each one calls is
NOT read from the tenant: the automation column is a name match against this solution, marked "likely".

| Skill | Id | Enabled | What it is for |
|---|---|---|---|
| intake-drafting | `clavia_intake_drafting_skill` (record v27) | yes | Building a new legal request in a chat, one question at a time, with the form beside the chat. |
| request-assistant | `clavia_request_assistant_skill` (record v6) | yes | Answering about a legal request and working on its documents, comments and details. |
| word-add-in | `clavia_word_addin_skill` (record v3) | yes | Working inside Microsoft Word with the legal team on the open contract. |
| document-review | `clavia_document_review_skill` (record v3) | yes | Full review of a counterparty's tracked changes, one clause card per substantive change. |
| clause-guidance | `clavia_clause_guidance_skill` (record v3) | yes | Ad hoc guidance on one highlighted or named clause, as a chat answer or one clause card. |

Not attached: **playbook** (the instructions tell the agent to load it to build or change a playbook) and
**editable-docs** (request-assistant tells it to load it to read and edit a document). Neither is on this agent.

### Tools each skill names

| Skill | Tool | Likely automation (name match, not read from the skill's tool record) |
|---|---|---|
| intake-drafting | update_draft | `6adcfd7f230de622dde3affc` Legal Intake \| Update Draft |
| intake-drafting | submit_request | not settled: `6adca356a9322f77ca4a336b` Legal Intake \| Create Request or `6ae307518ca2527ac1dab5bb` Create Request (gated) |
| intake-drafting | list_templates | `6add09274c0e205463f33859` Legal Intake \| List Templates |
| intake-drafting | RequestClarification | built-in agent tool (above) |
| request-assistant | get_request | `6adca357a9322f77ca4a339d` Legal Intake \| Get Request, or `6ae72c41bd879d1920d323be` Get Request (gated) |
| request-assistant | add_document | `6add049cf14ba609d4f92000` Legal Document \| Add |
| request-assistant | compare_versions | `6add049d4c0e205463f2d4de` Legal Document \| Compare |
| request-assistant | export_document | `6add049f4c0e205463f2d4f5` Legal Document \| Export |
| request-assistant | comment | `6add009cf14ba609d4f88640` Legal Intake \| Change Comment |
| request-assistant | update_request | `6adca4097922217b4163b717` Legal Intake \| Update Field |
| request-assistant | add_note | `6add009a4c0e205463f23018` Legal Intake \| Add Note |
| request-assistant | read_doc, edit_doc, finish_doc | from the editable-docs skill, which is not attached |
| word-add-in | List playbooks, Get playbook, Clause card | not settled (possibly `6ae661adbd879d1920bebfd9` Ask Clavia \| Get playbook by name); the Word document tools come from the add-in itself |
| document-review | List playbooks, Get playbook, clause card | same as word-add-in |
| clause-guidance | List playbooks, Get playbook, Clause card | same as word-add-in |

## Can Submit with AI make and submit a draft?

- **update_draft**: named by the **intake-drafting** skill, which is attached and enabled. The instructions send every
  new need without a request to intake-drafting. Reachable through that skill, if its tool record exists and is
  switched on. Not proved: no tool here reads skill tool records.
- **submit_request**: named by the same **intake-drafting** skill. Same status: reachable through intake-drafting,
  not proved, and the automation it calls is not settled.
- The one check that settles both: a test chat that asks to start a request, then the trace's `toolsOffered` after
  LoadSkill intake-drafting. A test run makes a real draft request, so it needs a yes first.
- Tried 2026-11-04 (LB-338) with one QA chat: not run. The test endpoint refused it before any model call
  (`AgentCoreDisabledException`: "Agent-core is not enabled for agent clavia_agent"), because the agent's
  `useAgentCore` is false. A test chat needs `useAgentCore: true` on the agent (a change to the agent) or agent-core
  turned on for the tenant. Nothing above is proved yet.

## Skills as files

A skill cannot be saved as an export here. The solution sync reads and links objects, automations, AI agents, apps,
pages and code apps, not skills, so there is no `backend/entities/` file for them. Their text lives only on the
tenant.
