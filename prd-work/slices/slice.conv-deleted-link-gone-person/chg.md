---
id: chg.2026-11-02.conv-deleted-link-gone-person
kind: change
title: A gone person reads Deleted user on the Playbooks screens
slice: slice.conv-deleted-link-gone-person
status: open
skill_version: git:none files:e3b0c442
---

# A gone person reads Deleted user on the Playbooks screens

## 1. Why
The PM decided that a person who is gone shows as "Deleted user" on every Playbooks screen (LB-291). Today they read "Unknown user".

The fix touches app/src only: `fe:data/users.ts` (a gone-or-unnamed answer from the lookup, never "Deleted user" while loading or after a failed read), `fe:clavia/playbooks/PlaybooksListScreen.tsx`, `fe:clavia/playbooks/playbookModel.ts` and `fe:clavia/playbooks/playbookRowDialogs.tsx`. No backend change, unless o.01 needs a platform lookup of deleted users.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.deleted-link.r.a-gone-person-reads-deleted-user | changed | conventions/deleted-link.md | target text kept; the code must follow it; why: seed:obj-lb-playbook-a-person-the, d.01, d.02, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.conv-deleted-link-gone-person
why: the code shows Unknown user for a gone person; the decided rule says Deleted user
decisions: []
added: []
changed: [conv.deleted-link.r.a-gone-person-reads-deleted-user]
removed: []
```

### conventions/deleted-link.md, 2. Rules

#### conv.deleted-link.r.a-gone-person-reads-deleted-user · A person who is gone shows as Deleted user
**While** a Playbooks screen shows a person by their platform user id, and the platform can no longer name that person, **the system shall** show "Deleted user" in place of the name, keep the id behind it, and draw the rest of the row as usual.

How the code tells gone from not named (d.02) is decided in decide-cases (o.01, o.02, o.03).

## 4. Decided on 2026-11-03 (o.01, o.02, o.03)
Sujal Aggarwal decided o.01 and o.02 in chat (prd-work/pm/request-2026-11-03-lb-291-deleted-user.md),
carried into the book by chg.2026-11-03.lb-291-a-person-with-no-name-reads-deleted-user under
dec.2026-11-03.a-person-with-no-name-reads-deleted-user:
- o.01: the app does not tell gone from not named. Any id the lookup answered for with no name reads
  "Deleted user", as the platform does. conv.deleted-link.r.a-person-not-named-reads-unknown-user is
  renamed conv.deleted-link.r.a-person-whose-name-read-failed-reads-unknown-user: "Unknown user" is kept
  only for an id whose lookup page failed.
- o.02: no name text while the names load (conv.deleted-link.r.a-name-still-loading-shows-no-name).
- o.03: a version's stored `by_label` still wins over "Deleted user", except its "Unknown user"
  placeholder. The chat's comments panel (part 1) is out of scope (prd-work/findings.md
  f.2026-11-03-part-1-names-keep-unknown-user).

## 5. Changed again on 2026-11-03: Unknown user for everyone
Sujal Aggarwal replaced the o.01 answer the same day (prd-work/pm/request-2026-11-03-lb-291-deleted-user.md
"Unknown user for everyone"): a builder account cannot be told from a deleted person, so every id the
lookup gives no name reads "Unknown user". The book change is now
chg.2026-11-03.lb-291-a-person-with-no-name-reads-unknown-user under
dec.2026-11-03.a-person-with-no-name-reads-unknown-user; conv.deleted-link.r.a-gone-person-reads-deleted-user
and the failed-read rule are folded into conv.deleted-link.r.a-person-with-no-name-reads-unknown-user.
o.02 (blank while loading) and o.03 (the stored placeholder is not a name) stand.
