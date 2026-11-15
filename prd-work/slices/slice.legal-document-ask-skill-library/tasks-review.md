---
id: tasks-review.legal-document-ask-skill-library
kind: tasks-review
slice: slice.legal-document-ask-skill-library
reviewed_by: size-checker-lb840-r1
verdict: pass
goes_to: none
cost: 1 reader run (me), ~25 tool calls (check.py, judged.py, git log, proofs.md/chg.md/cases.md/limits.md reads, copilotSettings.ts/AskScreen.tsx/wordAsk.ts/intakeRecords.ts reads, pm/answers.md and prd/answers + decision reads), about 15 minutes
task_count: 9
range: 7 to 9
judged: 3fda92eaaa31a663dc8a106130b2ff022c842f679c868d9351a1f459c180cfd8
skill_version: git:3c1df3f5 files:a85c1012
---

# Size check: slice.legal-document-ask-skill-library

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | medium, chosen | medium, chosen (`dec.2026-11-10.request-doc-playbook-ask-depth` on `features.md`, feat.request-doc-playbook-ask) | yes |
| c.rows-cases | rows to cover from `cases.md` sections 3-7 | (not shown separately) | 0 — every section (3 Ripple, 4 Part-way, 5 Step kind, 6 History, 7 Other) says `None` | yes |
| c.rows-chg | rows to cover from `chg.md` that are a `rule` shape (`r.`) | (not shown separately) | 2 — `legal-document.ask-in-pane.r.slash-opens-the-skill-library`, `legal-document.ask-in-pane.r.a-picked-skill-is-loaded`. `chg.md` also lists 3 `x.` example ids, 3 `q.` question ids and 1 `screen.*.<slug>` control id, but by `ids.py`'s `shape()` and `common.py`'s `ROW_SHAPES` set, `example`, `question` and `control` are not row shapes that need a task, so they correctly add 0 | yes |
| c.rows | rows to cover | 2 | 2 (0 + 2) | yes |
| c.no-build | rows that need no build (section 4) | 2 | 2 — same two rule ids, each with a code quote I found at the current HEAD (below) | yes |
| c.to-build | rows to build | 0 | 2 − 2 = 0 | yes |
| c.proofs | agreed proof rows in `prd/proofs.md` proving a rule this slice touches | 7 | 7 — I grepped `prd/proofs.md` and found all 7 by id, each `status: agreed`: `proof.ana-opens-the-skill-library`, `proof.the-skill-library-cannot-be-read`, `proof.the-skill-library-has-nothing-to-show`, `proof.ana-asks-with-the-nda-skill`, `proof.priya-cannot-open-the-skill-library`, `proof.the-skill-library-lists-only-the-legal-skills`, `proof.the-composer-stays-one-row-on-the-side-pane` | yes |
| c.build-items | build items (section 2) | 0 | 0 — section 2 is empty with the stated reason; no object, automation, ai-agent or page needs a change for either rule, since both ride on the SDK's `skillLibrary` composer action already on this branch | yes |
| c.layers / c.moves | layers / data moves | 0 / 0 | 0 / 0 | yes |
| c.cap | rows per build task, medium depth | 5 | 5 (`CAP["medium"] = 5` in `common.py`) | yes |
| c.range | range from the size sum | 7 to 9 | build tasks: max(0, ceil(0/5)=0) to max(0, 0×layers=0) = 0 to 0. data moves: 0 to 0. proofs: 7 one-each, high end +2 for the two proofs needing both test agents = 7 to 9. Sum: 7 to 9 | yes |
| c.split-proofs | proofs needing two test tasks (both a `screen` oracle part and a backend part) | 2 | 2 — `proof.ana-asks-with-the-nda-skill` has oracle `screen, stored` (stored is a `BACKEND_PARTS` member) → 2 tasks; `proof.priya-cannot-open-the-skill-library` has oracle `screen, api, run` (both `api` and `run` are `BACKEND_PARTS`, so they collapse into one `ua:automation-agent` task) → 2 tasks, not 3. The other 5 proofs have oracle `screen` only → 1 task each. 5×1 + 2×2 = 9 | yes |
| c.count | tasks in section 3 | 9 | 9 (counted the table rows myself) | yes, inside 7 to 9 |
| c.per-row | padding check | — | 9 tasks for 7 proofs with 0 build/data-move tasks is exactly the floor-driven shape the sum predicts; no task is a bare re-check of 1 row, no task has a "build" and a "verify" twin (there is nothing to build) | yes |

