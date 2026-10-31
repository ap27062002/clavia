# ChargePoint playbooks, A to Z

Read on 2026-10-31 from chargepoint.uat.unifyapps.com (read only, nothing changed), app
`ua-enterprise-chat`. Source for how Legal Brain could store playbooks. This is a study, not a
book rule: anything taken from here into `prd/` still needs a PM answer (one-way doors: stored
data shape, permissions, delete).

## 1. The one idea

A playbook is an **artifact** owned by the **platform user** who made it. There is no member
object. Owner, last editor and sharing are platform row fields, set by the platform from the
signed-in user. Names are never stored; the screen turns the user id into a name with a
platform USER lookup.

## 2. Objects

### `e_playbook` (the content)

| field | type | note |
|---|---|---|
| `name` | string, required, min 1 | name field |
| `description` | string | |
| `sections[]` | `{id: sec_xxxxx, title, clauses[]}` | schemaVersion 2 |
| `sections[].clauses[]` | `{id: cl_xxxxx, title, startingPosition, notAcceptable: string[], fallbacks: string[]}` | |
| `rules[]` | v1 clause list | legacy; unset on every write, upgraded to one "General" section on read |
| `schemaVersion` | integer | 2 |
| `artifactId` | string | link to `e_artifact_detail` |
| `caseId` | string, FK `service_hub_case` | the chat that made or last edited it |

### `e_artifact_detail` (the card on the list, one per artifact of any kind)

| field | note |
|---|---|
| `artifactType` | `PLAYBOOK` (also PDF, DOCX, XLSX, HTML, EMAIL, ...) |
| `artifactName`, `artifactLcName` | lower-case copy for A-Z sort and search |
| `caseId`, `messageId`, `agentId`, `sessionId`, `routineId` | where it was made |
| `pageInputs` | what the canvas shows: `title`, `canvasType: playbook_viewer`, `currentVersion`, `type: ENTITY`, `data: {entityType: e_playbook, entityId, entityVersion}` |
| `versionDetails[]` | one entry per version: `{entityVersion, commitHash}`; commitHash = playbook row version |
| `uniqueName` | set once on publish, never changed |
| `previewImageFile`, `previewImagePath` | thumbnail |
| `owners`, `isRenamed`, `translationSourceHash` | |

### Platform fields on every row (both objects)

| field | meaning |
|---|---|
| `ownerUserId` (filter key `oUId`) | **creator / owner**: the platform user id (e.g. 110241) |
| `lastModifiedBy`, `lastPlatformUpdateBy` | last editor user id (-1 = automation) |
| `createdTime` (`cTm`), `modifiedTime` (`mTm`) | |
| `version` | row version, used as the playbook version |
| `grants.configs[]` | sharing: `{principalType: USER or USER_GROUPS, principalIds, permissions: ["A"]}` |

### Other objects

- `artifact_vs_unique_name`: published name to artifact (row id = artifact id).
- `service_hub_case` / `service_hub_message`: the chat.
- `ms_addin_contract_review`: one review per playbook (`sourceArtifactId` = playbook id).
- `e_artifact_search`: search index row written next to each artifact.
- Snapshots: `ENTITY_SNAPSHOT` lookup key `<id>_<version>_<entityType>` gives an old version.

## 3. Screens

**Playbooks page** (`e_6ab28b89eb94a260d50342b7`, inputs `tab`, `search`, `sort`):

- List = `fetch_records` on `e_artifact_detail`, `artifactType = PLAYBOOK`, search on
  `artifactName`, sort `mTm` DESC (recently updated) or `artifactLcName` (A-Z / Z-A), offset pages.
- Tabs (`artifactOwnerFilter`):
  - All: no owner filter (the platform returns only rows the user may see).
  - Yours: `oUId IN [userContext.id]`.
  - Shared with you: `oUId NOT_IN [userContext.id]`.
  - If the app turns sharing off, the page is always "yours".
- Owner name and avatar: page lookup `lookupType: USER`, keys `objects[*].ownerUserId`.
- "Shared" / "Private" chip: from the row's grants and owner.
- "New Playbook": calls automation `6a778689…` with `{aiAgentId}`, then opens the chat
  (`initialChatId = caseId`).

**Playbook Details page** (`e_6ab29a68eb94a260d503bb1f`, by `artifactUniqueName`): finds the
published artifact through `artifact_vs_unique_name`, then the `e_artifact_detail` row with
`includeCurrentUserPermissions`.
- No row: "not accessible".
- `EDIT` in the user's permissions: opens it in chat.

## 4. Automations

