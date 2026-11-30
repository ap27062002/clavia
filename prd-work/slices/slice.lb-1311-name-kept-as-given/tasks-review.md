---
id: tasks-review.lb-1311-name-kept-as-given
kind: tasks-review
slice: slice.lb-1311-name-kept-as-given
reviewed_by: size-checker-lb-1311 (fresh agent, wrote no task in this slice)
verdict: pass
goes_to: none
cost: 1 reader run (this session); read the slice folder, the book page, the skill, prd/proofs.md and the two automation exports; about 15 minutes
task_count: 3
range: 3 to 6
judged: 5a878f06f7590e7c356bc9fe848b8c81698a0161240eb9649c1055033ba5eaa7
---

# Size check: slice.lb-1311-name-kept-as-given

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md for feat.intake-submit | yes |
| c.rows | rows to cover | 26 | 26: cases.md sections 3 to 7 hold 10 rows, and the decision dec.2026-10-29.kept-for-ever-and-only-free-text-masked the change reuses brings 15 more, and chg.md brings the new rule (the two overlap) | yes |
| c.no-build | rows that need no build | 26 | 26: section 4 lists every one of them, each with a `see <id>` source and a test task | yes |
| c.build | rows to build | 0 | 0: no inventory item changes; the fix is words in Clavia's intake-drafting skill, which section 2 says and no task builds | yes |
| c.proofs | proofs | 3 | 3: each status `agreed` with a hash, and the new one proves the new rule | yes |
| c.build-items | build items | 0 | 0: section 2 names none | yes |
| c.data-moves | data moves | 0 | 0: section 2 names none | yes |
| c.range | range (cap 3, full depth) | 3 to 6 | build tasks 0, data moves 0, proofs 3 test tasks low to 6 high (each oracle is `screen, stored`, so each may take two agents) | yes |
| c.count | tasks | 3 | 3: section 3's table has 3 test tasks, inside 3 to 6 | yes |
| c.per-proof | test tasks per proof | 3 tasks / 3 proofs | 1 each; the planner kept one automation-agent task per proof (a chat turn needs the engine), not padding | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup | task:test-the-name-the-person-gave-is-kept | yes: the row says after the change the draft holds the person's own words, and the test reads the card and the stored row | be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word" |
| s.2 | legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | task:test-a-non-legal-admin-raises-a-request | yes: the row copies a personal field into the thread and this change neither adds nor removes one, so a re-check is the right call | book:part-4-requests/legal-activity/00-about.md "keeps the copy of the person it was written for" |
| s.3 | obj-lb-request.keep.for-ever | task:test-a-non-legal-admin-raises-a-request | yes: the row is the keeping decision this change cites, and section 4 says the code that writes it is untouched | book:part-4-requests/obj-lb-request/00-about.md "kept for ever" |
| s.4 | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | task:test-the-name-the-person-gave-is-kept | yes: the row is the slice's new rule and the test reads both name fields it names | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given |
| s.5 | legal-intake-settings.legal-intake-create-request.k.lookup-is-silent | task:test-the-name-the-person-gave-is-kept | yes: the row covers the no-lookup result, and the test's tag makes no register carry the name | be:.claude/skills/intake-drafting/SKILL.md "store the name they gave and ask for the legal name once" |
| s.6 | obj-lb-request.f.detail | task:test-a-non-legal-admin-raises-a-request | yes: the row says nothing new is copied; the task only re-checks the run | book:part-4-requests/obj-lb-request/00-about.md "the words of the ask" |
| s.7 | legal-comment.keep.with-request | task:test-a-non-legal-admin-raises-a-request | yes: the keeping decision the change cites, re-checked only | book:part-4-requests/legal-comment/00-about.md "kept for ever" |

## 3. Send back
None: nothing to send back. The one caveat is named, not hidden: the tenant copy of the skill
(`clavia_intake_drafting_skill`) is what runs, and redeploying it is not this slice's build — it is
recorded in hard-parts.md as `out of slice: slice.skill-settings-skills-tab`. A re-check of the words
in the skill's own file is all this slice can prove, and the proof row says so.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
