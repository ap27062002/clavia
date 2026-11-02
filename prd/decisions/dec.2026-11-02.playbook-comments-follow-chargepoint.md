---
id: dec.2026-11-02.playbook-comments-follow-chargepoint
kind: decision
title: Playbook comments behave as ChargePoint UAT's artifact comments do
status: agreed
---

# Playbook comments behave as ChargePoint UAT's artifact comments do

## 1. Question
LB-267 asks for comments on a playbook. Who may comment, who may resolve, change or send a thread to Clavia, what a thread does when the playbook gets a new version or its clause is gone, whether a mention notifies anyone, and whether the Teams × Roles matrix applies?

## 2. Choice

```decision
id: dec.2026-11-02.playbook-comments-follow-chargepoint
question: How do comments on a playbook behave?
options: [as ChargePoint UAT's artifact comments do: anyone who can see the playbook comments, anyone resolves, only the author edits or deletes, only the owner sends a thread to Clavia, threads carry to later versions, a lost anchor keeps its thread, no mentions; the same but with in-app mention notifications and threads kept per version; only the Legal team comments]
chosen: as ChargePoint UAT's artifact comments do: anyone who can see the playbook comments, anyone resolves, only the author edits or deletes, only the owner sends a thread to Clavia, threads carry to later versions, a lost anchor keeps its thread, no mentions
reason: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-02
answers: []
changes: []
may_change_if: the firm wants playbook review limited to the Legal team, or wants people told when they are named in a comment
```

## 3. Why
**What ChargePoint UAT does, read from its code on 2026-11-02** (`packages/blocks/src/common/Annotations/`):

| question | ChargePoint | so a playbook |
|---|---|---|
| who comments | anyone who can open the artifact; the server refuses the rest | anyone who can see the playbook: its owner, and once it is live, its audience (dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat) |
| resolve | anyone who can comment; no reopen in the screens | the same |
| edit, delete | the author of that message only | the same |
| send to the agent | only who may edit the artifact (`useCanEditArtifact`) | only the owner, who alone may chat on a playbook |
| versions | threads are kept on the artifact, not the version; every thread shows on the latest, marked "Left on version N" when it was left on another; older versions take no comments | the same |
| anchor gone | the thread stays, pinned where it was, marked "The spot this was left on has changed" | the same, when its clause is deleted or its words no longer appear |
| mentions | none; no comment notifications | none |
| filters | Open (the default), Resolved, Mine | the same |
| roles | none beyond being able to see it | none: the Teams × Roles matrix (dec.2026-11-01.teams-and-roles-decide-visibility) is about requests |

**The playbook deleted.** ChargePoint's screens delete no comments with an artifact. Here a thread is read only through the playbook it belongs to, so when the playbook is deleted its threads can no longer be read by anyone; the rows are not erased.

**Enforced by the server.** Every comment read and write goes through one gated automation that checks the signed-in person against the playbook (dec.2026-11-02.playbook-comments-are-legal-comments), as ChargePoint's server does and as dec.2026-11-01.reads-go-through-gated-automations asked for requests.

`changes` and `answers` are empty because part-2-playbooks has no pages yet (findings f.2026-11-02-playbooks-list-has-no-page); the words are carried by the request file. When the playbook chapter is written, its comment rows cite this decision.
