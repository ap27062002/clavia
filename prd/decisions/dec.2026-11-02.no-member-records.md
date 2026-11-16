---
id: dec.2026-11-02.no-member-records
kind: decision
title: No part of the app reads member records; people are the app's platform users everywhere
status: agreed
---

# No part of the app reads member records; people are the app's platform users everywhere

## 1. Question
dec.2026-10-31.intake-people-are-platform-users took intake off `OBJ_lb_member`, and left contracts, reviews, routing rules, playbooks and the rail on it. `Legal Intake | Refresh Summary` was missed too: it refused any signed-in user with no member row. Should the rest move, and what happens to rows that store a member key?

## 2. Choice

```decision
id: dec.2026-11-02.no-member-records
question: Should every automation and screen stop reading OBJ_lb_member, and how do rows that store a member key move?
options: [everywhere, stored member keys migrated to platform user ids and the unmatched ones cleared; everywhere, new rows only; callers only, stored keys stay]
chosen: everywhere, stored member keys migrated to platform user ids and the unmatched ones cleared
reason: asked for on 2026-11-02, pm:request-2026-11-02-no-member-records.md "pls fix removal of member record use from everywhere and use standard applications users"; for stored keys, pm:request-2026-11-02-no-member-records.md "Migrate to user ids (Recommended)"; for who is legal, pm:request-2026-11-02-no-member-records.md "App Legal role (Recommended)"
door: one-way
decided_by: Harshal Kotti
date: 2026-11-02
answers: [q.legal-document-download-invited-legal]
changes: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read, obj-lb-contract-review-clause.r.who-may-redline, obj-lb-contract-review-clause.f.decided-by, obj-lb-document-version.f.by]
may_change_if: roles beyond the app's Legal role are added
```

## 3. Why
**Who someone is.** The signed-in platform user (`RUN.userId` on the server, the session in the app). No member row is read to find them.

**Who is legal.** Whoever holds an app Legal role (`6ae6e7c2bb03e47586493e1f`, `6ae5d9479bb47a32e2e92165`, `6ae6e7c19bb47a32e2e9219a`), read with the platform's roles read. This replaces a member row's `side` and `role` in Change Comment, Word Comments and the review automations. It is the same test Get Request (gated) uses. **Corrected 2026-11-17:** the two Admin ids were first written as two tenant-wide UAT "Admin" roles (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`), copied from what the UAT test user held; they are not roles of the app, so they do not travel by changeset and nobody on QA holds them. The app's own roles keep their ids from UAT to QA (pm:answers.md "the role IDs and team IDs and admin IDs and everything will remain same"), so the two Admin ids are now the app's Admin role and its Teams by Roles Admin role (q.app-role-ids-are-the-apps-own).

**Who may read a request** is unchanged: dec.2026-10-31.simple-request-accessibility (legal; the submitter; the deal team once submitted).

**Stored people.** Routing rules' `assign_to`, playbook `owner`, playbook and document versions' `by`, contract `requester`, review clauses' `decided_by`, the legacy activity `who` and deal `owner` held member keys. Each now holds a platform user id. On 2026-11-02 five members had an app user (Vinay Khatri 106758, Sujal Aggarwal 109625, Naman Kumar 86073, Clavia UI Test 116052, Clavia Requester Test 116065) and were mapped. The other twenty were seeded sample people with no app user, so their references were cleared. A label stored beside an id (`by_label`, `who_label`) is kept, so history still reads a name.

**What it costs.** Seeded contracts, playbooks and rules lose the sample people they named: they show no requester, owner or assignee until someone picks an app user. `OBJ_lb_member` itself is not deleted; nothing reads it.
