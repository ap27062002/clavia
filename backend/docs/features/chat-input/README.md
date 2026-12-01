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
| automation | zz LB \| Prompt test harness | 6b0d2cd09077941300db9784 | test only | never deployed, not linked; delete by hand. Holds the List copy with `testUid` (v24, 2026-12-01) |

Each automation's final code is in `automations/`, each object's schema in `objects/`, and each one's test cases and
run ids in `ledger-*.json`.

## Changes

### 2026-12-01: Add from Repository is the prototype's filter window (Groups v2)

Why: Harshal Kotti asked for the picker to match the chat input prototype exactly
(pm:answers.md "please match them exactly"; q.chat-composer-repository-picker-is-the-prototype-window).

What changed on QA:
- `Legal Repository | Groups` 6b0d2bb19e14ed1e16e39663 **v2, deployed** (was v1). New input `filters`
  `{counterparty[], type[], format[], owner[], modifiedDays 0/7/30/365}`; new output `facets` `{counterparty, type, format,
  owner}` each `[{value, label, count}]`, counted over what the search and the other filters leave. With `filters`, one flat
  page of items, most recently changed first; each item also carries `owner` (user id), `format` (PDF, DOC, or the
  extension) and `modifiedAt`. Reads `properties.fileFormat` too. The older modes (sample, groupBy, search) answer as before.
- Checked before deploy: the live v1 code equalled `automations/legal-repository-groups.ts`; the Groovy step was run locally on
  9 cases (filters, No counterparty, format + modified, search + owner, a bad modifiedDays, and the three old modes). A
  `workflow_test` run stops at the Legal gate for a non-legal caller, as designed; checked live from the app as hk2 (legal):
  67 documents, owners named, PDF 43 / DOC 24, DOC + owner narrowed to 14.
- No data source change: `parameters` is sent whole by the front end.

### 2026-12-01: Google Drive, OneDrive and Dropbox are organization connections (LB-1562)

Why: Harshal Kotti decided on 2026-12-01 that the drives New Chat's + menu offers are listed in Settings › Connectors
and are organization connections for now, as SharePoint is: pm:answers.md "all of this will be org level connections for now"
(dec.2026-12-01.the-drives-are-the-organizations-connections).

What changed on QA:
- `legal_intake_settings` v36: three optional object fields, `googleDrive`, `oneDrive`, `dropbox`, each `{connectionId}`
  (`objects/legal_intake_settings.json`). No value is set on QA's row, so all three read Not connected.
- `LB | Organization connection status` 6afb0124… v7 (deployed): also answers `googleDrive`, `oneDrive`, `dropbox`, each
  true only when the named connection exists and is active on the admin API; yes or no only. Logging off, as v4 had it
  (`automations/organization-connection-status.ts`).
- `LB | Cloud List Files` v2 and `LB | Cloud Copy File` v1 (deployed): the connection is the organization's, from the
  settings row; `connectionId` from the caller is ignored; none named answers `NOT_FOUND CONNECTION_NOT_FOUND`
  "Your organization has not connected this service yet"; an anonymous caller is refused `NOT_ALLOWED`.