## 2. Rows I opened
Both rows to cover (2 of 2, well over the 1-in-5 / at-least-5 floor; the slice only has 2 rows and 2 no-build entries, so both were opened), plus both section-4 no-build rows (all of them, since every row this slice covers also happens to be a no-build row), plus the two tasks that could plausibly wait on a `q.` id (there are none, checked below).

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.ask-in-pane.r.slash-opens-the-skill-library | task:test-ana-opens-the-skill-library-screen (+ 3 more test tasks naming this row) | yes: `copilotSettings.ts`'s `composer.actions: [SKILL_LIBRARY]` is live on this branch (commit 2e94cd41 "LB-840: typing / in Word's Ask Clavia opens the skill library", and the arrow-key/description-card follow-ups 6234fd09, 17c30afa, ae722bc3, 5d10b9f0), wired through `AskScreen.tsx`'s `{...WORD_COPILOT_SETTINGS}` spread, mounted by `DocAsk.tsx` (`const AskScreen = lazyWithReload(() => import('@/ask/AskScreen'))`) on the request document side pane only — matching `proof.ana-opens-the-skill-library`'s and the other 3 screen-oracle proofs' setup | app:ask/copilotSettings.ts "actions: [SKILL_LIBRARY]"; app:clavia/intake/DocAsk.tsx "const AskScreen = lazyWithReload" |
| s.2 | legal-document.ask-in-pane.r.a-picked-skill-is-loaded | task:test-ana-asks-with-the-nda-skill-screen, task:test-ana-asks-with-the-nda-skill-stored | yes: the same `copilotSettings.ts` comment block ("a pick rides with the message as its skill id") describes the SDK's own behaviour, which the stored-oracle test task (a `clavia_agent` run check) can read back directly with no app code in between | app:ask/copilotSettings.ts "a pick rides with the message as its skill id" |

Both no-build reasons (section 4) hold at the branch's current HEAD: I read `copilotSettings.ts` in full and the quoted strings are present word for word, in the live `composer` object and its comment, not in a stale or removed block.

I also checked for any task that should wait on a `q.` id — there is none, and section 6's claim that it should be none holds: `q.legal-document-ask-in-pane-skill-library-which-skills`, `q.legal-document-ask-in-pane-skill-library-opens` and `q.legal-document-ask-in-pane-picked-skill` are all answered by Apoorva Ankit on 2026-11-15 in `prd-work/pm/answers.md` (rows 483-485), folded into `prd/answers/legal-document-ask-in-pane.md` ("Status: decided; answered: ...") and into the one-way-door decision `prd/decisions/dec.2026-11-15.the-skill-library-shows-the-14-legal-skills.md` (`status: agreed`, `door: one-way`, `decided_by: person: Apoorva Ankit`). `chg.md`'s own front matter (`status: open`) and its embedded `question` blocks (`status: open`) are stale against that — the plan's note correctly flags this instead of silently trusting a q. id that is really closed.

## 3. Send back
None: every count matches independently, both no-build citations hold at HEAD, both split proofs are split for the right reason (oracle parts), and no `q.` id is really open.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.

One thing outside this skill's scope that I noticed while reading the trail (not a tasks.md fault, and not mine to fix): `prd/decisions/dec.2026-11-15.the-skill-library-shows-the-14-legal-skills.md` section 3 refers to Apoorva Ankit as "her" ("Her words, as recorded, are the reason..."), which is the wrong pronoun for him. Flagging for whoever owns book-text hygiene; it does not affect this plan's sizing or correctness.
