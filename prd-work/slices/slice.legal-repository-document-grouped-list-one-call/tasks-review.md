---
id: tasks-review.legal-repository-document-grouped-list-one-call
kind: tasks-review
slice: slice.legal-repository-document-grouped-list-one-call
reviewed_by: size-checker-lb921
verdict: pass
goes_to: none
cost: 1 fresh agent, ~22 tool calls (reads of tasks.md, size-first.json, size.json, cases.md, chg.md, limits.md, hard-parts.md, decisions-review.md, proofs.md, SKILL.md, RepositoryListScreen.tsx, repositoryView.ts, data/repository.ts, the v52 backend doc and its exports, git log/show), ~30 minutes
task_count: 8
range: 4 to 8
judged: b852868e3a096d3aa77ef2fd1a61f5ecadfc8073febfa2179a23c2e1c083946c
skill_version: git:746d10f0 files:882d9a07
---

# Size check: slice.legal-repository-document-grouped-list-one-call

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (`features.md`, feat.repository-list) | yes |
| c.cases-rows | cases.md rows (secs 3-7) | n/a (not in table) | 0: every section is "None" | yes |
| c.chg-rows | chg.md row ids | n/a (not in table) | 1: `legal-repository-document.r.the-list-loads-as-the-intake-list-does`. `screen.repository-list.k.speed` also appears in chg.md's row table but its cell is `n/a` (no load target set, no testable rule of its own) and no proof names it, so start.py correctly does not count it as a row to cover | yes |
| c.rows | rows to cover | 1 | 1 | yes |
| c.no-build | rows that need no build | 1 | 1 (the only row; its reason holds — see section 2) | yes |
| c.build | rows to build | 0 | 1 - 1 = 0 | yes |
| c.items | build items (sec 2) | 0 | 0: section 2 names nothing | yes |
| c.layers | layers | 0 | 0 | yes |
| c.moves | data moves | 0 | 0 | yes |
| c.proofs | proofs | 4 | 4, all `agreed` in `prd/proofs.md`, oracle `screen, run` on every row | yes |
| c.range | range (build 0-0, moves 0-0, proofs 4-8) | 4 to 8 | build tasks: max(0, ceil(0/3)) to max(0, 0×0) = 0 to 0; data moves: 0; proofs: 4 proofs needing both agents each → 4 to 8 (low = 1 task/proof, high = 2 tasks for each of the 4, since every proof's screen half needs real DOM/address/scroll/visual checks the API alone can't stand in for — see section 2). Sum: 4 to 8 | yes |
| c.count | tasks | 8 | 8, inside 4 to 8 (top of range) | yes |

