# Clavia (AI agent `clavia_agent`)

Read from orbit.uat.unifyapps.com on 2026-11-04 with get_agent. Export: `backend/entities/ai_agent/clavia_agent_124.json` (re-exported 2026-11-06 for LB-499)
(re-exported 2026-11-05 for LB-469; since version 110 only `instructions` changed, see "Question cards" below).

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
- Version 124 (draft, 2026-11-06, the LB-499 export; 110 when get_agent was read). Published version 101, so the draft is ahead (get_agent reports `needsPublish: true`; the export shows `version` 110 and `deploymentState.version` 18).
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
| request-assistant | `clavia_request_assistant_skill` (record v7) | yes | Answering about a legal request and working on its documents, comments and details. |
| word-add-in | `clavia_word_addin_skill` (record v3) | yes | Working inside Microsoft Word with the legal team on the open contract. Word add-in only (LB-499). |
| document-review | `clavia_document_review_skill` (record v3) | yes | Full review of a counterparty's tracked changes, one clause card per substantive change. Word add-in only (LB-499). |
| clause-guidance | `clavia_clause_guidance_skill` (record v3) | yes | Ad hoc guidance on one highlighted or named clause, as a chat answer or one clause card. Word add-in only (LB-499). |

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
| request-assistant | propose_edit | `6aed5648ad938653b0173d49` Legal Document \| Propose Edit (LB-512, row `e_6aed59bddb79c46320a36416`) |
| request-assistant | read_doc | from the editable-docs skill, which is not attached; since v7 the skill uses it to read only, and never edit_doc or finish_doc on a request's document |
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

## Question cards (LB-469)

A question Clavia asks with RequestClarification is drawn as a card (`app/src/clavia/chat/Clarifications.tsx`) that
always has its own "Write something else" box and its own Skip. From 1 to 4 Nov 2026 about one intake card in seven
also carried an agent-written option for the same thing ("Other", "Other (I'll type it)", "Skip"), and playbook chats
did it more often.

**Why the agent did it.** The platform's RequestClarification tool tells the model to give options only "when the
answer space is bounded and known … Omit for free-text answers", and never says the card has its own box. For an open
set, such as which country a company is registered in, the model closed the list with "Other". The skill already said
the card has its own box, but it reaches the model as the result of the loadSkill call, and the tool's own wording won.
This was proved by replaying one recorded model call through the platform's Call LLM (AI Agent) automation, about 20
times per variant: with the card's box and Skip stated in the tool's own `options` text, or in both the instructions
and the skill, no card carried "Other"; with it only in the skill, or only in the instructions, it still came back. How strongly a chat
pulls towards "Other" depends on what the web search found, so the rule is in both places.

**What runs on orbit (2026-11-05):**
- `instructions` (this export, version 112), after the paragraph on calling the person "you": "A question you ask
  with RequestClarification shows as a card that always has its own box for a different answer and its own Skip. So
  its options need not cover every answer: give only the likely ones, and never one that stands for another answer,
  typing one, skipping or not knowing, such as "Other" or "Skip". That is about the options only: where a skill has the
  question say what a skip leads to, it still does." The last sentence keeps the intake skill's "Optional: …" ending:
  without it, only 8 of 23 questions kept that ending in a live test, against 17 of 23 with it.
- `clavia_intake_drafting_skill` (tenant only, record version 14, deployed as version 15), step 4: "give two to four
  short options, each of which works when tapped on its own: an answer update_draft can store, or a step this skill
  names ("Submit the request", "Fill them in now"); or none when the answer can only be typed (a name, an address, a
  date of their own). The card always has its own box for a different answer and its own Skip. So the options need not
  cover every answer: give only the likely ones, and never one that stands for another answer, typing one, skipping or
  not knowing, such as "Other" or "Skip"." The Optional bullet now says the question's own text ends with it, "never an
  option".

No Publish was needed: on the app path the model reads the agent's current instructions (published version 101 is
unchanged), and the skill was deployed.

**Proof (orbit, 2026-11-05).** Eight test chats opening "We need an NDA with Northwind Traders before we share the
roadmap" (seven recorded): 0 of 28 cards carried "Other" or "Skip" (0 of 7 country cards), and 17 of 23 questions kept
their "Optional: …" ending. With the rule only in the skill, the same opening gave "Other" on 6 of 8 country
cards.

**Still open:**
- The lasting fix is the platform's: the RequestClarification `options` text in uacode (Add Default Tools
  `67ce5eefdd8cc819cebcc949`, node GpwdU, and `workflow/rt/.../agent_tool_definitions/RequestClarification.json`)
  should say the card adds its own box and Skip. That fixes every agent, including the platform's playbook skill
  (`e_6ab109c88b43e44e3f21f74a`), which is not Clavia's and was not changed.
- The agent writes text beside every card call, against its instructions; it is saved as a visible chat message. No
  wording in the prompt removed it in the replays (194 of 194), so it needs a platform fix.
- Playbook and Word chats were not tested with the new paragraph. It names RequestClarification, so the Word clause
  card, which has its own Strong / Moderate / Light options, is not meant by it.

