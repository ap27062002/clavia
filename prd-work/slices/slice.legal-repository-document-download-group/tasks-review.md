---
id: tasks-review.legal-repository-document-download-group
kind: tasks-review
slice: slice.legal-repository-document-download-group
reviewed_by: size-checker-fresh-3
verdict: pass
goes_to: none
cost: 1 reader run this round, ~20 tool calls, ~15 minutes
task_count: 5
range: 5 to 5
judged: 55331d0c384f8437e98fbd889572a639419e9122263ed6b7b10ef075a7f3a956
---

# Size check: slice.legal-repository-document-download-group

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full, chosen | full, chosen in features.md | yes |
| c.rows | rows to cover | 3 | 3 — `download-group.k.scope`, `download-group.r.the-zip-holds-the-group-as-filtered`, `download-group.t.downloading-n` (chg.md changed, rule/screen-text rows only) | yes |
| c.no-build | rows that need no build | 3 | 3 (section 4), unchanged | yes |
| c.build | build items / rows to build | 0 / 0 | 0 / 0, confirmed in `n_grp`'s code: no automation or page change needed for the scope/count behaviour this slice owns | yes |
| c.proofs | proofs | 5 | 5 — listed the unique proof ids across the task table myself: the prior 3 (filtered scope, duplicate names, nothing-left) plus the 2 new ones (zip name sanitization, multi-counterparty filing), both agreed rows in prd/proofs.md proving `download-group.r.files-in-the-zip-are-named-apart` | yes |
| c.proof-agents | test tasks from proofs | n/a | read all 5 proofs' `oracle` cells directly: all 5 are `screen` only, so 1 test task each, no doubling | yes |
| c.range | range | 5 to 5 | build: 0 to 0. data moves: 0. proofs: 5 to 5 (1 task per proof, none need both agents). sum: 5 to 5 | yes, matches exactly |
| c.count | tasks | 5 | 5, counted the table rows myself | yes |

## 2. Rows I opened
| id | row / task | does it really hold | evidence |
|---|---|---|---|
| s.1 | task:test-download-group-zip-name-sanitization (NEW), proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars | confirmed NOT built today: read `n_grp`'s full groovy tail myself. Its only name-cleanup is `base = str(d.name).replaceAll(/[\\/:*?"<>\|]/, '-')` (Windows-reserved characters only) plus the duplicate-number suffix loop. There is no trailing-dot/space strip, no 150-char cap, and no "Document" placeholder fallback anywhere in the function. The test genuinely exercises new, unbuilt behaviour; it is correctly a test-only task here because the build for this rule belongs to the sibling edge slice (`task:download-zip-sanitize-and-multi-counterparty` in slice.legal-repository-document-download-group-edge), confirmed present and targeting the same code | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, `n_grp` node code: `base = str(d.name).replaceAll(/[\\/:*?"<>\|]/, '-'), fn = base + '.' + ext` then the `taken`/`(k)` loop — no strip, no cap, no fallback; prd-work/slices/slice.legal-repository-document-download-group-edge/tasks.md line 61 (`task:download-zip-sanitize-and-multi-counterparty`) builds exactly this |
| s.2 | task:test-download-group-multi-counterparty-filing (NEW), proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name | confirmed NOT built today in the sense the edge sibling's build task names it as newly decided ("no branch for a document that holds more than one Counterparty name"); re-verified the same conclusion the edge slice's own review reached, from the same `n_grp` source — the group op only ever reads `order`/`byId` for the one group it was called for, with no per-name filing loop; the edge slice's build adds that loop. Test agent `ua:test-author-agent` matches the proof's `screen`-only oracle | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, `n_grp` node — no counterparty-name iteration in the groovy tail; prd-work/slices/slice.legal-repository-document-download-group-edge/tasks.md line 40 (build item) names the same gap |
| s.3 | task:test-download-group-filtered-scope | yes: the group op reads only the ids the List call returned for the caller's filters/search/groupBy/group/today, and the zip builder only emits files for those ids; `deleteHeldAt` and missing `file.source` rows are already excluded upstream | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, "op group" groovy reading `n_ids.outputs.result.ids` |
| s.4 | task:test-download-group-duplicate-names | yes: the `taken` set + `' (' + k + ')'` suffix loop already gives duplicate-named files apart filenames | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, `for (int k = 1; taken.contains(fn.toLowerCase()); k++) fn = base + ' (' + k + ').' + ext` |
| s.5 | task:test-download-group-nothing-left | yes: `if (!files) return [ok: false, error: 'Nothing to download yet.', ...]` fires when the filtered set is empty | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, `if (!files) return [ok: false, error: 'Nothing to download yet.'...]` |

## 3. Send back
None: the two new tasks genuinely test real, currently-unbuilt behaviour (verified directly against the highest saved version of `n_grp`'s code, independent of the edge slice's own review), reference the correct proof and the correct (now-grown) rule, and every task's test agent matches its proof's `screen`-only oracle; the recomputed range and task count match the plan exactly.

## 4. Skill problems
None found in this round.
