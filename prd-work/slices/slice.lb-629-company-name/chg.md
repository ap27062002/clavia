---
id: chg.2026-11-14.lb-629-company-name
kind: change
title: The company name comes from the intake settings row, set per environment (LB-629)
slice: slice.lb-629-company-name
status: open
skill_version: git:a264ba28 files:829bc25f
---

# The company name comes from the intake settings row, set per environment (LB-629)

## 1. Why
LB-629: the requester view showed "Lumen Legal" written into the screen in every environment. The book change
chg.2026-11-14.lb-629-company-name is already in the book; this slice builds it. The fix touches app/src only:
`useCompanyName` reads the intake settings row's company, the requester view's header shows it, and Settings › General
drops the seeded workspace name and company. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-requester-view-names-the-company | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it; why: rule-differs:feat.intake-requester-view.scope.branding.hard-coded-name, t.02 |
| feat.intake-requester-view.scope.branding | changed | part-4-requests/feature-intake-requester-view.md | target text kept; the code must follow it; why: rule-differs:feat.intake-requester-view.scope.branding.hard-coded-name, t.02 |
| legal-intake-settings.f.company | changed | part-9-settings/legal-intake-settings/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-intake-settings.f.company.general-page-seed, t.01; decided: dec.2026-11-14.the-requester-view-reads-the-whole-settings-row: the requester view reads the whole settings row as built, because everyone may already read it |
| feat.settings-intake.scope.workspace-and-members | changed | part-9-settings/feature-settings-intake.md | target text kept; the code must follow it; why: rule-differs:legal-intake-settings.f.company.general-page-seed, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-629-company-name
why: LB-629, the company name from the tenant's own stored row, not written into a screen
decisions: [dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it, dec.2026-11-14.the-requester-view-reads-the-whole-settings-row]
added: []
changed: [legal-request.r.the-requester-view-names-the-company, feat.intake-requester-view.scope.branding, legal-intake-settings.f.company, feat.settings-intake.scope.workspace-and-members]
removed: []
```

### part-4-requests/feature-intake-requester-view.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-requester-view.scope.branding | in | the company name at the top left of the page, beside the quill, read from the intake settings row (legal-intake-settings.f.company); with no name stored, or while the read runs, the quill stands alone | the page carried "Lumen Legal" written into the screen, so every environment showed the same made-up name (Atlas LB-629). The name is set once per environment on that row and no screen edits it (q.intake-requester-view-company-name). The customer's own look stays out | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" · fe:data/intakeRecords.ts "export function useCompanyName(): string {" |

### part-9-settings/legal-intake-settings/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.f.company | company name | `company` | text | no | no | n/a: not an id | the workspace's own company name, and the one home of it in the app. Each environment sets it once on its own row, and no screen edits it (q.intake-requester-view-company-name). The requester view shows it at its top left (feat.intake-requester-view.scope.branding), and `Legal Intake \| DocuSign actions` names our side by it. Until Atlas LB-629 the requester view showed "Lumen Legal" written into the screen instead. Since then every requester's and stakeholder's browser receives this whole row on each open (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row), so a column added to the row is checked against the requester view before it ships, and moves to a narrow read if a requester must not see it | be:entities/ENTITY_TYPE/legal_intake_settings_2.json "company" · fe:data/intakeRecords.ts "export function useCompanyName(): string {" · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" |

### part-9-settings/feature-settings-intake.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.settings-intake.scope.workspace-and-members | out | the General and Members screens: the workspace's email domain, mailbox, timezone and working days, and the people in legal with their roles | out of scope this run: both read a seed compiled into the browser rather than any stored record, so there is no stored thing behind either, and obj-lb-workspace and obj-lb-member are both not-written rows. Since Atlas LB-629 General shows no workspace name and no company: the company name lives on legal-intake-settings.f.company, set per environment, and no screen edits it (q.intake-requester-view-company-name) | fe:clavia/settings/GeneralPage.tsx "const [ws, setWs] = useState(WORKSPACE_DEFAULT)" |

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.the-requester-view-names-the-company · The requester view names the company stored for its environment, and no other
**Where** the intake settings row holds a company name, **the system shall** show it at the top left of the requester view beside the quill; **if** that row holds no name, or its read has not answered or has failed, **then the system shall** show the quill alone, with no name written into the screen; a name too long for the bar ends in an ellipsis on one line, and Exit requester view stays whole and in view, as does the signed-in person where the bar shows it (wider than 640 pixels). No other screen shows or edits a company name of its own: Settings › General has no Workspace name and no Company field (dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it).
