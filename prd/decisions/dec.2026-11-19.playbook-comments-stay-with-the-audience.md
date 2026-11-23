---
id: dec.2026-11-19.playbook-comments-stay-with-the-audience
kind: decision
title: Anyone who can see a playbook may comment on it, on either side; the switch adds no side check to comments
status: agreed
skill_version: git:746d10f0 files:882d9a07
---

# Anyone who can see a playbook may comment on it, on either side; the switch adds no side check to comments

## 1. Question
Legal Playbook | Comments lets the owner and anyone the live playbook's audience takes in read and write comments, with no side check, so a Non-Legal person in a workspace-published playbook's audience can comment (o.05). Who may read and write comments on a playbook?

## 2. Choice

```decision
id: dec.2026-11-19.playbook-comments-stay-with-the-audience
slice: slice.legal-request-side-and-level-access
question: Who may read and write comments on a playbook, now that every other gate reads the side role?
options: [only the Legal side (the Legal access role) among the people who can see the playbook; anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments]
chosen: anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments
reason: Apoorva Ankit already chose this on 2026-11-02 over the option "only the Legal team comments" (dec.2026-11-02.playbook-comments-follow-chargepoint, pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat"), and dec.2026-11-19.side-and-level-roles-given-by-six-teams changes how a side is read, not what each kind of person may do
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-02
date: 2026-11-19
answers: [q.obj-lb-playbook-who-may-comment-on-a-playbook]
cases: [obj-lb-playbook.set-audience.k.playbook-comments-have-no-side-check, hp.server-actions-with-no-side-check]
changes: []
keeps_today: the person's 2026-11-02 rule stands and this slice adds no side check; whether the comments automation's owner-and-live-audience test lets in every person obj-lb-playbook.c.may-see names (editors, chat shares, a Legal Admin) is that rule's own gap, not changed here
row_answer: keep
reference: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat"
reference_option: anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments
door_tests:
- stored data: no, nothing new is stored
- people part way: no, the same people comment before and after the switch
- deletes data: no, nothing is removed
- sends to real people: no, comments send nothing
- money: no, nothing is charged
- law or privacy: no, a comment is read only by people who can already see the playbook
- permissions: yes, who may comment is a permission; it was decided by Apoorva Ankit on 2026-11-02
may_change_if: the firm wants playbook review limited to the Legal side (the may_change_if of dec.2026-11-02.playbook-comments-follow-chargepoint)
```

## 3. Why
Not a new choice. The person decided it on 2026-11-02; today.md o.05 found the code does what that decision says, and this slice's change does not reach it.

### 1. Restate the case
Nora, on the Non-Legal side, is in the audience of the live NDA playbook P1, published to the workspace. She opens P1 and leaves a comment on clause 3. Row: obj-lb-playbook.set-audience.k.playbook-comments-have-no-side-check. Hard part: hp.server-actions-with-no-side-check.

### 2. Who is hurt, and how many
Non-Legal people in a live playbook's audience: unknown: count on the tenant. No one loses anything under either option except Nora under option 1.

### 3. What the reference product does
The PM team is the reference: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat". The 2026-11-02 decision read ChargePoint's code: anyone who can open the artifact comments.

### 4. What our code does today
Legal Playbook | Comments v3 lets the owner, and anyone a live playbook's audience takes in, read and write: be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_19.json "boolean visible = str(p.status) == 'live' &&" (today.md t.97).

### 5. Options
1. Only the Legal side comments.
2. Anyone who can see the playbook comments, on either side, as the 2026-11-02 decision chose; the switch adds no side check.

### 6. Cost to people part way through
Under 2 nobody changes. Under 1, Nora's existing threads stay but she can no longer read or answer them after the switch.

### 7. Data shape and undo
Nothing is stored under either option. The gate could be added later.

### 8. Law and privacy
n/a: a comment is read only by people who can already see the playbook; no personal data moves.

### 9. Pick and why
Option 2, the person's 2026-11-02 choice; this slice does not narrow or widen who can see a playbook. Pre-mortem: a Non-Legal reader posts a view in a thread lawyers treat as legal-only. Guard: the may_change_if line; the PM can narrow it later.

### 10. Proof that it works
Given Nora, holding the Non-Legal access role, who can see the live playbook P1 through its audience
When she adds a comment on clause 3 after the switch
Then the comment is saved and shown to the owner, exactly as it was before the switch, and no side check refuses her
