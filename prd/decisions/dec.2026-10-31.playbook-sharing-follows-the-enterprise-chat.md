---
id: dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat
kind: decision
title: A playbook is private to its owner until published, and Publish chooses its audience, as the enterprise chat's artifacts do
status: agreed
---

# A playbook is private to its owner until published, and Publish chooses its audience, as the enterprise chat's artifacts do

> **Old since 2026-11-02. Read [dec.2026-10-31.playbook-publish-follows-chargepoint](dec.2026-10-31.playbook-publish-follows-chargepoint.md) instead.**
> Saumya Pandey marked it old: pm:answers.md "stays for its history with a line on top pointing to dec.2026-10-31.playbook-publish-follows-chargepoint".
> Nothing in the app changes. The page is kept for its history, and no row carries it.
> Its Clone and draft-privacy parts are replaced too. Only Legal may clone, pm:answers.md "a Non-Legal person cannot clone a playbook".
> Editors see a draft as well as its owner, pm:answers.md "anyone who may edit a playbook also sees it while it is a draft".
> Read the text below as what was decided on 2026-10-31, not as what holds now.

## 1. Question
Who may see a playbook, who may change it, and what does Publish do beyond putting a version live?

## 2. Choice

```decision
id: dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat
question: Who may see and change a playbook, and what does Publish decide?
options: [the enterprise chat's artifact model: the owner alone sees a draft and alone changes, publishes, deletes or chats on it; Publish gives it a link name and an audience, everyone at the workspace or only named people, and anyone in that audience reads the published version and may clone it; every user sees and changes every playbook, as before]
chosen: the enterprise chat's artifact model: the owner alone sees a draft and alone changes, publishes, deletes or chats on it; Publish gives it a link name and an audience, everyone at the workspace or only named people, and anyone in that audience reads the published version and may clone it
reason: asked for on 2026-10-31, pm:request-2026-10-31-playbook-sharing.md "publish flow, I want to keep it same as the ChargePoint case" and pm:request-2026-10-31-playbook-sharing.md "Follow the same pattern as ChargePoint". The owner is the signed-in creator (dec.2026-10-31.playbook-owner-is-the-signed-in-user), so "only the owner" needs nothing new stored.
door: one-way
decided_by: Harshal Kotti
date: 2026-10-31
answers: []
changes: []
may_change_if: the firm wants playbooks edited by a team rather than one owner, or wants the platform, not the screens, to enforce who sees what
```

## 3. Why
**What is stored.** Three fields on `OBJ_lb_playbook`, added on orbit on 2026-10-31: `audience` (workspace or restricted), `shared_with` (platform user ids) and `unique_name` (the link name, set at the first publish and never changed). A playbook published before these existed reads as published to the workspace.

**Publish.** The dialog names the link (title cut to 33, a dash, the last six of the key, at most 40; checked against every other playbook as it is typed), chooses the audience, and publishes. A change of content runs the publish automation and takes a version; a change of audience alone takes none. "Publish Changes" is offered only when one of the two changed.

**Who sees what.** The owner sees every playbook of theirs. Anyone else sees a playbook only once it is live and its audience includes them, and sees the published version, read-only, with Clone as the one action. A chat on a playbook opens only for its owner; anyone else is told "Only the owner of this artifact can start a chat on it. Clone it first." and offered Clone, so the agent never writes into a playbook its owner did not give it.

**What this does not do: the platform does not enforce it.** The app's Default Role grants every user every permission on every record, so a caller who goes round the screens can still read or write any playbook. Making the platform enforce it is a change to the app's role and its record rules, a tenant-wide permissions door, and is left to a person.

**Its `may_change_if` came true the same day.** Harshal Kotti's answers of 2026-10-31 say chat-openers may edit, pm:answers.md "anyone who can open the chat behind a playbook may edit it". They also say the server enforces, pm:answers.md "the server enforces who may see a playbook". So "the owner alone changes" and "the platform does not enforce" no longer hold. Read [dec.2026-10-31.playbook-publish-follows-chargepoint](dec.2026-10-31.playbook-publish-follows-chargepoint.md) for those.

**Why `changes` is empty.** Of this decision, only Publish choosing the audience still holds, and the newer decision repeats it. The draft-privacy and Clone parts were replaced on 2026-11-02, as the note on top says. Every rule that carries these points names a newer decision. On 2026-11-02 the PM marked this page old (q.dec-playbook-sharing-follows-the-enterprise-chat-replaced on part-0-front/features.md). The checks have no status for an old decision, so `changes` stays empty and D2 lists it under `--done`. That is f.decision-has-no-replaced-shape.
