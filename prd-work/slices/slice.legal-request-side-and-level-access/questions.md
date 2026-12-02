---
slice: slice.legal-request-side-and-level-access
kind: questions
made_by: make-decisions
date: 2026-11-20
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.legal-request-side-and-level-access

Three questions are open. One is new and two come from the book. They block 1 row of this slice, a Word add-in analysis with no side check, plus the book's own Review and playbook rules. None of them changes the six-team model. While nobody answers, the slice builds the model everywhere else and builds nothing for these three: the Word analysis gets no new gate and no promise either way, the Review save stays as the book has it, and a Junior keeps what the book gives today. Each waits for its answer.

Already answered, not asked again:
- q.legal-request-side-and-level-switch-order (the switch order): it restates, and adds nothing to, Harshal Kotti's dec.2026-11-19.side-and-level-roles-given-by-six-teams (no fallback; nobody loses access part way) and is written in dec.2026-11-19.side-and-level-switch-order.
- q.obj-lb-playbook-who-may-comment-on-a-playbook (o.05): Apoorva Ankit chose on 2026-11-02 that anyone who can see a playbook comments (dec.2026-11-02.playbook-comments-follow-chargepoint), written in dec.2026-11-19.playbook-comments-stay-with-the-audience.
- q.obj-lb-request-embedded-people-kept-for-ever (the history rows): answered by dec.2026-10-29.kept-for-ever-and-only-free-text-masked.

Out of this slice, not asked here:
- Moving people into the six teams. This covers today's old Legal and Non Legal team members, people who hold the chat share Admin role or Admin_Clavia directly, and anyone defined as Legal two ways. It is tenant work: out of slice slice.legal-request-place-people-in-six-teams.
- Whether the Admin level role keeps the platform builder rights. This is finding F-2026-11-19-610201: out of slice slice.legal-request-admin-level-builder-rights.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-who-may-run-a-word-analysis | legal-document.run-playbook.k.word-add-in-analysis-has-no-side-check | only the Legal side (the Legal access role, at any level), like legal-document.run-playbook.r.only-legal-runs for the request document | wait |
| 1 | q.obj-lb-contract-review-clause-where-redline-work-is-saved | obj-lb-document-version.finish-review~obj-lb-document-version.l.document | keep the working state on one record per review, one history row per decision, and a new document version on Finish review | wait |
| 1 | q.obj-lb-playbook-whether-a-junior-matches-a-senior | obj-lb-playbook.c.may-create | yes, a Junior matches a Senior exactly, as the book already has it | wait |

## q.legal-document-who-may-run-a-word-analysis

