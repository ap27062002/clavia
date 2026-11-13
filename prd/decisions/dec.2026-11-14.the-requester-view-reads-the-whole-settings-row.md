---
id: dec.2026-11-14.the-requester-view-reads-the-whole-settings-row
kind: decision
title: The requester view reads the whole intake settings row to show the company name
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# The requester view reads the whole intake settings row to show the company name

## 1. Question
For LB-629 the header of a requester's page takes its company from the `default` settings row. The app's data layer can only read a whole row, never one column, so every requester and stakeholder who opens their request now receives the whole settings row in their browser, to show one name. Every signed-in person may already read that row. Should the requester view read the row this way, or should the name come from a narrow read that answers only the company?

## 2. Choice

```decision
id: dec.2026-11-14.the-requester-view-reads-the-whole-settings-row
slice: slice.lb-629-company-name
question: Should the requester view read the whole intake settings row to show the company name, or should the name come from a narrow read that answers only the company?
options: [a narrow gated read that answers only the company name, so the requester's browser never gets the rest of the settings row; the requester view reads the whole settings row as built, because everyone may already read it; the requester view shows no company name, only the quill, until a narrow read exists]
chosen: the requester view reads the whole settings row as built, because everyone may already read it
reason: the person's answer: pm:answers.md "the requester view reads the whole settings row as built, because everyone may already read it"; later work will need the complete settings, and who may read the row does not widen
door: one-way
decided_by: person: Harshal Kotti, 2026-11-14
date: 2026-11-14
answers: [q.intake-requester-view-company-read]
cases: [feat.intake-requester-view.k.company-read-sends-the-whole-row, hp.requester-view-reads-the-whole-settings-row]
changes: [legal-intake-settings.f.company]
row_answer: keep
reference: pm:answers.md "the requester view reads the whole settings row as built, because everyone may already read it"
reference_option: the requester view reads the whole settings row as built, because everyone may already read it
door_tests:
- stored data: no, nothing new is stored and the row's shape does not change; the view only reads it
- people part way: no, the name is read fresh on each open and nobody is inside a run, wait or queue that holds it
- deletes data: no, nothing is removed
- sends to real people: no, no email, message or outside call leaves the app; the row goes only to the signed-in person's own browser
- money: no, nothing is charged
- law or privacy: yes, the whole row, with the legal access role ids, the mailbox, the signing setup and routing rules that name members, is now sent to every requester's and stakeholder's browser on each open, which is a privacy call (data minimisation)
- permissions: no, who may read the row does not change: every signed-in person may already read it
may_change_if: the row comes to hold something a requester must not see, or a narrow gated read for the company name is built; then the requester view moves to it
```

## 3. Why
Harshal Kotti answered in chat on 2026-11-14, for Atlas LB-629: pm:answers.md "The whole row for now: later work will need to read the complete settings". The question was a one-way door (privacy), so it waited for him; this page records his pick.

### 1. Restate the case
Riya, a requester, opens her request RQ-1801 in the requester view. To draw "Acme Corp" beside the quill, the view reads the intake settings row keyed `default`. The data layer reads whole rows, so Riya's browser gets the full row S1: the company, the legal access role ids, the Outlook mailbox, the signing setup and the routing rules. Rows and hard parts: feat.intake-requester-view.k.company-read-sends-the-whole-row, hp.requester-view-reads-the-whole-settings-row.

### 2. Who is hurt, and how many
Every requester and stakeholder who opens a request in the requester view gets the row on each open: unknown, count on the tenant (one read per open). There is one settings row per environment (legal-intake-settings.r.one-row-keyed-default). Nobody gains a right they lacked: the row was already readable by every signed-in person.

### 3. What the reference product does
The PM team is the reference. The person's answer: pm:answers.md "the requester view reads the whole settings row as built, because everyone may already read it". It names the reason too: pm:answers.md "later work will need to read the complete settings".

### 4. What our code does today
fe:data/intakeRecords.ts "filter: { operator: 'EQUAL', value: 'default' }" is the storage read of the whole row; useCompanyName takes the company from it (fe:data/intakeRecords.ts "export function useCompanyName(): string {"). Book target: feat.intake-requester-view.scope.branding.

### 5. Options
1. A narrow gated read that answers only the company name: the requester's browser never gets the rest of the row; a new backend read is needed.
2. The requester view reads the whole row as built: no new backend; every requester's browser gets the whole row.
3. No company name in the requester view, only the quill, until a narrow read exists.

### 6. Cost to people part way through
None under any option: the name is read on each open and nothing is held for a person part way through. A requester view open when the read changes shows the new way on its next open.

### 7. Data shape and undo
No option stores anything new. Moving later to a narrow read is a code change with no data move, so it can be undone. What was already sent to browsers cannot be called back, but it was readable by the same people anyway.

### 8. Law and privacy
GDPR Art. 5(1)(c), data minimisation: sending the whole row to show one name sends more than the view needs. The row names role ids and members inside routing rules; no new person can read it, since every signed-in person may already read the row. The person weighed this and chose the whole row for now. CAN-SPAM: n/a, nothing is sent to anyone outside the app.

### 9. Pick and why
Option 2, the person's answer: everyone may already read the row, and later work will need the complete settings. Pre-mortem: three months on, a column holding something a requester must not see is added to the row, and every requester's browser gets it. Guard: may_change_if names this, and a new column on legal_intake_settings must be checked against the requester view before it ships.

### 10. Proof that it works
Given the `default` intake settings row holds company "Acme Corp", and Riya is a requester on RQ-1801
When Riya opens RQ-1801 in the requester view
Then the header shows "Acme Corp" beside the quill, and the page made one read of the `default` settings row and no other settings read
