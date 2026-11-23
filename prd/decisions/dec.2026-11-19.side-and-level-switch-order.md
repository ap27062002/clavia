---
id: dec.2026-11-19.side-and-level-switch-order
kind: decision
title: The new keys are filled and people are placed before the gates switch, so nobody loses access part way
status: agreed
skill_version: git:746d10f0 files:882d9a07
---

# The new keys are filled and people are placed before the gates switch, so nobody loses access part way

## 1. Question
When the gates switch from the old Legal team, the old Legal app role and the ids kept in code to the side and level roles read from the settings row's legalAccess, in what order do the settings, the people and the code move, so that no one who uses the app today loses or gains a gate on the day?

## 2. Choice

```decision
id: dec.2026-11-19.side-and-level-switch-order
slice: slice.legal-request-side-and-level-access
question: When the gates switch from the old Legal team, the old Legal app role and the ids kept in code to the side and level roles read from legalAccess, in what order do the settings, the people and the code move, so that no one who uses the app today loses or gains a gate on the day?
options: [fill each tenant's legalAccess with the five new keys first, have every gate read only those keys with no fallback, place every person who uses the app in exactly one of the six teams before the first gate that reads only the new keys is released on that tenant, and retire the old team, the old role and the old keys only after nothing reads them; release the code first and place people after; let the code read the new keys and fall back to the old team and keys until people are moved]
chosen: fill each tenant's legalAccess with the five new keys first, have every gate read only those keys with no fallback, place every person who uses the app in exactly one of the six teams before the first gate that reads only the new keys is released on that tenant, and retire the old team, the old role and the old keys only after nothing reads them
reason: Harshal Kotti decided that the code reads the role ids only from legalAccess, with no fallback and a refusal when it is empty (point 3), and that the old Legal and Non Legal teams and the old Legal app role are retired only once nothing reads them, so nobody loses access part way (point 7), in dec.2026-11-19.side-and-level-roles-given-by-six-teams. This choice restates those two rules as an order and adds nothing: option 2 breaks point 7, and option 3 is the fallback point 3 forbids. Which team each person goes to, and so which level each keeps, is the placing work of slice.legal-request-place-people-in-six-teams, not chosen here.
door: one-way
decided_by: person: Harshal Kotti, 2026-11-19
date: 2026-11-19
answers: [q.legal-request-side-and-level-switch-order]
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-intake-settings.save-company.k.legal-access-new-keys-before-the-switch, legal-intake-settings.save-company.k.people-in-the-old-teams-at-the-switch, hp.legal-access-new-keys-before-the-switch, hp.people-in-the-old-teams-at-the-switch, hp.admin-clavia-already-counts-as-legal, hp.screen-and-server-switch-apart, hp.sorting-steps-store-a-side-answer]
changes: [legal-intake-settings.f.legal-access]
row_answer: new-for-all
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
door_tests:
- stored data: yes, each tenant's settings row gets five new keys in legalAccess and the reused key adminRoleIds is rewritten
- people part way: yes, people who use the app today keep or lose gates depending on the order
- deletes data: no, the old team, role and keys stay until nothing reads them; nothing is erased by this order
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, who may read what is unchanged by the order; dec.2026-11-19.side-and-level-roles-given-by-six-teams keeps every visibility rule
- permissions: yes, the gate each person passes moves from the old team and role to the side and level roles
- permanent: no, the keys can be rewritten and the team placements changed at any time on this platform
may_change_if: a tenant cannot place its people before its first gate switches, a role given by a team does not come back in the server roles read (hp.team-given-roles-and-their-platform-grants), or Harshal Kotti picks another order at review
```

## 3. Why
Harshal Kotti made the one-way choice in dec.2026-11-19.side-and-level-roles-given-by-six-teams: no fallback (point 3) and nobody loses access part way (point 7). This page writes those two rules down as an order for the line to build and release, and nothing more. It does not pick who goes to which team, nor when inside the placing each team is filled: that is slice.legal-request-place-people-in-six-teams, where a person decides each placement.

### 1. Restate the case
Bo is in the old Legal team on QA and holds no new role. The release R1 ships the first gate that reads only legalAccess's five new keys; screens and automations may ship as R1, R2 and later on different days (hp.screen-and-server-switch-apart). Rows: the step-kind rows (Open in Word, Open in Google, the Word comment origin and the Google comment origin) and the save-company rows for o.01 and o.02. Hard parts: hp.legal-access-new-keys-before-the-switch, hp.people-in-the-old-teams-at-the-switch, hp.admin-clavia-already-counts-as-legal, hp.screen-and-server-switch-apart, hp.sorting-steps-store-a-side-answer.

### 2. Who is hurt, and how many
On QA (read 2026-11-19, today.md o.01) the old Legal team has 15 people and the old Non Legal team 4, and the six new teams have none. Other tenants: unknown: count on the tenant.

### 3. What the reference product does
silent. The PM team is the reference; pm:request-2026-11-19-side-and-level-access.md asks for the model everywhere but says nothing about the order. The two rules the order must meet are Harshal Kotti's, in dec.2026-11-19.side-and-level-roles-given-by-six-teams.

### 4. What our code does today
Gates read the old Legal team id and ids kept in code, and fall back to them when legalAccess is empty: legal-intake-settings.f.legal-access, be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_24.json "Read who counts as legal on this tenant" (today.md t.53, t.98).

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
