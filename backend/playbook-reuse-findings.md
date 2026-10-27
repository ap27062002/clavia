# Enterprise Brain playbooks — reuse check for Clavia (orbit UAT)

Tenant: `orbit.uat.unifyapps.com` · App: Clavia Legal App (`app-7d0745e1e831`) · Checked 2026-10-27, read-only (nothing created, updated or deleted on the tenant; no permission changes).

Reader: Sujal (`sujal.aggarwal@unifyapps.com`, user ids 85973 / 109625). This account can see other people's records (see item 3), so the counts are tenant-wide, not what a normal user sees.

---

## 1. `e_playbook`

| Claim | Verdict | Evidence |
|---|---|---|
| Playbooks are `e_playbook` platform entity records | **Confirmed** | `describe_entity e_playbook` → `standard: true`, required `name`, refuses unknown keys. |
| Property keys = schemaVersion, name, description, sections, rules | **Different**: two more keys | Declared keys: `artifactId`, `caseId`, `description`, `name`, `rules`, `schemaVersion`, `sections`. All 259 records have `artifactId` (back-link to the `e_artifact_detail`) and `caseId` (the owning `service_hub_case`). |
| sections[{id, title, clauses[{id, title, startingPosition, notAcceptable[], fallbacks[]}]}] | **Confirmed** | 249 sections, all with exactly `id,title,clauses`. 308 clauses, all with exactly `id,title,startingPosition,notAcceptable,fallbacks`. Every `notAcceptable`/`fallbacks` item is a plain **string** (720 of 720). |
| Legacy v1 `rules[]` | **Confirmed** | v1 rule items have the same 5 keys as a v2 clause (`id,title,startingPosition,notAcceptable,fallbacks`). v1 records have **no** `schemaVersion`. |
| v2 vs v1 split | — | **259 records** read in full (3 pages): **216 v2** (`schemaVersion: 2`, non-empty `sections`), **29 v1** (non-empty `rules`), **14 empty** (`rules: []`, no sections, no schemaVersion). |
| Grants are per record | **Confirmed** | 257 records: `grants.configs = [{permissions:["A"], principalType:"USER", principalIds:[<owner>]}]` (owner only). 2 records have empty `grants.configs`. |
| Entity versions are platform-owned | **Confirmed** | Record `version` spans 0–10 (152 at v0, 76 at v1, 29 at v2, 1 at v4, 1 at v10); writes go through platform storage ops. |

Sample (`e_6ae0601a7672db60ada07283`, owner 111729): `{schemaVersion:2, caseId, name, description, artifactId, sections:[{id:"sec_jtNkk", title:"Stabilize", clauses:[{id:"cl_AQjjQ", title, startingPosition, notAcceptable:[…], fallbacks:[…]}]}]}`.

Owners: 111729 `test_user` (an app user of `ua-enterprise-chat-package`, 234 records), 98932 Sagar (18), plus 4 others with 1–2 each. The data is mostly test or loop data (for example "P1 Response …", "ALoop Playbook … proof").

## 2. `e_artifact_detail` (PLAYBOOK)

| Claim | Verdict | Evidence |
|---|---|---|
| Published playbooks have `artifactType = 'PLAYBOOK'` and `uniqueName` set | **Different**: none are published | `get_records` filter `artifactType = PLAYBOOK` → **total 245**. With `uniqueName EXISTS` added → **0**. So 245 are without `uniqueName` and 0 have it. (85 artifacts of other types, all `FLOW`, are published.) |
| `pageInputs.data.entityId` → e_playbook id | **Confirmed** | 245 of 245 resolve to an `e_playbook` record whose `artifactId` points back to this artifact. `pageInputs.data.entityType = "e_playbook"`, `pageInputs.type = "ENTITY"`, `canvasType = "playbook_viewer"`. |
| `pageInputs.title` is the display name | **Confirmed** | It equals `artifactName`. |
| There is a `currentVersion` | **Confirmed, with a nuance** | `pageInputs.currentVersion` exists on all 245, but it is the **artifact (canvas) version**: it always equals the last `versionDetails[].entityVersion` (245 of 245). The playbook row version is `pageInputs.data.entityVersion`, which is a different number. |
| Owner fields | **Different** | `owners` is declared but **empty on all 245**. The owner is the record-level `ownerUserId` (storage column `oUId`) plus the owner-only grant. |
| `properties_uniqueName` / `properties_artifactType` filter style | **Confirmed** | `get_records` turns plain names into `properties_artifactType` / `properties_uniqueName` (shown in its echoed query), and both return correct totals. The analysis automation (item 4) uses the same raw form: `exists("properties_uniqueName"), eq("properties_artifactType","PLAYBOOK")`. |