```question
id: q.legal-document-who-may-run-a-word-analysis
slice: slice.legal-request-side-and-level-access
cases: [legal-document.run-playbook.k.word-add-in-analysis-has-no-side-check, hp.server-actions-with-no-side-check]
ask: A playbook analysis started from the Word add-in (review.analyse_document with source word, the default) checks no side, level or role today, so anyone signed in gets a contract row and review clauses written. A run on a request's document is the Legal side's only (legal-document.run-playbook.r.only-legal-runs). Who may run a playbook analysis from the Word add-in?
options: [only the Legal side (the Legal access role, at any level), like legal-document.run-playbook.r.only-legal-runs for the request document; anyone signed in, as today]
recommended: only the Legal side (the Legal access role, at any level), like legal-document.run-playbook.r.only-legal-runs for the request document
default_if_no_answer: wait
reference: silent: who may run a playbook analysis from the Word add-in, and whether a Non-Legal person may
searched: [Word add-in analysis, analyse_document, run a playbook, who may run, Non-Legal]
read:
- pm:request-2026-11-10-doc-playbook-ask.md
- pm:request-2026-11-16-addin-download.md
- pm:request-2026-11-02-who-may-change-a-request.md
- pm:request-2026-11-19-side-and-level-access.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the same contract and review-clause rows are written for whoever may run it
- people part way: no, a run is one call and nobody is inside one when the gate changes
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a run writes a contract's clauses and names into rows the Legal side reads
- permissions: yes, it decides who may run an analysis; the recommended option takes it away from Non-Legal people
blocks: [legal-document.run-playbook.k.word-add-in-analysis-has-no-side-check]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Priya holds the Non-Legal access role. She opens a counterparty's NDA in Word, opens the Clavia add-in and runs the NDA playbook on it. Row: legal-document.run-playbook.k.word-add-in-analysis-has-no-side-check. Hard part: hp.server-actions-with-no-side-check.

### 2. Who is hurt, and how many
Every Non-Legal person who has the add-in. The count is unknown: count on the tenant. Under the recommended option they lose a run they have today.

### 3. What the reference product does
silent. The PM's words cover running a playbook on a request's document, which is the Legal side's only. No PM page says who may run one from Word. The pages read are listed under `read:`.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json "if (src.isEmpty()) src = 'word'". With no source, or source word, the code checks no role. Only a run with source request is gated (today.md t.84, t.85).

### 5. Options
1. Only the Legal side runs it, the same as on a request's document.
2. Anyone signed in runs it, as today.

### 6. Cost to people part way through
None. A run is one call, so nobody is inside one when the gate changes. Priya's earlier runs stay.

### 7. Data shape and undo
Nothing new is stored under either option. The check can be removed again.

### 8. Law and privacy
The analysis stores the contract's clauses on rows the Legal side reads. GDPR Art. 5(1)(c), data minimisation: under option 2 a Non-Legal person can make those rows for any document.

### 9. Pick and why
Recommended: option 1, so that the same rule holds on both ways in. Pre-mortem: a sales lead uses the add-in to check NDAs before sending them, and is now refused. Guard: the refusal says only the Legal side runs a playbook.

### 10. Proof that it works
Given Priya, holding the Non-Legal access role, with an NDA open in Word
When she runs the NDA playbook from the add-in
Then the run is refused with a reason, and no contract row or review clause is written

## q.obj-lb-contract-review-clause-where-redline-work-is-saved

```question
id: q.obj-lb-contract-review-clause-where-redline-work-is-saved
slice: slice.legal-request-side-and-level-access
cases: [obj-lb-document-version.finish-review~obj-lb-document-version.l.document]
ask: This is the book's own open question, carried here because a row of this slice waits on it. Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? This slice changes only who may press Finish review (the Legal access side role). It does not change where the work is saved.
options: [keep the working state on one record per review (each clause's current text, its open suggestions and its original), write one history row per accept, reject and edit, and on Finish review save a NEW document version with the reviewed text, as text only until the Doc API can make the .docx from it, never overwriting an earlier version; overwrite the counterparty version's text in place as each change is decided, with no new version; keep the working state in the browser only, and save nothing until Finish review makes a new version]
recommended: keep the working state on one record per review (each clause's current text, its open suggestions and its original), write one history row per accept, reject and edit, and on Finish review save a NEW document version with the reviewed text, as text only until the Doc API can make the .docx from it, never overwriting an earlier version
default_if_no_answer: wait
reference: silent: where the web review keeps its working text, and whether Finish review makes a new version
searched: [redline, Finish review, working state, new version]
read:
- pm:request-2026-11-01-web-review-redline.md
- pm:request-2026-11-03-lb-319-document-menu.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, it picks a new record shape for the review's working state
- people part way: yes, reviews already started keep whatever the code saves today
- deletes data: yes, the in-place option overwrites the counterparty version's text
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people read the review
- permissions: no, this slice's gate is separate; who may finish is the Legal side
blocks: [obj-lb-document-version.finish-review~obj-lb-document-version.l.document]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana is on the Legal side. She accepts two suggestions on contract C1 on the web Review screen and presses Finish review. Row: obj-lb-document-version.finish-review~obj-lb-document-version.l.document.

### 2. Who is hurt, and how many
Every web review. The count is unknown: count on the tenant.

### 3. What the reference product does
silent on where the text is kept. pm:request-2026-11-01-web-review-redline.md asks for a history of decisions, but not for a storage shape.

### 4. What our code does today
obj-lb-document-version.finish-review.r.finish-saves-a-new-version, whose status waits on this question.

### 5. Options
The three in the block. The book recommends the first.

### 6. Cost to people part way through
Reviews already started keep what is saved today. Under options 1 and 3, an unfinished review keeps its earlier version.

### 7. Data shape and undo
Option 1 adds a working record per review. Option 2 overwrites text, which cannot be undone.

### 8. Law and privacy
n/a: the same Legal-side readers see the review under every option.

### 9. Pick and why
The book's recommendation, option 1. This slice does not pick it: it is the PM team's. Pre-mortem: a review overwritten in place loses the counterparty's text. Guard: no overwrite under option 1.

### 10. Proof that it works
Given Ana, on the Legal side, with two accepted suggestions on C1
When she presses Finish review
Then a new version of C1 holds the reviewed text, and the earlier version is unchanged

## q.obj-lb-playbook-whether-a-junior-matches-a-senior

```question
id: q.obj-lb-playbook-whether-a-junior-matches-a-senior
slice: slice.legal-request-side-and-level-access
cases: [hp.unconfirmed-level-splits]
ask: This is the book's own open question, carried here because a hard part of this slice names it. Now that a Junior and a Senior are two level roles, does a Legal Junior have exactly a Senior's rights over playbooks? That means: create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them.
options: [yes, a Junior matches a Senior exactly, as the book already has it; no, a Junior may create and edit but not publish, so a Senior or an Admin signs off what reviews use; no, a Junior may not create a playbook at all and only works on ones shared with them]
recommended: yes, a Junior matches a Senior exactly, as the book already has it
default_if_no_answer: wait
reference: silent: whether a Junior's playbook rights differ from a Senior's
searched: [Junior, Senior, playbook rights, level]
read:
- pm:request-2026-11-19-side-and-level-access.md
- pm:request-2026-11-11-lb-568-569-playbook-list.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
- pm:answers.md
reference_option: none
door: one-way
asked_by: person: Harshal Kotti, 2026-11-19
door_tests:
- stored data: no, nothing new is stored
- people part way: no, a Junior's playbooks stay theirs under every option
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, nothing personal moves
- permissions: no, the recommended option keeps the book's rule; another option would be a new ability, which dec.2026-11-19.side-and-level-roles-given-by-six-teams leaves to the PM team
blocks: [obj-lb-playbook.c.may-create]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: yes, a legal junior has exactly a legal senior's rights over playbooks: create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them (dec.2026-11-23.obj-lb-playbook-whether-a-junior-matches-a-senior)
```

### 1. Restate the case
Jo is in Legal Juniors and Ben is in Legal Seniors. Each creates and publishes a playbook. Hard part: hp.unconfirmed-level-splits.

### 2. Who is hurt, and how many
Every Legal Junior. On QA, the Legal Juniors team has 0 members today (today.md o.01).

### 3. What the reference product does
silent. On 2026-11-19 Harshal Kotti said both sides have junior, senior and admin. He did not say what each level may do with a playbook.

### 4. What our code does today
obj-lb-playbook.c.may-create: any Legal-side person, at any level.

### 5. Options
The three in the block.

### 6. Cost to people part way through
None under the recommended option. Under the others, a Junior's drafts stay theirs, but publish or create is refused.

### 7. Data shape and undo
Nothing is stored. Each option can be changed later.

### 8. Law and privacy
n/a: playbooks hold no personal data.

### 9. Pick and why
Keep the book, option 1, until the PM says otherwise. dec.2026-11-19.side-and-level-roles-given-by-six-teams leaves any new level ability to the PM team. Pre-mortem: a Junior publishes a playbook a Senior never checked. Guard: the PM can pick option 2.

### 10. Proof that it works
Given Jo in Legal Juniors
When Jo creates and publishes a playbook
Then both are allowed, as they are for a Senior

## q.legal-request-side-and-level-switch-order

```question
id: q.legal-request-side-and-level-switch-order
slice: slice.legal-request-side-and-level-access
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-intake-settings.save-company.k.legal-access-new-keys-before-the-switch, legal-intake-settings.save-company.k.people-in-the-old-teams-at-the-switch, hp.legal-access-new-keys-before-the-switch, hp.people-in-the-old-teams-at-the-switch, hp.admin-clavia-already-counts-as-legal, hp.screen-and-server-switch-apart, hp.sorting-steps-store-a-side-answer]
ask: When the gates switch from the old Legal team, the old Legal app role and the ids kept in code to the side and level roles read from legalAccess, in what order do the settings, the people and the code move, so that no one who uses the app today loses or gains a gate on the day (o.01, o.02)?
options: [fill each tenant's legalAccess with the five new keys first, have every gate read only those keys with no fallback, place every person who uses the app in exactly one of the six teams before the first gate that reads only the new keys is released on that tenant, and retire the old team, the old role and the old keys only after nothing reads them; release the code first and place people after; let the code read the new keys and fall back to the old team and keys until people are moved]
recommended: fill each tenant's legalAccess with the five new keys first, have every gate read only those keys with no fallback, place every person who uses the app in exactly one of the six teams before the first gate that reads only the new keys is released on that tenant, and retire the old team, the old role and the old keys only after nothing reads them
default_if_no_answer: wait
reference: silent: the order in which settings, people and code move when the gates switch
searched: [switch order, implemented everywhere, old Legal team, lose access]
read:
- pm:request-2026-11-19-side-and-level-access.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-11-03-word-comment-sync-speed.md
- pm:request-2026-11-14-word-tags-and-deal-team.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, each tenant's settings row gets five new keys in legalAccess
- people part way: yes, people who use the app today keep or lose gates depending on the order
- deletes data: no, the old team, role and keys stay until nothing reads them
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, who may read what is unchanged by the order
- permissions: yes, the gate each person passes moves to the side and level roles
blocks: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-intake-settings.save-company.k.legal-access-new-keys-before-the-switch, legal-intake-settings.save-company.k.people-in-the-old-teams-at-the-switch]
who: Harshal Kotti
batch: 1
status: answered
answer: fill each tenant's legalAccess with the five new keys first, have every gate read only those keys with no fallback, place every person who uses the app in exactly one of the six teams before the first gate that reads only the new keys is released on that tenant, and retire the old team, the old role and the old keys only after nothing reads them (dec.2026-11-19.side-and-level-switch-order). This restates the two rules Harshal Kotti decided on 2026-11-19 in dec.2026-11-19.side-and-level-roles-given-by-six-teams, no fallback (point 3) and nobody loses access part way (point 7), and adds nothing; which team each person joins, and when each team is filled, is left to slice.legal-request-place-people-in-six-teams
```

### 1. Restate the case
Bo is in the old Legal team on QA and holds no new role. The release R1 ships the first gate that reads only legalAccess's five new keys; screens and automations may ship as R1, R2 and later on different days (hp.screen-and-server-switch-apart). Rows: the step-kind rows (Open in Word, Open in Google, the Word comment origin and the Google comment origin) and the save-company rows for o.01 and o.02. Hard parts: hp.legal-access-new-keys-before-the-switch, hp.people-in-the-old-teams-at-the-switch, hp.admin-clavia-already-counts-as-legal, hp.screen-and-server-switch-apart, hp.sorting-steps-store-a-side-answer.

### 2. Who is hurt, and how many
On QA (read 2026-11-19, today.md o.01) the old Legal team has 15 people and the old Non Legal team 4, and the six new teams have none. Other tenants: unknown: count on the tenant.

### 3. What the reference product does
silent. The PM team is the reference; pm:request-2026-11-19-side-and-level-access.md asks for the model everywhere but says nothing about the order. The two rules the order must meet are Harshal Kotti's, in dec.2026-11-19.side-and-level-roles-given-by-six-teams.

### 4. What our code does today
Gates read the old Legal team id and ids kept in code, and fall back to them when legalAccess is empty: legal-intake-settings.f.legal-access, be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json "Read who counts as legal on this tenant" (today.md t.53, t.98).

### 5. Options
1. Keys first, gates read only the new keys, everyone placed before the first such gate ships on the tenant, the old ones retired after nothing reads them.
2. Release first, place people after.
3. Read the new keys and fall back to the old team and keys: forbidden by point 3.

### 6. Cost to people part way through
Under 1, before the first new gate ships Bo passes the old gates through the old team; once it ships he passes it through the team he was placed in. He keeps the gates of the level his placement gives: if he is a legal admin today and is placed in Legal Seniors, he loses assigning and the other legal-admin gates, which is why each placement is a person's call in slice.legal-request-place-people-in-six-teams. A Non-Legal Admin placed before the old gates are gone holds Admin_Clavia, which those old gates count as Legal (hp.admin-clavia-already-counts-as-legal); the placing slice must time that team so the gap is as short as the releases allow. A person with a Word file open keeps the session; the next open reads the new roles. Under 2, Bo fails every new gate until he is placed, and steps that store a side answer (hp.sorting-steps-store-a-side-answer) write wrong mentions and drop Viewers for good.

### 7. Data shape and undo
Each tenant's settings row holds five new keys beside the old ones; the old keys are dropped only after nothing reads them. Team placements can be undone. The settings write is the one stored change, so it is one-way for a shared tenant and recorded in its rollout ledger.

### 8. Law and privacy
n/a: the order changes when a gate switches, not who may read what; every visibility rule is kept by dec.2026-11-19.side-and-level-roles-given-by-six-teams.

### 9. Pick and why
Option 1, the two rules of the person's decision written as an order. Pre-mortem: 3 months later a lawyer on UAT cannot open the Repository because UAT's settings row never got the five keys before its first new gate shipped. Guard: an empty setting refuses with a reason, so the lockout shows at once, and the proof of hp.legal-access-new-keys-before-the-switch checks every gate refuses an empty setting rather than falling back.

### 10. Proof that it works
Given a tenant whose legalAccess holds the five new keys, Bo placed in Legal Seniors and still in the old Legal team, and the screens released with the new read while the automations still read the old team
When Bo opens a request and presses Open in Word
Then the screen offers Open in Word and the automation lets it through, and after the automations are released too, Bo still opens it

## q.obj-lb-playbook-who-may-comment-on-a-playbook

```question
id: q.obj-lb-playbook-who-may-comment-on-a-playbook
slice: slice.legal-request-side-and-level-access
cases: [obj-lb-playbook.set-audience.k.playbook-comments-have-no-side-check, hp.server-actions-with-no-side-check]
ask: Legal Playbook Comments lets the owner and anyone the live playbook's audience takes in read and write comments, with no side check, so a Non-Legal person in a workspace-published playbook's audience can comment (o.05). Who may read and write comments on a playbook?
options: [only the Legal side (the Legal access role) among the people who can see the playbook; anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments]
recommended: anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments
default_if_no_answer: wait
reference: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat"
reference_option: anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments
door: one-way
door_tests:
- stored data: no, nothing new is stored
- people part way: no, the same people comment before and after the switch
- deletes data: no, nothing is removed
- sends to real people: no, comments send nothing
- money: no, nothing is charged
- law or privacy: no, a comment is read only by people who can already see the playbook
- permissions: yes, who may comment is a permission
blocks: [obj-lb-playbook.set-audience.k.playbook-comments-have-no-side-check]
who: Apoorva Ankit
batch: 1
status: answered
answer: anyone who can see the playbook comments, on either side, as dec.2026-11-02.playbook-comments-follow-chargepoint chose, and the switch adds no side check to comments. Apoorva Ankit chose it on 2026-11-02 over "only the Legal team comments" (dec.2026-11-02.playbook-comments-follow-chargepoint); written for this slice in dec.2026-11-19.playbook-comments-stay-with-the-audience
```

### 1. Restate the case
Nora, on the Non-Legal side, is in the audience of the live NDA playbook P1, published to the workspace. She opens P1 and leaves a comment on clause 3. Row: obj-lb-playbook.set-audience.k.playbook-comments-have-no-side-check. Hard part: hp.server-actions-with-no-side-check.

### 2. Who is hurt, and how many
Non-Legal people in a live playbook's audience: unknown: count on the tenant. No one loses anything under either option except Nora under option 1.

### 3. What the reference product does
The PM team is the reference: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat". The 2026-11-02 decision read ChargePoint's code: anyone who can open the artifact comments.

### 4. What our code does today
Legal Playbook | Comments v3 lets the owner, and anyone a live playbook's audience takes in, read and write: be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json "boolean visible = str(p.status) == 'live' &&" (today.md t.97).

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
