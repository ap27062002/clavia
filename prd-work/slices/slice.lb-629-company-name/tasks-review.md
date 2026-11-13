---
id: tasks-review.lb-629-company-name
kind: tasks-review
slice: slice.lb-629-company-name
reviewed_by: size-checker-lb-629-round-2
verdict: pass
goes_to: none
cost: 0 reader runs, about 50k tokens, about 10 minutes
task_count: 10
range: 8 to 13
judged: 0ffc972bc325329bd078a2a3d6c3b8f81bd7361687c0f3c14b9cd3175cb626fc
skill_version: git:a264ba28 files:829bc25f
---

# Size check: slice.lb-629-company-name

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | medium | medium, chosen in features.md (dec.2026-10-28.intake-depth) | yes |
| c.rows | rows to cover | 7 | 7: five rows in cases.md section 7, plus legal-request.r.the-requester-view-names-the-company (rule) and legal-intake-settings.f.company (field) from chg.md; the two feat.*.scope rows are feature rows, not counted | yes |
| c.nobuild | rows that need no build | 0 | 0: on main the header holds "Lumen Legal" written into RequesterPortal.tsx and General draws the seeded name and company | yes |
| c.proofs | proofs | 6 | 6 agreed rows in prd/proofs.md, all proving legal-request.r.the-requester-view-names-the-company, all oracle screen; the sixth, proof.settings-general-shows-no-company-name, is new since round 1 and size-first.json records the move | yes |
| c.items | build items | 1 | 1: the code app (intakeRecords.ts, RequesterPortal.tsx, clavia.css, settings.ts, GeneralPage.tsx); no object, automation or data move | yes |
| c.range | range | 8 to 13 | build max(1, ceil(7/5)) = 2 to max(1, 7 x 1) = 7; proofs 6 to 6; data moves 0: 8 to 13 | yes |
| c.count | tasks | 10 | 10 (4 build, 6 test), inside 8 to 13 | yes |
| c.per-row | rows per build task | at most 5 | largest is task:company-name-from-the-settings-row with 5 | yes |
| c.padding | twins or one-row re-checks | none | none: one test task per proof, no verify twins, no re-check tasks (section 4 is empty) | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-request.r.the-requester-view-names-the-company | task:requester-header-shows-the-company | yes: the header draws useCompanyName's value and nothing when it is blank; no "Lumen Legal" or "Lumen Analytics" is left in app/src outside contract sample text in clavia/data/intake.ts | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" |
| s.2 | feat.intake-requester-view.k.long-company-name | task:long-company-name-ends-in-an-ellipsis | yes: the brand has min-width 0, the name span is nowrap with an ellipsis and, having overflow hidden, may shrink to 0; the quill, Signed in as and Exit are flex none. The 640 px rule that hides .rqo-as now matches the rule's own words ("where the bar shows it (wider than 640 pixels)") and the proof's 641 px floor, and the task names it. Round 1's fault is closed | fe:clavia/clavia.css ".rqo-as { display: none; }" |
| s.3 | legal-intake-settings.k.who-edits-the-company | task:general-drops-name-and-company, task:test-settings-general-shows-no-company-name | yes: WORKSPACE_DEFAULT has no name or company, FIELDS draws four keys, and WORKSPACE_DEFAULT has one reader (GeneralPage.tsx); the test now names proof.settings-general-shows-no-company-name, which opens Settings › General. Round 1's fault is closed | fe:clavia/settings/GeneralPage.tsx "['domain', 'Email domain', 'People with this domain can ask legal.']," |
| s.4 | legal-intake-settings.f.company | task:company-name-from-the-settings-row | yes: reads the `default` row through useIntakeSettings (limit 1, unique key) and trims a text company; nothing else in app/src reads `.company` | fe:data/intakeRecords.ts "return typeof row?.company === 'string' ? row.company.trim() : ''" |
| s.5 | feat.intake-requester-view.k.settings-read-fails | task:company-name-from-the-settings-row | yes: the page waits only on useRequest; useData has no persisted cache (no persister, no localStorage, no placeholderData in lib/data.ts), so a fresh open with a failing or held read has no name to keep from the first open | fe:data/intakeRecords.ts "const { data } = useIntakeSettings()" |
| s.6 | legal-intake-settings.k.company-unset-on-an-environment | task:company-name-from-the-settings-row | yes: no row, an empty company or a cleared column all give blank; covered by app/src/data/companyName.test.ts too | fe:data/intakeRecords.ts "export function useCompanyName(): string {" |
| s.7 | feat.intake-requester-view.k.company-read-sends-the-whole-row | task:company-name-from-the-settings-row | yes: reads the whole row through the existing hook, as dec.2026-11-14.the-requester-view-reads-the-whole-settings-row decides; q.intake-requester-view-company-read is answered, so no task waits | cases.md q.intake-requester-view-company-read "status: answered" |
| s.8 | read limits | section 5 | yes: all five limits sit in reads this change does not call (gated activity, counterparties, deals, connectors, the DocuSign actions flow) | limits.md |

## 3. Send back
None: every count matches (10 tasks in 8 to 13, 7 rows, 6 proofs, 1 item), every row I opened is built by the task that names it, and both round 1 faults are closed.

## 4. Skill problems
- plan-tasks, test agent rule: SKILL.md's rule 1 gives the UI test author only "a setup a person can make on the screen", but all 6 proofs set the company by a hand write to the store because no screen edits it, and `test_agents` still returns the UI author since its backend setup words do not catch "through the store"; smallest fix: add a store or record write to BACKEND_SETUP_WORDS, or say in SKILL.md which agent owns a screen proof whose setup is a store write. The plan's notes already ask a person to confirm Test Studio can do it.