One full record, `e_6adf2fbddc07493166c8e380` (owner 98932, record version 6):

```
properties: {
  agentId: "enterprise_search_agent", artifactType: "PLAYBOOK",
  artifactName / artifactLcName: "ALoop Playbook playbook-specific-edit proof 4 7ebb6849",
  caseId: "e_6adf2ddb769c8b649e8630cb", messageId: "e_6adf3039769c8b649e866bc9", routineId: "",
  versionDetails: [{entityVersion: 2}, {entityVersion: 5}],
  pageInputs: {
    artifactId: <self>, title: <name>, type: "ENTITY", canvasType: "playbook_viewer", fileType: "PLAYBOOK",
    currentVersion: 5,
    data: {entityType: "e_playbook", entityId: "e_6adf2fbddc07493166c8e383", entityVersion: 1},
    description: {sourceType: "CLOUD_STORAGE", name: "playbook.json", source: "workflow_outputs/…/playbook.json", fileType: "json"},
    previewUrl, downloadUrl, fileSize: "0 B", count: ""
  },
  previewImagePath, previewImageFile, translationSourceHash
}
grants: [{A, USER, ["98932"]}]   // no deploymentState, no uniqueName
```

Every artifact's `agentId` is `enterprise_search_agent`.

## 3. Access

| Question | Verdict | Evidence |
|---|---|---|
| Can a normal app user read `e_playbook` / `e_artifact_detail`? | **Could not check** as a normal user. No tool here can read as another user. From the stored grants, **only the owner** can read an unpublished one. | Grants are owner-only `A` on both types (257 of 259 playbooks, 243 of 245 artifacts). My account reads all of them, including other owners' records, so it has elevated access, and my counts are not what a normal user sees. |
| How sharing is modelled | — | Per-record `grants.configs` (`USER` / `USER_GROUPS` / `GLOBAL`, permission letters). Publishing (`ES_publish_artifact`) shares **only the `e_artifact_detail`** with the given users or groups and deploys it. Published FLOW artifacts are shared with group `6a5f36153d5a15572a2b3f6a` = **"ALL Users - Enterprise Chat"** (282 users). The publish flow **does not share the `e_playbook` row**. `Playbook \| Persist` says `caseId` is "the owning service_hub_case; stored on the playbook so record permissions are inherited", so case members may also reach it. I did not verify that inheritance. |
| Would the Clavia app's Storage fetch (object_type `e_playbook`) see them? | **Partly checked** | A Storage fetch runs as the viewing user, so it returns only playbooks that user owns, or is granted through the case. The Clavia app **has no data sources yet**: its downloaded code (`app/src/data/bindings.ts`) has every data-source `id: ""` and an empty `ENTITY` map. The only mention of an Enterprise Brain object is `e_artifact_detail`, in a comment in `components/artifacts.tsx`. |

## 4. Platform automations (`platform_automation`)

I read all 443 registrations (5 pages).

| Type | Registered? | automationId → workflow | Inputs | Output | Callable? |
|---|---|---|---|---|---|
| `EDIT_PLAYBOOK_ARTIFACT` | **Confirmed** (`synchronous: true`, GLOBAL grant, v12) | `6ab16cf632a87d236d392efa` "Playbook \| Save" (deployed v67, def v138; saved after deploy) | `artifactId`* (e_artifact_detail id), `entityProperties`* (`{schemaVersion:2,name,description,sections}`; a v1 `{name,description,rules}` is upgraded to one section), `entityId` (ignored for playbooks), `entityType` (optional) | `success, entityId, entityType, entityVersion, artifactId, artifactVersion, error, errorCode, errorMessage` | Yes: callable trigger. It finds the row by `properties_artifactId`, validates, updates `e_playbook`, then moves `pageInputs.data.entityVersion` and re-stamps the **last** `versionDetails` entry (a manual save adds no canvas version). |
| `ARTIFACT_CLONE` | **Confirmed** (`synchronous: false`, GLOBAL, v6) | `6ac9b7569480e264086e576d` "Artifact \| Clone" (deployed v48, def v118) | `artifact_id`*, `artifactEntityVersion` (optional; a `versionDetails[].entityVersion`, latest if missing), `new_name` (default "… (Cloned)") | `success, cloneId, clonedVersion, record, error` | Yes. It clones `e_artifact_detail` and, for a playbook, the `e_playbook` row as well, both `deployed: false`, from the version's `ENTITY_SNAPSHOT`. |
| `ANALYSE_PLAYBOOK_DOCUMENT` | **Different**: **not registered** (also not as `ANALYZE_…`) | The matching workflow is `6a6748003e134e549715ae8c` "Chargepoint \| Legal Use Case \| Sending Agreement for Analysis" (158 nodes, deployed v1, def v161, saved after deploy) | `documentText`, `trackedChanges[]`, `artifactsId` | `issue[]` of `{provision, clauseText, updatedClauseText, rationale, recommendation, classification, positions[{label, updatedClauseText, diffHtml}]}` and `playbookName` | Callable by automation only, with no platform registration. Details below. |
| `REFINE_PLAYBOOK_CLAUSE` | **Different**: **not registered** | The matching workflow is `6ab4da6257877b064e8fe265` "Chargepoint \|\| Refine With AI" (deployed v1 = def v64) | `id` (artifactId), `clauseText`, `updatedClauseText`, `userQuery`, `provisionName`, `clauseId` | `id, clauseText, updatedClauseText, userQuery, diffHtml, isChanged, clauseId` | Callable. It reads `e_playbook` by `properties_artifactId`, matches the clause whose `title == provisionName` in `sections[].clauses[]` (**v2 only**), then calls LLM automation `66dfd76eb70dad256986b784`. |

