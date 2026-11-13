---
slice: slice.lb-629-company-name
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent, 2026-11-14; wrote no decision and no question of this slice)
judged: 1967df062a4b185a1cb2b0704ebf0fe274061273e5c408d04e62c4586970ed61
---

# Decision review, round 1: slice.lb-629-company-name

Both picks were made by a person, Harshal Kotti, in chat on 2026-11-14 (prd-work/pm/answers.md rows q.intake-requester-view-company-read and q.legal-intake-settings-company-editor). This review checks that the outcomes are written and quoted right and that no door was judged wrong; it does not change a pick.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 10 |
| two-way doors re-tested | 1 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it | no: both options use the same company column on the one intake settings row; no new shape and no data move | no: the name is read fresh on each open and nothing queues or waits on it | no: the General field never saved a value, so taking it away erases nothing | no: nothing leaves the app; the name only shows on screen | no: no price, plan or payment touched | no: a business name, not personal data; no send so no CAN-SPAM or GDPR duty | no: today no screen edits the company (the field never saved), so no right is taken away; legal admins never had a working edit, and the later editor is its own feature |

Blind row written before the maker's door_tests were opened. Compared after: the maker's 7 answers on dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it are all `no`, the same as the blind row; no `wrong-door`. On permissions I checked the book today: the only rule that gave legal admins an editor, legal-request.r.the-company-name-comes-from-settings-general, is `status: removed` (withdrawn by the PM on 2026-11-11), and legal-intake-settings.f.company already says "no screen edits it", so no right is taken away.

The one-way decision dec.2026-11-14.the-requester-view-reads-the-whole-settings-row (and its question in questions.md) was re-tested too: law or privacy `yes` is right (the row carries `whoMayAsk`, marked personal, and the `design` part names members inside routing rules; backend/entities/ENTITY_TYPE/legal_intake_settings_2.json "Who counts as legal on this tenant" holds the legal role ids); permissions `no` is right (who may read the row does not change). It is `decided_by: person: Harshal Kotti, 2026-11-14`, so D8 is met.

### What I checked
- Quotes, all found in prd-work/pm/answers.md with 20 lines around them: "I do not want to expose it in settings" and the full sentence "I do not want to expose it in settings. And I will remove it from settings since it will be hard coded per environment." (row q.legal-intake-settings-company-editor); "yes: set once per environment by the team, no screen edits it now" (same row); "Settings › General, editable by legal admins" (row q.legal-request-signing-company-name, 2026-11-03, Apoorva Ankit, quoted as the earlier answer, fair use); "the requester view reads the whole settings row as built, because everyone may already read it", "later work will need to read the complete settings" and "The whole row for now: later work will need to read the complete settings" (row q.intake-requester-view-company-read). Each says what step 3 says it says.
- Code quotes: fe:data/intakeRecords.ts "export function useCompanyName(): string {" (line 2757, it calls useIntakeSettings), fe:data/intakeRecords.ts "filter: { operator: 'EQUAL', value: 'default' }" (line 2743, a storage read with no field list, limit 1), fe:clavia/settings/GeneralPage.tsx "['domain', 'Email domain'," (line 9).
- keeps_today of both pages: legal-intake-settings.f.company ("Each environment sets it once on its own row, and no screen edits it"), feat.settings-intake.scope.workspace-and-members ("Since Atlas LB-629 General shows no workspace name and no company") and feat.intake-requester-view.scope.branding ("read from the intake settings row") all hold that text in the book now, so `changes: []` is right for both picks.
- No outcome claims the reference is silent; the PM answers are the reference (alias pm), so no silent claim to grep.
- Options: the company decision leaves out "typed per envelope in the Send dialog" (an option of q.legal-request-signing-company-name); it no longer matters, since the envelope is sent from DocuSign under the account's own name (legal-request.r.the-send-hands-the-documents-to-docusign). The requester decision lists all three options the question had.
- People part way: an admin with an old General tab open still sees the old field until reload; it never saved, so nothing is lost. A requester view open when the read changes picks up the new way on next open (step 6 says so). Neither matters.
- Law: the company name is a business name, not personal data, so n/a is right for the company decision. The requester decision names GDPR Art. 5(1)(c) data minimisation, which fits; no send leaves the app, so CAN-SPAM n/a is right.
- Proofs: both can be run on QA as written. The company proof fails if a company field is kept in General (option 2). The requester proof fails if the name is missing (option 3) or comes from a narrow read rather than a read of the `default` row (option 1).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.the-requester-view-reads-the-whole-settings-row | pick-lands-nowhere | step 9 promises a guard: "a new column on legal_intake_settings must be checked against the requester view before it ships" (also questions.md step 9 "check new columns against the requester view"). grep of prd/ and the slice finds it only on the decision page itself; no rule, field note, row or task of the book holds it, and prd/part-9-settings/legal-intake-settings/00-about.md (the page a person adding a column reads) says nothing of the requester view getting the whole row. The pick itself lands (changes: [] with a true keeps_today); only the promised check does not. Smallest fix: write the check where a column is added, e.g. a line on legal-intake-settings (fields or keep section) or a slice row/task, and name it from the decision | yes | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it failed. The likely reason: a customer renames itself, no admin can change the name, and the team forgets to edit that environment's row, so the requester view shows the old name. Guarded: yes; the team edits the row per environment (legal-intake-settings.f.company), and may_change_if points to the later editor feature.
- It is 3 months later and dec.2026-11-14.the-requester-view-reads-the-whole-settings-row failed. The likely reason: someone adds a column to legal_intake_settings that a requester must not see (or fills `whoMayAsk` with names), and every requester's browser now gets it on each open. Guarded: no; the guard is only written on the decision page (rv1.01).
- It is 3 months later and q.intake-requester-view-company-read (questions.md) failed. The likely reason: its `recommended` (the narrow read) is read as the pick by a later step. Guarded: yes; `status: answered`, the `answer:` and `differs_from_reference` name the person's pick and the decision page.