| automation | id | does |
|---|---|---|
| Artifact Case creation | `6a778689ac715b775bd97647` | New Playbook button: makes the chat (`service_hub_case`, subject "New artifact") and a starter message. No playbook row yet. |
| agent action `createPlaybook` | standard platform action on `enterprise_search_agent` | The agent writes the playbook JSON file and renders it. |
| RenderArtifact Tool | `6a9493d31f65910310b540d0` | The agent's tool. Opens a version, or calls Trigger Canvas. |
| Trigger Canvas | `6a3e91e971f11a063857b72f` | Creates or updates `e_artifact_detail` + `e_artifact_search`. For PLAYBOOK it calls Persist. Adds a `versionDetails` entry. |
| Playbook \| Persist | `6ab1066d4f8f4252a7bbf22d` | Agent path. Reads the JSON file, strict check, creates or updates the one `e_playbook` row for the artifact, sets `artifactId` and `caseId`, returns `playbookId` + `playbookVersion`. |
| Playbook \| Save | `6ab16cf632a87d236d392efa` | Manual edit on the canvas. Lenient check, updates `e_playbook` (name, description, sections), then the artifact's `pageInputs`, `artifactName`, `artifactLcName`, and the last `versionDetails` entry (no new version). |
| Artifact \| Open | `6acf9e0a1b2c3d4e5f60a101` | Shows version R of N on the canvas from snapshots. Writes nothing. |
| ES \| publish artifact | `6a98837b94bc746ada51fded` | Sets `uniqueName` once, shares with users / groups by role ids (`share_records` ADD / REMOVE), deploys the artifact. Needs view, then edit permission. |
| Artifact \| Clone | `6ac9b7569480e264086e576d` | Anyone who can view may copy, from any version. Clones artifact + playbook as the caller, name "X (Cloned)", clears `caseId` / `uniqueName`, history restarts at 1. |
| Artifact \| Start chat | `6aca19eeb4a5be7c939e4fdd` | Only the owner (`ownerUserId == RUN.userId`) may open a new edit chat. Others are told to clone first. Sets the artifact's `caseId`. |
| Artifact delete \| On chat deletion | `6ac378e5787382704400c83b` | Deleting a chat hard-deletes its artifacts and their published names. `e_playbook` rows are left behind. |
| Playbook \| Analyse document | `6acf2c7d57eccf7a5e14f16b` | LLM review of a document against the playbook clauses. Writes one `ms_addin_contract_review` row per playbook. |

## 5. Who may do what

- **Create:** any signed-in user. The platform makes them `ownerUserId`. No code writes an owner.
- **Edit, from any chat:** the owner, or a user the artifact is shared with for EDIT / ALL.
  - Trigger Canvas guard: "The artifact's OWNER, or a user it is SHARED with for editing (EDIT on
    the record), may update it from any chat, and it then moves to that chat."
  - Anyone else rendering to that id gets a new artifact of their own.
- **See:** the platform filters every read by grants. A row the user cannot see looks the same as
  a missing row.
- **Share / publish:** needs edit permission on the artifact. Roles are given to users or groups.
  Only the artifact row is shared, not the `e_playbook` row.
- **Clone:** anyone who can see it. The copy is theirs.
- **Delete:** only through deleting the chat. There is no single-playbook delete.

## 6. Versions

- Every agent render adds a version: a `versionDetails` entry `{entityVersion, commitHash}`, where
  `commitHash` = the `e_playbook` row version Persist returned.
- A manual Save changes the newest version in place.
- Old versions are read from platform snapshots (`<id>_<version>_e_playbook`).
- Clone can start from any version.
- No call checks an expected version (last write wins).

## 7. Odd things seen (do not copy)

- Save writes to any object the caller names when `entityType` is not `e_playbook`, with no check.
- Deleting a chat leaves `e_playbook` rows with no artifact.
- Persist's help says it reads `pageInputs.data.playbookId`; it does not.
- A clone copies the source's `owners` field.
- Save leaves the old `commitHash` on the version it edits.
- The analysis `sourceArtifactId` holds a playbook id.

## 8. What this means for Legal Brain (to decide with the PM)

Today Legal Brain has `OBJ_lb_playbook.owner`, an enforced lookup to `OBJ_lb_member`, plus
`version.by` / `by_label`. That is why new playbooks show Ana: there is no member for the real
user, so the code falls back to `members[0]`.

The ChargePoint way would be:

1. **Owner** = the platform `ownerUserId`, set by the platform on create. Drop the `owner` field
   and the `OBJ_lb_member` lookup.
   - The field type cannot be changed on an object that holds rows, so the options are a new field
     or no field (use `ownerUserId`).
2. **Last edited by** = platform `lastModifiedBy` / `mTm`. No custom field needed.
3. **Names on screen** = a platform USER lookup by id at read time, as the Playbooks page does.
   - Checked on orbit 2026-10-31: `POST /api/lookup {type: ByKeys, lookupType: USER, keys}`
     answers for this app's users. Builder accounts come back under `inaccessibleObjects`.
   - Done: dec.2026-10-31.playbook-owner-is-the-signed-in-user (owner, last editor, version
     author are platform users; `owner` is no longer required).
4. **Yours / Shared** = filter `oUId IN / NOT_IN [current user]`.
5. **Sharing** = platform `grants` via `share_records` with roles, not our own member list.
6. **Version author** (`version.by`) = the user id of whoever made the version, plus `by_label`
   when it was the agent.

One-way doors for the PM (stored data shape, permissions, people):

- Remove `OBJ_lb_member` from playbooks.
- What happens to the playbooks Ana "owns" today.
- Whether delete stays a soft archive.
- Whether sharing uses platform roles.