**How the ANALYSE workflow reads the document: Confirmed.** It reads one `chargepoint_document_text` record with `numberOfRecordsToFetch: "SINGLE"` and **no filter**, then puts `storageByUnifyapps.properties.documentText` and `trackedChanges` into the per-provision LLM prompts. That means one shared record that every caller overwrites. The object (fields `documentText`, `trackedChanges`) shows **0 records** now. If `artifactsId` is missing, it falls back to every **published** PLAYBOOK artifact (`uniqueName` exists), and there are none (item 2).

**Where it publishes: Confirmed.** It makes 16 `send_mqtt_request` calls, all with `applicationId: "chargepoint-legal-plugin"` and `topicName: "signalRecommendation"`, sending `{recommendation, clauseTitle, clauseText, clauseUpdatedText, diffHTML, rationale, classification, artifactsId, positions[]}`. It has **no storage writes**: 5 fetches only (1× `chargepoint_document_text`, 1× `e_artifact_detail`, 3× `e_playbook` by `properties_artifactId`). LLM calls go through automation `66dfd76eb70dad256986b784` with models `e_6ab3ada504beb12b38991d90` / `e_6a880c1f92a5fd1fe3003d09`. The app `chargepoint-legal-plugin` ("Chargepoint | Legal Plugin") exists and is deployed.

Related registrations found: `ES_publish_artifact` → `6a98837b94bc746ada51fded`, `ARTIFACT_CREATE_CASE` → `6aca19eeb4a5be7c939e4fdd` ("Artifact | Start chat"), `ARTIFACT_CASE_CREATION_AUTOMATION` → `6a778689ac715b775bd97647`, `ES_REMOVE_ARTIFACT_ON_CHAT_DELETE` → `6ac378e5787382704400c83b`.

## 5. Drafts (unpublished playbook artifacts)

| Question | Verdict | Evidence |
|---|---|---|
| How to list an owner's drafts | **Confirmed** | `get_records e_artifact_detail` with `artifactType EQUAL PLAYBOOK`, `uniqueName MISSING`, `oUId EQUAL 98932` → total **18**. Raw form: `properties_artifactType`, `properties_uniqueName` MISSING, `oUId`. |
| Which field marks the owner | **Confirmed** | The record-level `ownerUserId` (storage column **`oUId`**; filtering on `ownerUserId` is refused). The owner-only `USER` grant mirrors it. `properties.owners` exists in the schema but is never filled. |

Today all 245 PLAYBOOK artifacts are drafts, since none has `uniqueName`.

## 6. Versions and publish

| Question | Verdict | Evidence |
|---|---|---|
| Read an older `e_playbook` version | **Exists, but I could not check it directly**: no Nebula tool reads snapshots | "Artifact \| Clone" reads older versions with `standard_entities_lookup_entities` `{type:"ByKeys", lookupType:"ENTITY_SNAPSHOT", keys:["<id>_<version>_<entityType>"]}`, for example `e_6adf…e383_1_e_playbook`. Inside an automation that is the path. `get_entity_records` has no version option. |
| In-place restore? | **Not found** as a registered automation | The only registered route is `ARTIFACT_CLONE` with `artifactEntityVersion`, which makes a new artifact. An older unregistered workflow "Reset_Playbook_edits" (`6963e1b180e80b3bca08da1a`) exists; I did not open it. |
| How publish is done | **Confirmed** | `ES_publish_artifact` → "ES \| publish artifact" (`6a98837b94bc746ada51fded`). Inputs: `recordId`*, `uniqueName`*, `add/remove: {principals: {u[], ug[]}, roleIds[]}`. It refuses a `uniqueName` that is already used or a change to an existing one, sets `properties.uniqueName`, upserts `artifact_vs_unique_name {artifactId, uniqueName}`, shares the **artifact** with users and groups, then `standard_entities_deploy_entity` (which writes `deploymentState`). |

