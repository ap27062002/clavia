---
id: chg.2026-11-15.lb-766-admin-sees-all
kind: change
title: A Legal Admin sees every playbook, drafts and archived ones too
slice: slice.obj-lb-playbook-admin-sees
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# A Legal Admin sees every playbook, drafts and archived ones too

## 1. Why
Atlas LB-766: the decided rule obj-lb-playbook.r.an-admin-reads-drafts-too says a Legal Admin
sees every playbook, draft and archived included, read only unless also an editor. `canSee` and
the title menu never carried the Admin case; the gap row rule-differs:obj-lb-playbook.r.an-admin-reads-drafts-too
confirmed it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.an-admin-reads-drafts-too | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it; why: rule-differs:obj-lb-playbook.r.an-admin-reads-drafts-too |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | changed | part-2-playbooks/obj-lb-playbook/00-about.md | its "an Admin gets no more than anyone else" line is now true only on the link page and the Word add-in, not the list or the playbook page; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-766-admin-sees-all
why: rule-differs:obj-lb-playbook.r.an-admin-reads-drafts-too (LB-766)
decisions: [dec.2026-11-02.who-may-see-and-change-a-playbook]
added: []
changed: [obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 2. Rules

#### obj-lb-playbook.r.an-admin-reads-drafts-too · An Admin sees every playbook, drafts too, and only reads it unless also an editor
**While** a person is an Admin on the Legal team, **the system shall** let them see every playbook, draft, published or archived, and shall let them only read it, with no field to type in and, beyond Delete, Archive, Restore and Change owner, no owner's control, unless they may also edit it.

Text kept unchanged (status: decided, decision: dec.2026-11-02.who-may-see-and-change-a-playbook). The
code now follows it: `canSee` takes a 4th `admin` argument (`isLegalAdmin(me)`), returned true right
after the owner check, before the chat and audience checks, so an Admin sees a draft, a live
playbook whoever its audience is, and an archived one. `canEdit` is untouched, so an Admin who is
not also an editor still gets no field to type in. The title menu's `!mine` branch now offers
`archive` (or `restore`) beside `delete` when `deleter` (owner-or-admin) is true, the same test
Delete already used. Change owner is not built yet (`ours: no-code-yet`).

#### obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything · Today the screens hide what a person may not see, and the server returns every playbook
**The system shall**, today, return every playbook row to anyone signed in, because the app's role grants every user every record, and shall leave it to the list, the playbook page, the link page and the Word add-in to hide a row that fails the screens' own test. Since LB-766 the list and the playbook page carry the Admin case (obj-lb-playbook.r.an-admin-reads-drafts-too); the link page and the Word add-in still do not, so an Admin gets no more than anyone else there.
