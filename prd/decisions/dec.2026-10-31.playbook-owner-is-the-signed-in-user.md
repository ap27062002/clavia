---
id: dec.2026-10-31.playbook-owner-is-the-signed-in-user
kind: decision
title: A playbook's owner and last editor are the signed-in platform users, with no member record and no fallback
status: agreed
---

# A playbook's owner and last editor are the signed-in platform users, with no member record and no fallback

## 1. Question
A playbook stored its owner as `OBJ_lb_playbook.owner`, a required lookup to `OBJ_lb_member`. A signed-in person with no member row got the first member in the list instead (`f.playbook-owner-falls-back-to-a-sample-person`), so every new playbook on orbit was Ana Ruiz's, and Publish and Restore refused anyone with no member row. Who owns a playbook, who last changed it, and who is a version credited to?

## 2. Choice

```decision
id: dec.2026-10-31.playbook-owner-is-the-signed-in-user
question: Who owns a playbook, who last changed it, and who is a version credited to?
options: [the platform users stamped on the rows themselves: the owner is the row's ownerUserId, the last editor its lastModifiedBy, and a version's author the ownerUserId of the version row, with no member record and no fallback; the member row that claims the signed-in user, refusing anyone without one; the member row that claims the signed-in user, else the first member, as the code did]
chosen: the platform users stamped on the rows themselves: the owner is the row's ownerUserId, the last editor its lastModifiedBy, and a version's author the ownerUserId of the version row, with no member record and no fallback
reason: asked for on 2026-10-31, pm:request-2026-10-31-playbook-owner.md "I don't want any member dependency", and for the last editor pm:request-2026-10-31-playbook-owner.md "same for last updated by too". Publish, restore and duplicate follow from it, pm:request-2026-10-31-playbook-owner.md "Publish and restore should record the user, not a member" and pm:request-2026-10-31-playbook-owner.md "Duplicate should give the copy to the person duplicating". The platform already stamps the signed-in user on every row it writes, an automation's rows included because they run as the caller, so nothing of the app's own has to be stored and nothing can fall back to a sample person.
door: one-way
decided_by: Harshal Kotti
date: 2026-10-31
answers: []
changes: [obj-lb-playbook.r.the-owner-is-who-created-it, obj-lb-playbook-version.r.the-author-is-the-platform-stamp, obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries, obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.author, obj-lb-playbook.l.last-editor, obj-lb-playbook.l.old-member-owner, obj-lb-playbook.l.owner, obj-lb-playbook.l.shared-with, obj-lb-playbook.l.source-eb-artifact, obj-lb-playbook.l.source-eb-playbook, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.last-editor, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.old-member-owner, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.owner, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.shared-with, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.source-eb-artifact, obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook.l.source-eb-playbook]
may_change_if: playbooks need an owner who is not the person who created them — a hand-over, or an owner on another team — which a creation stamp cannot say
```

## 3. Why
**What the platform stamps, seen on orbit on 2026-10-31.** Every `OBJ_lb_playbook` and `OBJ_lb_playbook_version` row carries `ownerUserId` and `lastModifiedBy`. A playbook made from the app's own create, and one made by the import automation, both came back with the signed-in user (116306) in both fields. A playbook published, and one duplicated from another person's playbook (owner 109625), both came back as 116306's: the version row and the copy belong to whoever ran the action.

**What changed on the store.** `owner` is no longer required on `OBJ_lb_playbook` (it was, and the create was refused with "required owner" until it was not). The field stays, because about forty rows hold a value, and its help now says it is not used. Nothing reads it.

**What a screen shows.** The Owner column, the editor and Last updated read the names of those user ids through the platform's USER lookup. A user of this app resolves. A builder account that wrote a row from outside the app — the seed, Sujal's test playbook — is refused by that lookup for this app's users, so it reads "Unknown user". It never reads as anybody else.

**What is still stored by the automations, and not read.** `LB | playbook.publish`, `duplicate` and `import_from_eb` still work out a member key and write it into `owner`, `by` and `by_label`. The app no longer sends them one, and no screen reads what they write; a version's author is its row's `ownerUserId`, and `by_label` is shown only for a version this app cannot look up. Taking the member logic out of those automations is a clean-up, not a change of behaviour, and it is owed: the import automation still skips a playbook when no member resolves at all.

**The rows already saved as Ana's.** Their stored `owner` says Ana, and their `ownerUserId` says who really made them. The screens now show the second, so nothing has to be rewritten.

**Filled on 2026-11-02.** part-2-playbooks now has pages, so `changes` lists the rows that carry this choice. `answers` stays empty: the words come from the request file, not from a question.

**Its `may_change_if` came true on 2026-11-02.** The PM asked for a hand-over, pm:answers.md "may hand a playbook to a new owner". So the owner is the creator only until a hand-over. That part now lives in [dec.2026-11-02.who-may-see-and-change-a-playbook](dec.2026-11-02.who-may-see-and-change-a-playbook.md).