## 7. Other things on the tenant worth reusing

| Kind | Item | Note |
|---|---|---|
| Objects (already Clavia's) | `OBJ_clavia_playbook`, `OBJ_clavia_playbook_clause`, `OBJ_clavia_playbook_version`, `OBJ_clavia_contract`, `OBJ_clavia_contract_review_clause` (tag `Nebula`) | Clavia's **own** playbook model already exists. Clause rows have `starting_position`, `not_acceptable`, `fallback_1..3` with `*_drafting` wording. Versions keep a JSON `snapshot` to restore from. |
| Objects | `chargepoint_document_text`, `chargepoint_clauses_object`, `charge_point_clause_library`, `chargepoint_legal_use_case_templates`, `artifact_vs_unique_name` | Supporting objects for the Chargepoint legal flow and for publish. |
| Objects (other builds) | `lic_playbook` / `lic_clause`, `boa_clause_standard` / `boa_contract_clause`, `dja_*`, `imp_clause_review`, `OBJ_zs2p_clause_deviation` | Other teams' legal playbook and review models; reference only. |
| Workflows | "Playbook \| Persist" (`6ab1066d4f8f4252a7bbf22d`) | Turns a playbook JSON file into an `e_playbook` row (create, then update). |
| Workflows | "fetchPastArtifact" (`6a9ec36322a581264a4ab0f8`), "Artifact \| Open" (`6acf9e0a1b2c3d4e5f60a101`), "Artifact \| Find by Name" (`6ac0e3be07f0c958569c38d4`) | Artifact read helpers. |
| Workflows | "ChargePoint \| Legal Use Case \| Edit by Chat V2" (`6a82cd1226409a33d52cd4cf`), "… Ad Hoc analysis panel" (`6a745f4479431b5568425bcd`), "… Refresh Redlining Canvas" (`6a2ab35c3ded0569e189b0d2`), "… Counter Party Orchestrator" | Not opened. |
| Workflows (older, other models) | `playbook_generator`, `playbook_get_template`, `Playbook_edits`, `playbook_publish`, `Playbook_delete`, `Export_playbook_doc` and similar | Earlier, separate playbook build (objects `playbook_issue`, `playbook_library`…), not `e_playbook`. |
| Apps | `chargepoint-legal-plugin` (Chargepoint \| Legal Plugin), `chargepoint-legal-use-case`, `e-6a2a5a80752151686c8756b0` (Chargepoint Legal), `legal-copilot` (Legal Review Copilot), `contract-review`, `contract-redlining`, `newasksirion-clone1` (Playbook Agent), `clavia` (Clavia, **not deployed**) | 109 apps match playbook/contract/clause/legal/clavia; this lists the relevant ones from the first 50. |

## Implications for the Clavia scope

- **The shape matches. Access and publish don't fit yet.** `e_playbook` v2 maps cleanly onto Clavia's playbook editor. But every one of the 245 playbook artifacts on UAT is an owner-only draft. None is published, and publishing shares only the artifact, not the `e_playbook` row. A Clavia user reading `e_playbook` directly would see only their own playbooks. A team "library" would need the artifact/deploy route, or case-based grants, which I haven't verified.
- **Clavia would have to handle three body shapes:** v2 `sections`, v1 `rules`, and empty. "Refine With AI" and the analysis flow only walk v2 `sections`.
- **Saving works through a supported path.** `EDIT_PLAYBOOK_ARTIFACT` (synchronous, GLOBAL) is the supported save. It takes `artifactId` + body, not the playbook id, so Clavia must keep the artifact id.
- **Analyse and Refine are not platform-registered.** They exist only as Chargepoint workflows. The analysis one reads a **single shared, unfiltered** `chargepoint_document_text` record, which is unsafe when two users run it at once. Its results go only to MQTT `chargepoint-legal-plugin/signalRecommendation`, with nothing stored. Also, its deployed version (v1) is older than its saved definition (v161). Treat both as reference designs, not APIs to call.
- **Versions.** Reading an older version needs an automation doing an `ENTITY_SNAPSHOT` lookup. Restore exists only as clone-to-new-artifact.
- **Clavia's own objects already exist.** Clavia has its own playbook, clause, version and review objects on this tenant. Moving to Enterprise Brain playbooks means deciding whether to retire them or to sync between the two. Since the app has no data sources bound yet, this is the cheapest point to make that choice.
