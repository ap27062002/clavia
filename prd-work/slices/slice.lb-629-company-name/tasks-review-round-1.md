---
id: tasks-review.lb-629-company-name
kind: tasks-review
slice: slice.lb-629-company-name
reviewed_by: size-checker-lb-629
verdict: send-back
goes_to: none
cost: 0 reader runs, about 60k tokens, about 15 minutes
task_count: 9
range: 7 to 12
judged: fdc618f879513ac2b4d553dbbee510672d6af0c4070ea159439a88384ffe75bf
---

# Size check: slice.lb-629-company-name

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | medium | medium, chosen in features.md (dec.2026-10-28.intake-depth) | yes |
| c.rows | rows to cover | 7 | 7: five rows in cases.md section 7, plus legal-request.r.the-requester-view-names-the-company (rule) and legal-intake-settings.f.company (field) from chg.md; the two feat.*.scope rows are feature rows, not counted | yes |
| c.nobuild | rows that need no build | 0 | 0: on main the header holds the name written into the screen and General holds the seed | yes |
| c.proofs | proofs | 5 | 5 agreed rows in prd/proofs.md, all proving legal-request.r.the-requester-view-names-the-company, all oracle screen only | yes |
| c.items | build items | 1 | 1: the code app (intakeRecords.ts, RequesterPortal.tsx, clavia.css, settings.ts, GeneralPage.tsx); no automation, object or data move | yes |
| c.range | range | 7 to 12 | build from max(1, ceil(7/5)) = 2 to max(1, 7 x 1) = 7; proofs 5 to 5; data moves 0: 7 to 12 | yes |
| c.count | tasks | 9 | 9 (4 build, 5 test), inside 7 to 12 | yes |
| c.per-row | rows per build task | at most 5 | largest is task:company-name-from-the-settings-row with 5 | yes |
| c.padding | twins or one-row re-checks | none | none: one test task per proof, no verify twins | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-request.r.the-requester-view-names-the-company | task:requester-header-shows-the-company, task:long-company-name-ends-in-an-ellipsis | partly: the name part holds, but the rule's "the signed-in person and Exit requester view stay in view" fails on a phone, see section 3 | fe:clavia/clavia.css "@media (max-width: 640px) {" then ".rqo-as { display: none; }" |
| s.2 | legal-intake-settings.f.company | task:company-name-from-the-settings-row | yes: useIntakeSettings already reads the `default` row with limit 1; companyName trims a string company and gives blank otherwise | fe:data/intakeRecords.ts "return typeof row?.company === 'string' ? row.company.trim() : ''" |
| s.3 | feat.intake-requester-view.k.company-read-sends-the-whole-row | task:company-name-from-the-settings-row | yes: reads the whole row through the existing hook, as dec.2026-11-14.the-requester-view-reads-the-whole-settings-row decides; q.intake-requester-view-company-read is answered, so nothing waits | fe:data/intakeRecords.ts "const { data } = useIntakeSettings()" |
| s.4 | feat.intake-requester-view.k.settings-read-fails | task:company-name-from-the-settings-row | yes on a fresh open: useData gives data undefined on an error with no cache, so the name is blank; the page waits only on useRequest, not on the settings read; no global query error toast found in app/src | fe:lib/data.ts "error: query.error ??" |
| s.5 | legal-intake-settings.k.company-unset-on-an-environment | task:company-name-from-the-settings-row | yes: a missing row or a blank or non-text company gives blank, and the header draws nothing beside the quill | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" |
| s.6 | legal-intake-settings.k.who-edits-the-company | task:general-drops-name-and-company | the build holds (WORKSPACE_DEFAULT has one reader, GeneralPage.tsx, and FIELDS is keyed on it), but the proof the task names does not open Settings › General, see section 3 | fe:clavia/settings/GeneralPage.tsx "const FIELDS: [keyof typeof WORKSPACE_DEFAULT, string, string][] = [" |
| s.7 | feat.intake-requester-view.k.long-company-name | task:long-company-name-ends-in-an-ellipsis | the ellipsis holds (min-width 0 on .rqo-brand, nowrap and ellipsis on the name span, flex none on the rest), but the same proof needs Signed in as shown on a phone, see section 3 | fe:clavia/clavia.css ".rqo-brand > span:not(.rqo-q) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }" |
| s.8 | read limits | section 5 | yes: all five limits sit in reads this change does not call (counterparties, deals, connectors, gated activity, the DocuSign actions flow); the settings read is limit 1 on a unique key | limits.md |

## 3. Send back
- task:long-company-name-ends-in-an-ellipsis: clavia.css keeps `@media (max-width: 640px) { .rqo-as { display: none; } }` (from the Clavia port, commit 022da7f1), so on a phone-width window Signed in as is not drawn at all. The rule legal-request.r.the-requester-view-names-the-company says the signed-in person stays in view, and proof.requester-view-ends-a-long-company-name-in-an-ellipsis fails if Signed in as Ana or Signed in as Roger is not whole inside the window at the phone width. The task's callers search covered only RequesterPortal.tsx and missed this rule in the file the task itself edits. Name the media rule in the task: Signed in as must show at the phone width (and still leave room for the name and Exit requester view), and add `@media (max-width: 640px)` to its searched part.
- task:general-drops-name-and-company: it names proof.requester-view-names-northwind-and-no-other, but that proof only reads the requester view and never opens Settings › General, so nothing proves General no longer draws Workspace name and Company (legal-intake-settings.k.who-edits-the-company). Drop the claim, and note in the notes for the person that this row has no proof of its own; adding one is write-proofs' work, not this plan's.

## 4. Skill problems
- plan-tasks, size checker: the `callers:` part asks who calls a class name from other files, but not for media or state rules on the same class in the stylesheet the task edits, so a hiding rule like `display: none` under a media query is missed; smallest fix: the planner card asks, for a CSS task, to search the edited stylesheet for every rule on the classes it names, including under @media.