## 2. Rows I opened
Opened all 8 tasks (every one names the slice's single row and one of the 4 proofs), the section-4 no-build row, all 4 proofs' full setup/action/expected text, and the code the no-build reasoning rests on. 8 of 8 tasks exceeds the 5-of-8 floor.

| id | row / task | what I checked | result |
|---|---|---|---|
| s.1 | section 4: `legal-repository-document.r.the-list-loads-as-the-intake-list-does`, no build | Read `app/src/clavia/repository/RepositoryListScreen.tsx` (current HEAD, branch `fix/lb-921-grouped-list-one-call`) and `repositoryView.ts`. Confirmed commit `ea923082` (`git log`, `git merge-base --is-ancestor ea923082 HEAD`) is already an ancestor of HEAD. `GroupRows`'s `seededWith` ref re-seeds batch 0 on every new `seed` object (`seededWith.current.seed === seed` is an object-identity check, so a background refetch's new answer object always re-seeds), and `list.failed` in `GroupRows` shows "This group could not be loaded." with Retry per group instance, never a page-wide error. Both match chg.md's new text word for word | holds |
| s.2 | same row, backend half | Read `backend/docs/automations/legal-repository-list-group-rows.md`: "Live on QA (List v52, deployment 39), standard on"; `firstGroups`/`groupLimit`/`groupRows` exactly as `data/repository.ts`'s `listParams` sends them (`app/src/data/repository.ts:617-647`); "a group whose rows fail to build is left out of `groupRows` ... the run still succeeds" with 3 named fixture-run ids, not only a mock | holds |
| s.3 | task:test-screen-repository-scroll-batches-of-25 | proof's screen half: Loading…/Loading more…, no page number or scroll position in the address, no count line — none of this is a value the API also returns (it's loading UI, address-bar state, absent pagination chrome), so it needs its own screen test, not just a reading of an API response | task really needs a dedicated screen test; agent `ua:test-author-agent` matches oracle rule 1 |
| s.4 | task:test-run-repository-scroll-batches-of-25 | proof's run half: exact batch size (25) and sort order of the requests the browser sends — a backend-call assertion, not reproducible by watching the DOM | needs `ua:automation-agent`; matches rule 2 |
| s.5 | task:test-screen-repository-shared-address-opens-list | screen half: the address bar's own filter/search state and scroll position after opening a copied link, and after Clear filters — pure browser/address state, no API value stands in for it | needs its own screen test |
| s.6 | task:test-run-repository-shared-address-opens-list | run half: exactly one search read after typing stops (debounce) — a network-call-count assertion | needs the automation-agent test run |
| s.7 | task:test-screen-repository-failed-read-and-re-sort | screen half: "More could not be loaded." with Retry, column widths staying within 1px across a sort, Status menu showing last-known counts rather than 0 while every count read fails — all visual/DOM state the API payload alone can't prove | needs its own screen test |
| s.8 | task:test-run-repository-failed-read-and-re-sort | run half: a Name-sort press must send a new sorted server read instead of re-sorting the 32 rows already in the browser, and an Expired tick must send a count read even while every list read fails — call-level assertions | needs the automation-agent test run |
| s.9 | task:test-screen-repository-grouped-batches-background-refetch, task:test-run-repository-grouped-batches-background-refetch | screen half: after a tab-away-and-back (a real `visibilitychange`/focus cycle), the same 5 groups/counts/rows still show, with no group's own "could not be loaded" and no page-wide error — this is rendering state after a real browser focus event, not inferable from the API response alone; run half: exactly 1 documents read fires in the 3 s window after the switch back. Checked `useLiveList` (`app/src/data/repository.ts:943-960`): `staleTime: 0` on `useExecuteWorkflowNode`, the same pattern the Intake list already relies on for its own background refetch, so nothing new needs building for the refetch to fire | both halves genuinely need their own agent; nothing here collapses to one task |

I also checked the row's own `hp.` disposition history (`hard-parts.md`, `decisions-review.2026-11-19`): 0 open questions, 0 decision pages, the 4 kept hard parts either become a proof target already covered above (`hp.seeded-group-reseeds-on-every-background-refetch` → proof.repository-grouped-batches-survive-a-background-refetch) or are explicitly out of slice with a named target slice (`hp.groups-and-first-groups-truncated-at-5000-document-cap`, `hp.silent-clamp-when-frontend-constants-exceed-backend-caps`, both → slice.legal-repository-document-grouped-list-scale-hardening; `hp.first-groups-picked-by-position-not-open-groups` → slice.legal-repository-document-grouped-list-first-groups-track-open-state). None of the 4 reaches a build item this plan is missing.

## 3. Send back
None: the count matches the range I derived independently, every one of the 8 tasks is load-bearing (no pair collapses under "the screen part only reads a value the API also returns" — every proof's screen half asserts something only a real browser can show: a loading/empty/error message, address-bar or scroll state, column-width stability, or rendered state after a focus event), and the single no-build row's reason holds at the code's current HEAD on both sides, with a real input (the slice's own 4 proof journeys) that runs it.

One non-blocking note, not a fault: the read-limits section's two `_51.QA.json` citations name a file that a later commit already deleted (replaced by `_52.QA.json`, same deployment, unchanged limits at the same lines). `hard-parts.md` (`hp.groups-and-first-groups-truncated-at-5000-document-cap`, `hp.per-group-failure-path-is-live-on-qa-not-only-mocked`) already caught and re-verified this exact staleness against the current export — so nothing here is wrong, only a filename this slice's own `limits.md` (an S2 input, not this plan) carried forward from before the newer export replaced the older one. Worth `limits.md` picking up the current export name next time decide-cases runs for this slice, but it decides and proves nothing wrongly today, so it is not a send-back.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review. (The stale `_51`/`_52` filename above is a decide-cases/`find_limits.py` staleness, already independently caught by this slice's own hard-parts review — not a plan-tasks defect.)
