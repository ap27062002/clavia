---
slice: slice.lb-629-company-name
kind: questions
made_by: make-decisions
date: 2026-11-14
skill_version: git:a264ba28 files:829bc25f
---

# Questions for the person: slice.lb-629-company-name

One one-way question (privacy). Harshal Kotti answered it in chat on 2026-11-14; its decision is dec.2026-11-14.the-requester-view-reads-the-whole-settings-row.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.intake-requester-view-company-read | feat.intake-requester-view.k.company-read-sends-the-whole-row | a narrow gated read that answers only the company name | wait |

## q.intake-requester-view-company-read

```question
id: q.intake-requester-view-company-read
slice: slice.lb-629-company-name
cases: [feat.intake-requester-view.k.company-read-sends-the-whole-row, hp.requester-view-reads-the-whole-settings-row]
ask: LB-629 makes the requester view show the company name from the intake settings row. The app's data layer can only read a whole row, never one column, so every requester and stakeholder who opens their request now receives the whole settings row in their browser, to show one name. Every signed-in person may already read that row, so this does not widen who may read it, but it does send it to every requester on every open. Should the requester view read the row this way, or should the name come from a narrow read that answers only the company?
options: [a narrow gated read that answers only the company name, so the requester's browser never gets the rest of the settings row; the requester view reads the whole settings row as built, because everyone may already read it; the requester view shows no company name, only the quill, until a narrow read exists]
recommended: a narrow gated read that answers only the company name, so the requester's browser never gets the rest of the settings row
default_if_no_answer: wait
reference: pm:answers.md "the requester view reads the whole settings row as built, because everyone may already read it"
reference_option: the requester view reads the whole settings row as built, because everyone may already read it
differs_from_reference: the recommendation was written before the person answered, to keep the requester's browser from getting the rest of the row; the person's answer is the reference and was chosen (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row)
door: one-way
door_tests:
- stored data: no, nothing new is stored and the row's shape does not change
- people part way: no, the name is read fresh on each open
- deletes data: no, nothing is removed
- sends to real people: no, no email, message or outside call leaves the app; the row goes only to the signed-in person's own browser
- money: no, nothing is charged
- law or privacy: yes, the whole row, with role ids, the mailbox, the signing setup and routing rules that name members, is sent to every requester's browser (data minimisation)
- permissions: no, every signed-in person may already read the row
blocks: [feat.intake-requester-view.k.company-read-sends-the-whole-row]
who: Harshal Kotti, for Atlas LB-629
batch: 1
status: answered
answer: the requester view reads the whole settings row as built, because everyone may already read it (Harshal Kotti, in chat, 2026-11-14; dec.2026-11-14.the-requester-view-reads-the-whole-settings-row)
```

### 1. Restate the case
Riya, a requester, opens RQ-1801 in the requester view. To draw the company name beside the quill the view reads the whole `default` settings row S1, so her browser gets the role ids, mailbox, signing setup and routing rules too.

### 2. Who is hurt, and how many
Every requester and stakeholder who opens a request in the requester view: unknown, count on the tenant. Nobody gains a read right they lacked.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "the requester view reads the whole settings row as built, because everyone may already read it".

### 4. What our code does today
fe:data/intakeRecords.ts "filter: { operator: 'EQUAL', value: 'default' }" reads the whole row; feat.intake-requester-view.scope.branding is the book target.

### 5. Options
1. A narrow gated read of the company only. 2. Read the whole row as built. 3. No name until a narrow read exists.

### 6. Cost to people part way through
None: the name is read on each open, and nothing is held for a person part way through.

### 7. Data shape and undo
Nothing new is stored under any option; a later move to a narrow read is a code change with no data move.

### 8. Law and privacy
GDPR Art. 5(1)(c), data minimisation: the whole row is more than the view needs. Who may read the row does not widen.

### 9. Pick and why
Recommended was the narrow read. The person picked the whole row as built: everyone may already read it, and later work needs the complete settings. Pre-mortem: a column a requester must not see is added to the row. Guard: check new columns against the requester view.

### 10. Proof that it works
Given the `default` intake settings row holds company "Acme Corp", and Riya is a requester on RQ-1801
When Riya opens RQ-1801 in the requester view
Then the header shows "Acme Corp" beside the quill, and the page made one read of the `default` settings row and no other settings read
