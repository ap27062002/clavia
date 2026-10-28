# Phase 3 build report: contracts and playbook review (LB-32)

Date: 2026-10-28 · Tenant: orbit.uat.unifyapps.com · Solution: Legal Brain (`e_6ad809ea14919005cd488483`) · App: Clavia Legal App (`app-7d0745e1e831`, kept **unlinked** from the solution, as Sujal chose)

**Scope:**
- **Built:** LB-38 (seed), LB-35/36/37 (review), LB-34/33 (contract) and LB-39 (wrappers).
- **Not touched:** LB-32, LB-40 and LB-41, the Phase 1 and Phase 2 automations, the screens, `playbookActions.ts`, and any `OBJ_clavia_*` object.

## Atlas

| Ticket | Status now | Why |
|---|---|---|
| LB-38 seed | **Done** | All counts and lookups verified. |
| LB-35 review.start | **Done** | SaaS run made 10 unscored clauses, and the no-document refusal works. |
| LB-36 review.decide_clause | **Done** | Counts are recounted, and Apply all decides several clauses in one call. |
| LB-37 review.complete | Dev Testing | Data is written correctly; "matches on the contract page" needs LB-40. |
| LB-34 playbook.match_contract | Dev Testing | "contract_review gets SaaS" doesn't happen: services also applies to contract_review, so it returns 2 candidates. A product decision is needed. |
| LB-33 contract.open_from_request | Dev Testing | The callable is proven, but no routed request calls it yet (Phase 2's route_request). |
| LB-39 data sources and wrappers | Dev Testing | Committed; the UI check is in LB-40. |

Each ticket has an evidence comment with run ids and read-backs.

## 1. LB-38: demo seed

| Object | Copied from source | New rows | Source count (re-read, unchanged) |
|---|---|---|---|
| OBJ_lb_request | 14 | – | 14 |
| OBJ_lb_request_document | 16 | 5 from `contract.files[]` | 16 |
| OBJ_lb_document_version | 27 | – | 27 |
| OBJ_lb_request_activity | 119 | 26 from `contract.activity[]` | 119 |
| OBJ_lb_contract | 12 (REQ-141..152) | – | 12 |
| OBJ_lb_contract_review_clause | 46 | – | 46 |

**Total: 265 demo rows.**
- **Field-by-field check:** a script compared every row against its source; all match. One transcription slip (RQ-1048 `source_json`) was caught by the diff and fixed.
- **Lookups:** 543 values, 0 unresolved.
- **Activity and document rows:** each has exactly one of request or contract set.

**Transforms**
- **`contract.playbook`:** set from `playbook_key` on 6 contracts. `playbook_key` is kept.
- **`review_playbook_version`:** pinned to the version each review was written against, matched on rule text:
  - REQ-149 saas **4**. saas is now v5, but the clauses match v4 33/33.
  - REQ-150 supplier 2.
  - REQ-151 nda 2.
  - REQ-152 services 3.
  - REQ-146 dpa **3**. The text matches v2 and v3 equally; Sujal confirmed v3.
- **`review_clause.playbook_clause`:** the source rows have no clause id, so all links come from matching topic to clause title. **41 linked, 5 left empty**, all "Not covered by the playbook": acme-msa-1, acme-msa-2, acme-msa-14, birch-nda-9, kestrel-1. Worth a look: acme-msa-13 ("Most Favored Customer") → saas-payment.
- **`decision`:** set to `open` on all 46.
- **`contract.request`:** empty on all 12. No source row links a REQ- contract to an RQ- request; the close title matches have different requesters.
- **Activity items:** all 26 got kind `event`; every `who` matched a member key.
- **File items:** title = name, current_version 1. The `vault` value has no field, so it was not copied.

**Demo marking:** all 265 keys, grouped by object, are in `.sessions/aee7d3f8-…/work/fde-agent-lb-demo-seed/demo-keys.json`, for deleting before real use. That list leaves out TEST-con-1, the TEST-* playbooks, and Phase 2's RQ-1052..1057 and TEST-req-* rows.

## 2. Automations (all callable, tagged `AI Generated`, `Nebula`, linked to Legal Brain)

| Ticket | Automation | workflowId | Deployed |
|---|---|---|---|
| LB-35 | LB \| review.start | `6ae1a21ce88be842a131aa2f` | v1 (saved v0) |
| LB-36 | LB \| review.decide_clause | `6ae1a26a0b29da15b9799184` | v1 (saved v0) |
| LB-37 | LB \| review.complete | `6ae1a2b0ee6a624e0e15f782` | v1 (saved v1) |
| LB-34 | LB \| playbook.match_contract | `6ae1a13d557e6b6abcc046bf` | v1 (saved v0) |
| LB-33 | LB \| contract.open_from_request | `6ae1a1900b29da15b974fb0c` | v1 (saved v0) |

Inputs were read back with `describe_callable_workflow`.

| Automation | In | Out |
|---|---|---|
| review.start | contract_key*, by_member_key, replace (boolean) | success, message, contract_key, playbook_key, playbook_version, clauses_created |
| review.decide_clause | clause_keys[]*, by_member_key*, status, decision, decision_note | success, message, updated, review_counts{walkaway, fallback, preferred, missing, not_in_playbook} |
| review.complete | contract_key*, by_member_key | success, message, first_pass_summary, flags[{k, topic, text}], unscored |
| playbook.match_contract | contract_key*, playbook_key | success, message, contract_key, playbook_key, candidates[{playbook_key, name}] |
| contract.open_from_request | request_key* | success, message, contract_key, playbook_key, candidates |

\* required

### Test runs (workflow_test lane, the same saved version that is deployed)

**review.start**
- **Happy path:**
  - SaaS test contract, v5, 10 clauses: `6ae1a3113a8c095f2509440f`
  - services, REQ-153, v3, 7 clauses: `6ae1aae7ee6a624e0e2d0df2`
- **Refusals:**
  - clauses already exist: `6ae1aafb3a8c095f250b500c`
  - replace=true recreated the clauses: `6ae1a37bf0959a6e5abeab95`
  - no theirs version (REQ-149): `6ae1aacd0b29da15b9aff95d`
  - archived playbook: `6ae1a2c5ee6a624e0e15f8cc`
  - no playbook: `6ae1a3093a8c095f250943f2`
  - unknown member: `6ae1a30bc683b83e43c12fc0`
  - blank: `6ae1a2c13a8c095f2508fce7`

**review.decide_clause**
- **Happy path, counts ending at 3/2/2:**
  - `6ae1aafd0b29da15b9b00181`
  - `6ae1ab18e88be842a1332310`
  - `6ae1ab1fee6a624e0e2d600e`
- **Refusals:**
  - bad status: `6ae1ab10c683b83e43c2a96c`
  - two contracts: `6ae1a3363a8c095f25094885`
  - unknown clause: `6ae1a337f0959a6e5abe98ba`
  - blank: `6ae1aad33a8c095f250b1003`

**review.complete**
- **Happy path:** `6ae1ab26e88be842a13324a3` gave "7 clauses against Professional services / SOW v3: 3 not acceptable, 2 inside a fallback, 2 at our starting position." with 5 flags.
- **Refusals:**
  - unscored: `6ae1ab06dd4a2e2af45a0a2c`
  - no clauses: `6ae1aad7557e6b6abccb503f`
  - missing contract (v1): `6ae1a78fe88be842a132b161`
  - blank: `6ae1aad6f0959a6e5ac016da`

**match_contract**
- **Matches:**
  - manual: `6ae1aa5eee6a624e0e2c9c54`
  - auto, several (saas + services): `6ae1aa683a8c095f250acd22`
  - auto, none: `6ae1aa60dd4a2e2af459e337`
  - put REQ-149 back: `6ae1aa70e88be842a1330646`
- **Refusals:**
  - blank: `6ae1a1440b29da15b974bb99`
  - unknown contract: `6ae1a145c683b83e43c0e131`
  - draft playbook: `6ae1a146f0959a6e5abe4d9b`
  - unknown playbook: `6ae1a147c683b83e43c0e164`

**open_from_request**
- **Happy path:** `6ae1aa71e88be842a1330657` opened REQ-153 from RQ-1049 (drafting, no paper → new_contract), and match_contract chose services.
- **Refusals:**
  - already has a contract: `6ae1aa7a3a8c095f250acdff`
  - blank: `6ae1a19edd4a2e2af457c92f`
  - unknown request: `6ae1a19fc683b83e43c0f984`

## Activity seq rule (for Vinay to match)

- **seq:** the highest `seq` among `OBJ_lb_request_activity` rows where `contract = <contract_key>` OR `request = <contract.request>`, plus 1 (1 when there are none).
- **activity_key:** `<contract_key>-act-<seq>`.
- **Retry:** if the write fails on a duplicate key, it re-reads, recomputes and writes once more.
- **Which link is set:** Phase 3 rows set **`contract` only**, never `request`, following the "exactly one of request or contract" rule.
- **What Phase 2 must do to match:**
  - Key Phase 2 rows on the request (`<request_key>-…`).
  - Count seq across both links the same way.
- **Risk:** two writers using different key shapes can still produce the same seq without a key clash.

## 3. LB-39: data sources and wrappers

**Commit:** [`c252703`](https://github.com/unify-apps/legal-brain/commit/c252703eb0da5fc290bb3b80f087c3e178bc0b0e) on `main`, "Wire the review and contract automations (LB-39)". It was committed through Code Builder like ad5afd3, on top of 1032ced. The app was not published; the deployed version is still v1.

**Files changed:**
- `app/src/data/callables.ts`: +98, generated.
- `app/src/data/reviewActions.ts`: new file, +286.
- `app/src/data/index.ts`: +3, re-exports only.

**Build:** `tsc -b`, `vite build`, `oxlint` and the engine build all pass.

| Hook | Export | dataSource | Automation |
|---|---|---|---|
| useStartReview | START_REVIEW | `e_6ae1ab3741396c4fb671e07c` | review.start |
| useDecideClause | DECIDE_CLAUSE | `e_6ae1ab37e5de10049911e04c` | review.decide_clause |
| useCompleteReview | COMPLETE_REVIEW | `e_6ae1ab3741396c4fb671e08a` | review.complete |
| useMatchContract | MATCH_CONTRACT | `e_6ae1ab3841396c4fb671e091` | playbook.match_contract |
| useOpenContractFromRequest | OPEN_CONTRACT_FROM_REQUEST | `e_6ae1ab38e5de10049911e05b` | contract.open_from_request |

**How the wrappers work:** they follow `playbookActions.ts`.
- They send the stored envelope whole.
- They throw on `success === false`.
- They keep each declared type: `replace` stays a boolean and `clause_keys` a string array. Checked against the live automation contracts.

## Leftover TEST rows

**None of ours.** Every test row was deleted after Sujal approved it, and read back as gone:
- 11 TEST-lbrv clauses, 7 activity rows, 1 document, 1 version and 3 contracts
- REQ-153, plus its 7 clauses and 5 activity rows

REQ-149 is back to its seeded values; only its platform version and modified time changed.

Untouched: Vinay's TEST-con-1, the TEST-pbk-* and TEST-arch-* playbooks, and Phase 2's RQ-1052..1057 and TEST-req-* rows.

## Deviations from the brief

1. **REQ-149 couldn't run the review happy path.** It has no "theirs" document version, so review.start refuses it. The happy path ran on a SaaS test copy (since deleted) and on REQ-153 (the contract opened from RQ-1049, since deleted).
2. **LB-34's Done-when can't be met with today's data.** services has `applies_to = [contract_review, drafting]`, so a contract_review request gets two candidates instead of SaaS. To fix it, narrow services' applies_to, or accept that contract_review lists candidates.
3. **Assumptions made in the automations:**
   - **Type maps:** termination → legal_question, and new_contract → drafting when matching without a request.
4. **Choices the builders made:**
   - **Note storage:** `decision_note` goes into the activity row's `message_body`, because the clause has no note field.
   - **Clause stamps:** `decided_by` and `decided_at` are stamped even when only the status changes.
   - **Flags:** a flag's `k` holds the clause status, so it can be `missing` or `not_in_playbook`. The app's flag type doesn't list those yet; LB-40 needs to.
   - **No refresh:** the wrappers don't refresh any queries (same as Phase 1). The LB-40 screens should call `useRefresh` for contract, contract_review_clause and request_activity.
5. **The app stays unlinked from Legal Brain**, as Sujal chose. Its code was changed anyway.

## Not verified

- **Deployed lane:** runs in the deployed lane (runType workflow) give a run id that can't be inspected afterwards. Tests used the test lane on the identical saved version instead.
- **Untested branches:**
  - review.start `replace=true` on a seeded contract
  - the duplicate-key retries
  - open_from_request for nda, privacy and termination requests
- **Security:** `by_member_key` comes from the caller and isn't checked against the signed-in user (same as Phase 1). An admin should decide whether that's acceptable.

## REQ-149 theirs document (follow-up, 2026-10-28)

Sujal approved adding a counterparty version so that review.start can be tested end to end on REQ-149.

- **Document:** reused the existing `REQ-149-doc-1` ("Acme redline – MSA v3.docx"). It came from the contract's files, so no new document row was needed.
- **New version, `REQ-149-doc-1-v1`:**
  - document REQ-149-doc-1, number 1, name "Acme redline – MSA v3"
  - side theirs, by_label "Acme Corp", is_redline true, file_name "Acme redline – MSA v3.docx", created_at now
  - **Content:**
    - It is built only from REQ-149's own 14 review clauses: each heading, then Acme's text.
    - Where Acme's text differs from our original, our wording is shown as `<del>` and Acme's as `<ins>`, in the same HTML format as the existing redlines.
    - 10 clauses show changes and 4 are unchanged. acme-msa-13 (Most Favored Customer) is all `<ins>` because it has no original. No clause was invented.
- **Check:** run `6ae1c12cdd4a2e2af4746ca8` (review.start, REQ-149, replace=false) answered "Contract REQ-149 already has 14 review clauses…". That means it got past the document check, which refused REQ-149 before (run `6ae1aacd0b29da15b9aff95d`), and stopped at the existing-clauses guard without writing anything. A read-back confirms REQ-149 still has its 14 review clauses, untouched.
- **Demo key list:** `REQ-149-doc-1-v1` was added to demo-keys.json, under `OBJ_lb_document_version.added_for_req149_review`.
- **LB-34:** Sujal decided to keep `services.applies_to = [contract_review, drafting]`, so a contract_review request returns its candidates and the lawyer chooses. The decision is commented on the ticket and LB-34 is now **Done**.