- `LB | Cloud Connections` is no longer called by the app (it still answers the caller's own connections); left unchanged.

To connect one: an admin makes the drive connection on the platform (tenant Connections), then puts its id on the QA
settings row (`legal_intake_settings`, key `default`) as `googleDrive.connectionId` / `oneDrive.connectionId` /
`dropbox.connectionId`. The connected path of List and Copy was not run on QA for that reason.

### 2026-12-01: the prompt library is for every signed-in user (LB-1562)

Why: Harshal Kotti decided on 2026-12-01 that the prompt library is not only for the legal side. The PM's words:
pm:answers.md "any role can create and edit prompts".

What changed: the same edit was made in the one Groovy code step all six share. The caller gate is now just "signed in".
- A caller who is not signed in still gets `NOT_ALLOWED` "Sign in to use the prompt library.".
- A signed-in caller of any role passes.
- Gone: the legal-side role check and its two refusals, "Only the legal team can use the prompt library." and "Who
  counts as Legal is not set up on this tenant…".
- List and Save: the automation description now says "Any signed-in user" instead of "Legal side only".
- Nothing else changed: the visibility rule, owners, house prompts and limits are the same.
- The `legal_intake_settings` and roles reads were left in place, because they are no longer used by the gate but
  still have a job:
  - `legalAccess.applicationId` picks the app for the people lookups in Save and Share.
  - Removing the nodes would be a bigger change.
- Restricted sharing was never limited to the legal side. A person named must only be a user of the Clavia app.

| Automation | QA id | Version before → deployed |
|---|---|---|
| LB \| Prompt List | 6b0d2c6d9e14ed1e16e3c16c | v1 → v2 |
| LB \| Prompt Save | 6b0d2cc59e14ed1e16e3d88b | v1 → v2 |
| LB \| Prompt Share | 6b0d2cc79077941300db70f7 | v1 → v2 |
| LB \| Prompt Delete | 6b0d2cc89e14ed1e16e3d925 | v1 → v2 |
| LB \| Prompt Pin | 6b0d2cc99e14ed1e16e3d94d | v1 → v2 |
| LB \| Prompt Offer | 6b0d2cca9e14ed1e16e3d9a3 | v1 → v2 |

All six are still linked to the QA Legal Brain solution. Each test is in `ledger-library.json`, under cases marked
"2026-12-01".

### 2026-12-01: recent files for the New Chat Add menu

Why: Harshal Kotti decided on 2026-12-01 that a connected drive in New Chat's Add menu opens a submenu, "Recent in
<drive>". It shows that account's 3 most recently changed files (no folders), newest first, then "Browse <drive>".

What changed in `LB | Cloud List Files`:
- Two new optional inputs:
  - `recent` (boolean).
  - `limit` (integer, 1 to 20, default 3). Out-of-range values are clamped, the same way `pageSize` is.
- With `recent: true`:
  - `folderId`, `search` and `cursor` are ignored. `allowedTypes` still filters.
  - Only files come back, from the whole account, newest `modifiedAt` first, at most `limit`.
  - `hasMore` is false and `cursor` is "".
  - The output shape and the error reasons are the same as before.
- Without `recent`, nothing changed. The last code step only passes the page through.

How each drive answers:

| Drive | Call | Changed |
|---|---|---|
| Google Drive | files.list (`gdrive_search_file`) with q `trashed = false and mimeType != folder`, plus the existing Google-type filter, orderBy `modifiedTime desc`, pageSize = limit | outer only. The inner already runs any q. |
| OneDrive | Microsoft Search (`microsoft_onedrive_search_file_folder`), KQL `(*) AND IsDocument:true`, scoped to the caller's drive, sorted `lastModifiedDateTime desc`, size = limit | outer only. It reuses the inner's search mode. `/me/drive/recent` was not used: it lists recently *used* files, and Microsoft is retiring it. |
| Dropbox | `list_folder` from the root with `recursive: true`, one page, files only, sorted by `server_modified` here | inner, new mode `recent`. Dropbox has no recent-files call, and `files/search_v2` refuses an empty query (HTTP 400 `invalid_argument`, run 6b0e7d1860376a6a2d3f4b2a). |
| SharePoint | not covered | Cloud List Files never took SharePoint. |

| Automation | QA id | Saved version → | Deployed version → |
|---|---|---|---|
| LB \| Cloud List Files | 6b0d2c6f9e14ed1e16e3c1dd | v0 → v1 | 1 → 2 |
| LB \| Cloud List Files \| Dropbox \| Inner | 6b0d2bf39e14ed1e16e3a660 | v0 → v2 | 1 → 2 |

The Google Drive and OneDrive inners are unchanged (still v0, deployed 1). Both changed automations are still linked to
the QA Legal Brain solution (checked with `find_entity_solutions`). The tests are in `ledger-cloud.json`, under cases
marked "2026-12-01".

Limit: for Dropbox, only the first page of the recursive listing is sorted. In a very large Dropbox (more than one
page), a newer file further down can be missed.

## Data sources

None are made yet. The QA app needs one per callable the front end uses (`create_code_app_data_sources`), and the
ids then go into `app/src/data/callables.ts`.

## Reversible choices a PM must confirm (one-way doors)

- **Prompt storage:**
  - Prompts: soft delete. A prompt shared with me is hidden for me only. Share notifies nobody.
  - The prompt objects have no "everyone can view" grant: reads go through the automations only.
  - Limits are placeholders: 500 own prompts, 20 pins, 20,000-character body.
- **Who may call:**
  - The prompt library is open to every signed-in user, of any role (decided 2026-12-01, see "Changes" below).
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
    (2026-12-01: List and Save passed through the harness for QA Lawyer Junior 531506 (Legal) and QA Requester
    531508 (Non-Legal). The deployed List and the saved Save also passed for 19752.)
- **Not yet tested:**
  - OneDrive and Dropbox have never run through `LB | Cloud List Files`, because no QA user we can run as has its
    own connection to either. (2026-12-01: the OneDrive search and Dropbox recent inners did run on their
    design-time test connections. See `ledger-cloud.json`.)
  - No QA artifact was visible to the test user, so no real artifact row has come back yet.
- **Waiting on other people:**
  - The house prompt list (PM).
  - A review-table object (none exists).
  - The indexes the best-practice reports ask for on objects we did not own.
- **Front end:** the wiring and the app data sources.
