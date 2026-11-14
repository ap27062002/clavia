---
id: dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it
kind: decision
title: The company name is set once per environment by the team, and no screen edits it for now
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The company name is set once per environment by the team, and no screen edits it for now

## 1. Question
On 2026-11-03 the PM said the company name is edited in Settings › General by legal admins, as a later step that does not block v1. For LB-629 the company name comes from the intake settings row, set once per environment by the team, and General no longer shows a company field (it never saved one). Does that hold for now, with an editor in Settings › General left as a later feature of its own?

## 2. Choice

```decision
id: dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it
slice: slice.lb-629-company-name
question: Is the company name set once per environment by the team with no screen editing it now, or does Settings › General keep a company field legal admins can edit?
options: [yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own; keep a company field in Settings › General now, editable by legal admins and saved to the intake settings row]
chosen: yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own
reason: the person's answer: pm:answers.md "I do not want to expose it in settings"; each environment carries its own name on its own row
door: two-way
decided_by: person: Harshal Kotti, 2026-11-14
date: 2026-11-14
answers: [q.legal-intake-settings-company-editor]
cases: [legal-intake-settings.k.who-edits-the-company, hp.who-edits-the-company-name]
changes: []
keeps_today: legal-intake-settings.f.company already says each environment sets it once on its own row and no screen edits it, and feat.settings-intake.scope.workspace-and-members already says General shows no company; no rule or field changes
row_answer: keep
reference: pm:answers.md "I do not want to expose it in settings. And I will remove it from settings since it will be hard coded per environment."
reference_option: yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own
door_tests:
- stored data: no, the company stays in the same `company` column of the same row; nothing new is stored, and adding an editor later needs no data move because it writes the same column
- people part way: no, nobody is inside a run, wait or queue that holds the name
- deletes data: no, General's company field never saved anything, so removing it erases nothing
- sends to real people: no, no email, message or outside call leaves the app
- money: no, nothing is charged
- law or privacy: no, the company name is the workspace's own business name, not personal data
- permissions: no, no role loses a right the book gives: no screen edited the company before this change either, since General's field never saved
may_change_if: the PM asks for an editor in Settings › General; that is a later feature of its own, as the PM's 2026-11-03 answer foresaw
```

## 3. Why
Harshal Kotti answered in chat on 2026-11-14, for Atlas LB-629: pm:answers.md "yes: set once per environment by the team, no screen edits it now". His answer takes over, for now, from the PM's 2026-11-03 answer that legal admins would later edit the name in Settings › General.

### 1. Restate the case
The team sets "Acme Corp" once on QA's `default` intake settings row S1. Ana, a legal admin, opens Settings › General and finds no company field to change. Rows and hard parts: legal-intake-settings.k.who-edits-the-company, hp.who-edits-the-company-name.

### 2. Who is hurt, and how many
Legal admins who would want to rename the company: unknown, count on the tenant; they ask the team instead. There is one settings row per environment (legal-intake-settings.r.one-row-keyed-default).

### 3. What the reference product does
The PM team is the reference. pm:answers.md "I do not want to expose it in settings. And I will remove it from settings since it will be hard coded per environment." The earlier answer, pm:answers.md "Settings › General, editable by legal admins", was given as a later step; the new answer says that later step is a feature of its own, not part of LB-629.

### 4. What our code does today
legal-intake-settings.f.company holds the name; fe:data/intakeRecords.ts "export function useCompanyName(): string {" reads it, and Settings › General draws only the email domain, mailbox, time zone and working days (GeneralPage.tsx as it was that day; Atlas LB-780 took that page out, and the Settings modal's General tab now draws a Company name box that saves nothing, screen.settings.general-company-name).

### 5. Options
1. Set once per environment by the team, no screen edits it now; an editor in General is a later feature (the person's pick).
2. Keep a company field in Settings › General now, editable by legal admins and saved to the row.

### 6. Cost to people part way through
None: the name is read fresh on each open, and nothing waits on it.

### 7. Data shape and undo
Both options use the same `company` column. Adding an editor later is a screen change with no data move, so this is a two-way door.

### 8. Law and privacy
n/a: the company name is the workspace's business name, not personal data; nothing is sent to people, so CAN-SPAM and GDPR do not apply here.

### 9. Pick and why
Option 1, the person's answer: each environment carries its own name, and a field that never saved is worse than none. Pre-mortem: a customer renames itself and no admin can change the name. Guard: the team edits the row per environment, and may_change_if points to the later editor feature.

### 10. Proof that it works
Given the `default` intake settings row on QA holds company "Acme Corp"
When Ana, a legal admin, opens Settings › General
Then General shows no company or workspace name field, and the requester view of any request shows "Acme Corp" beside the quill