## Files sent with no words, and the Word-only skills (LB-499)

In a Submit with AI chat on 2026-11-05 (chat `e_6aec59293dcf956173cc0841`), Hitansh Chandra sent four redlined
contracts with no words. Clavia loaded document-review and spent about five minutes and $2.64 on its own review:
five read_playbooks calls, seven web searches, clause-guidance loaded four times, and a sandbox run pulling the
tracked changes. It never started a request until he wrote "I want to create 4 requests".

**Why.** That turn had none of the Word document tools. The instructions said "Without those tools you are not in Word:
never load word-add-in, clause-guidance or document-review then". But nothing marked the chat as Submit with AI: the
screen sends no runtimeContext, its greeting is not in the conversation, and the message had no words. document-review's
description in the skill list ("Full document review for FLOW C. Receives trackedChanges[] … from a
counterparty-redlined contract (NDA, MSA, DPA, SOW…)") matched four `*_Redlined.docx` files exactly and did not say
Word. Replaying that turn's first model call on the records as they were on 2026-11-06 loaded document-review 4 times
out of 4.

**What runs on orbit (2026-11-06).** No Publish was needed, as with the question cards above.
- `instructions` (this export, version 124). The intake-drafting bullet adds: "A message that is only files, with no
  words, in a chat that names no request is that too: your first reply is a loadSkill call for intake-drafting, made
  before you write anything, and you follow it. A question about what a document they send says (a date, a party, how
  long something lasts) is still yours to answer from the document; judging it against a playbook, the law or the
  market is legal's, so outside Word you never do that yourself: no web research on it and no clause cards."
  - A first wording ("Outside Word you never review a document yourself") turned "What does this NDA say about how long
    confidentiality lasts?" into a filed request 4 times out of 4. The second sentence keeps that a question Clavia
    answers from the document.
- `clavia_document_review_skill` (entity version 5) and `clavia_clause_guidance_skill` (entity version 6):
  - their descriptions, record and front matter, start "Microsoft Word add-in only: load it only when your tools
    include get_doc_overview and get_doc_selection. Without them (a new chat, Submit with AI, a chat about a request)
    never load it: documents sent there are for a request (intake-drafting).";
  - their text opens by stopping when the Word tools are missing.
- `clavia_word_addin_skill` (entity version 6): its description starts "Microsoft Word add-in only: load it only when
  your tools include get_doc_overview and get_doc_selection."
- `clavia_intake_drafting_skill` (entity version 20, from 15):
  - the `inChat` rule;
  - "Files with no words" (say what each file is and who it is between; never review one, check it against a
    playbook or search the web about it);
  - "Several files at once on a request with none" (update_draft holds them; ask one request for all of them or one
    each; next turn send only this request's files; this chat builds one request, so the others start from New
    Request in Intake).

  The Update Draft side is `backend/docs/automations/legal-intake-update-draft-chat-files.md`.

**Proof (orbit, 2026-11-06).**
- Replays of that first model call:
  - document-review 4 of 4 before the change; intake-drafting 6 of 6 after;
  - with the final wording, intake-drafting 4 of 4, and the NDA question answered from the document 4 of 4.
- Word replays of a real Word chat's turns (`e_6ae5d60033185c43ababee63`), with all three descriptions:
  - "hi" and "Summarise this contract in 3 bullets" loaded word-add-in 6 of 6;
  - a tracked-changes review ask loaded word-add-in with document-review 3 of 3.
- Live chats through the app's create_case path:
  - four files with no words: intake-drafting, then the one-or-each question;
  - a Playbooks chat (`runtimeContext {intent: create_playbook}`) with a file and no words, or with "Build a
    negotiation playbook from this document": the playbook skill;
  - a request chat with a file and no words: request-assistant, which said the DPA needs its own request;
  - "What is our position on the term of confidentiality in an NDA?": read_playbooks;
  - "Is a two-year confidentiality term enforceable under English law?": filed as an Advice request, no advice;
  - "hi": a greeting.
- legal-intake-turns.py (10 cases): 6 passed. Replaying each failure's last model call on the records from before the
  change:
  - no-deal, attach-a-file and signed-says-signed fail there too: their text checks are older than today's skills;
  - where-signing-stands is a wording shift: "out for signature" appeared in 7 of 9 old answers and 4 of 9 new
    ones. All 18 gave the same signers and statuses.

**Still open.**
- Submit with AI still sends no runtimeContext, so the chat cannot tell itself from New Chat. If the rules above stop
  holding, the app could send `{surface: "submit_with_ai"}` and Before Turn could add a one-line note.
- In one live run, "I want to create 4 requests" was taken as "send it" (the intake skill's Sending rule: "When they
  ask to send it, in any words"), and Clavia submitted the MSA request. That rule was not changed.

## Skills as files

A skill cannot be saved as an export here. The solution sync reads and links objects, automations, AI agents, apps,
pages and code apps, not skills, so there is no `backend/entities/` file for them. Their text lives only on the
tenant.
