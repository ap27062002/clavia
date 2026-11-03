---
id: dec.2026-11-03.a-person-with-no-name-reads-unknown-user
kind: decision
title: On the Playbooks screens a person the users lookup gives no name reads Unknown user, whoever they are; a name still loading shows no words
status: agreed
old_ids: [dec.2026-11-03.a-person-with-no-name-reads-deleted-user -> dec.2026-11-03.a-person-with-no-name-reads-unknown-user]
---

# On the Playbooks screens a person the users lookup gives no name reads Unknown user, whoever they are; a name still loading shows no words

## 1. Question
The users lookup answers the same way for a person who is gone, for a builder account that wrote a
row from outside the app, and for a person it will not name: the id is simply absent from its
answer. Nothing else tells them apart: not the id, not the playbook row, and not the by-key read,
whose answers for builder accounts were seen three different ways on 2026-10-31 and 2026-11-02 and
was taken out (prd-work/findings.md f.2026-11-02-builder-accounts-show-unknown-user). While the
names loaded, every person read "Unknown user" too (LB-291, slice.conv-deleted-link-gone-person,
today.md o.01 and o.02).

## 2. Choice

```decision
id: dec.2026-11-03.a-person-with-no-name-reads-unknown-user
question: What does a Playbooks screen show for a person id the users lookup gives no name, and what while the names load?
options: [Unknown user for any id the lookup gives no name, gone, a builder account or a failed read alike, and no name text while the names load (recommended) | Deleted user for any id the lookup answered for with no name, which makes builder-owned playbooks read Deleted user | Deleted user only for a person known to be gone, which needs a platform signal the lookup does not give]
chosen: Unknown user for any id the lookup gives no name, gone, a builder account or a failed read alike, and no name text while the names load (recommended)
reason: decided in chat by Sujal Aggarwal on 2026-11-03, pm:request-2026-11-03-lb-291-deleted-user.md "Unknown user for everyone" and pm:request-2026-11-03-lb-291-deleted-user.md "while names are still loading". It replaces his first answer of the same day (Deleted user for an id with no name), and the words "Deleted user" of pm:answers.md "when a person is erased their id stays and the screen shows Deleted user", since the app cannot tell an erased person from a builder account
door: two-way
decided_by: Sujal Aggarwal
date: 2026-11-03
answers: [q.conv-deleted-link-person-not-named]
changes: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, conv.deleted-link.r.a-name-still-loading-shows-no-name]
may_change_if: the platform's users lookup starts to say which ids are deleted and which are builder accounts, or the PM team asks for Deleted user again
```

## 3. Why
**Unknown user for everyone.** The lookup cannot tell a gone person from a builder account, and
Vinay Khatri asked that builder-owned playbooks keep reading "Unknown user"
(f.2026-11-02-builder-accounts-show-unknown-user). So no id with no name reads "Deleted user": a
gone person, a builder account, an id the lookup will not name, an id whose read failed and `-1`
(the platform itself) all read "Unknown user". The screen never shows the raw id.

**While the names load.** No name text: the cell stays blank until the answer comes. It never reads
"Unknown user" for that time.

**Still listed.** A person with no name is not dropped from a list: the Share dialog lists them as
"Unknown user", so the owner can still take them off.

**A stored label.** A version row's `by_label` is still read when the lookup has no name, as
dec.2026-11-02.no-member-records keeps it, except the fixed words "Unknown user" the publish and
duplicate automations write because the store needs a value: those words are not a name, so they
are not shown before the names come.

**Where it holds.** The Playbooks screens, as conv.deleted-link.r.a-person-with-no-name-reads-unknown-user
says. The chat's comments and share dialog (part 1) already use the same words.
