# Chat Input backend (QA, 2026-11-30)

Backend for the chat composer, prompt library and pickers: feat.chat-composer, chat-thread.compose-an-ask,
chat-thread.attach-context, chat-thread.tag-in-an-ask, chat-thread.improve-an-ask, chat-thread.use-the-prompt-library
(Atlas LB-1434..1439). Contract page: https://claude.ai/artifact/81zGGrDuWNzZYEjszejBGJ

Built on the **QA tenant** and linked to the QA "Legal Brain" solution `e_6af4bf612d067e7ff85c719f`.
No Enterprise Search or existing Legal Brain automation was changed. Where ES had the logic, it was read and copied
into a new `LB | …` automation. Checked after the build:
- Enhance Prompt 6aaeb4ec… is still v97.
- ES Mention Lookup, Connection List/Copy File | ES, Legal Repository | List (v65) and Download (v53) all have deploy
  times from before 2026-11-30.

The front end does not call any of these yet. The front-end wiring and the app data sources come next.

## What was built

| Kind | Name | QA id | Replaces / copies | Why |
|---|---|---|---|---|
| automation | LB \| Improve Prompt | 6b0d2aea9077941300d37284 | copy of ES Capabilites \| Enhance Prompt 6aaeb4ec… | Improve, Write with AI, Edit with AI (modes improve / write / edit), five-part legal prose |
| object | OBJ_lb_prompt | OBJ_lb_prompt | new | one prompt record: owner, scope, people, kind own/house, replacesId, sharedAt, soft delete |
| object | OBJ_lb_prompt_user_state | OBJ_lb_prompt_user_state | new | per person: pinned, pinnedAt, hidden (unique stateKey = promptId:userId) |
| object | OBJ_lb_prompt_offer_state | OBJ_lb_prompt_offer_state | new | per person save-offer state |
| automation | LB \| Prompt List | 6b0d2c6d9e14ed1e16e3c16c | new | library list, pinned + rest, last share wins |
| automation | LB \| Prompt Save | 6b0d2cc59e14ed1e16e3d88b | new | create / update; a house edit makes the person's own copy (LB-1439) |
| automation | LB \| Prompt Share | 6b0d2cc79077941300db70f7 | new | Only me / Restricted / Everyone; owner only; nobody notified |
| automation | LB \| Prompt Delete | 6b0d2cc89e14ed1e16e3d925 | new | own = soft delete; house or shared-with-me = hide for me |
| automation | LB \| Prompt Pin | 6b0d2cc99e14ed1e16e3d94d | new | per-person pin |
| automation | LB \| Prompt Offer | 6b0d2cca9e14ed1e16e3d9a3 | new | "Keep this as a prompt" check / accept / dismiss (back after 3 weeks) |
| automation | LB \| Tag Source Search | 6b0d2be59e14ed1e16e3a1f8 | style of ES Mention Lookup 6ad5f631… | @ menu and Source picker: playbooks (no 200 cap), templates, artifacts, review tables (none yet), web |
| automation | Legal Repository \| Groups | 6b0d2bb19e14ed1e16e39663 | gate copied from Legal Repository \| List | server-side tabs, counts, All sample, whole-group docIds |
| automation | Legal Repository \| Resolve Link | 6b0d2bc19e14ed1e16e39896 | new | "paste a link" in the Repository picker |
| automation | Legal Repository \| Copy To Chat | 6b0d2bc39e14ed1e16e3993f | new | server-side copy of picked documents (no browser re-upload, no S3 CORS); accessScope USER |
| automation | LB \| Cloud Connections | 6b0d2b689e14ed1e16e380cd | new | caller's own Drive / OneDrive / Dropbox connections |
| automation | LB \| Cloud List Files | 6b0d2c6f9e14ed1e16e3c1dd | copy of Connection \| List Files \| ES 6afc3900…c2e | browse / search a drive |
| automation | LB \| Cloud Copy File | 6b0d2c789e14ed1e16e3c4f7 | copy of Connection \| Copy File \| ES 6afc3900…c68 | copy a picked file into chat storage |
| automation | LB \| Cloud List Files \| Google Drive / OneDrive / Dropbox \| Inner | 6b0d2be89e14ed1e16e3a2cb, 6b0d2bf29077941300d7f037, 6b0d2bf39e14ed1e16e3a660 | LB copies of ES per-app helpers | the ES originals call ES-owned helpers by id |
| automation | LB \| Cloud Copy File \| Google Drive / Drive Export / OneDrive / Dropbox \| Inner | 6b0d2c199e14ed1e16e3b0e7, 6b0d2c1a9e14ed1e16e3b130, 6b0d2c1b9e14ed1e16e3b187, 6b0d2c1c9077941300d89c41 | same | same |
| automation | LB \| Read Mentioned Item | 6b0d2cb29e14ed1e16e3d548 | new | the agent reads a tagged playbook / template / repository doc / artifact as the sender |
| agent tool | read_mentioned_item on clavia_agent | e_6b0d2e773efb1e5d6ac04226 | added to the draft only | **the agent is not published yet**: its draft was already ahead (3207 vs 3204) |
| automation | LB \| Composer Event | 6b0d2eda9077941300e4ec5c | new | success-metric events, counts only, never message text |
| object | OBJ_lb_composer_event | OBJ_lb_composer_event | new | event store |
| automation | zz LB \| Prompt test harness | 6b0d2cd09077941300db9784 | test only | never deployed, not linked; delete by hand |

Each automation's final code is in `automations/`, each object's schema in `objects/`, and each one's test cases and
run ids in `ledger-*.json`.

## Data sources

None are made yet. The QA app needs one per callable the front end uses (`create_code_app_data_sources`), and the
ids then go into `app/src/data/callables.ts`.

## Reversible choices a PM must confirm (one-way doors)

- **Prompt storage:**
  - Prompts: soft delete. A prompt shared with me is hidden for me only. Share notifies nobody.
  - The prompt objects have no "everyone can view" grant: reads go through the automations only.
  - Limits are placeholders: 500 own prompts, 20 pins, 20,000-character body.
- **Who may call:**
  - Only the legal side may use the prompt library, per the book.
  - Improve Prompt and the cloud automations have no role check (same as ES).
- **Files:**
  - Repository Copy To Chat uses accessScope USER. Composer uploads use ALL_USERS.
  - Cloud: personal connections only (as in ES). An org connection is an open PM question.
- **Playbooks, templates and artifacts in tag search and mention read:**
  - Playbooks: live only, even for their owner.
  - Templates: Published only.
  - Artifacts without a chat: only the caller's own.
- **Composer events** are kept forever, with no erase timer.

## Owed

- **Agent and access:**
  - A yes to publish `clavia_agent`.
  - A full success-path run as a legal-side user. The tool user 19752 holds no Legal role, so the success paths
    were tested step by step, or with the library harness as real users.
- **Not yet tested:**
  - OneDrive and Dropbox have never run, because QA has no test connection for either.
  - No QA artifact was visible to the test user, so no real artifact row has come back yet.
- **Waiting on other people:**
  - The house prompt list (PM).
  - A review-table object (none exists).
  - The indexes the best-practice reports ask for on objects we did not own.
- **Front end:** the wiring and the app data sources.
