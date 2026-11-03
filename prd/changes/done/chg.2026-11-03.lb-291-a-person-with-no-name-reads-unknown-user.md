---
id: chg.2026-11-03.lb-291-a-person-with-no-name-reads-unknown-user
kind: change
title: On the Playbooks screens a person the users lookup gives no name reads Unknown user, blank while loading, never a raw id (LB-291)
status: done
---

# On the Playbooks screens a person the users lookup gives no name reads Unknown user, blank while loading, never a raw id (LB-291)

## 1. Why
LB-291 (slice.conv-deleted-link-gone-person) found that the book wanted "Deleted user" for a person
who is gone, and that the users lookup cannot tell a gone person from a builder account or from one
it will not name. Sujal Aggarwal first decided "Deleted user" for any id with no name, then, the same
day, "Unknown user for everyone" (`prd-work/pm/request-2026-11-03-lb-291-deleted-user.md`), so
builder-owned playbooks keep the words Vinay Khatri asked for. What stays from the fix: no name text
while the names load, never a raw id, a person with no name stays listed in the Share dialog, and the
"Unknown user" placeholder stored on a version is not read as a name.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | added | conventions/deleted-link.md | "Unknown user" for any id the lookup gives no name, gone, builder account or failed read alike; never a raw id; still listed |
| conv.deleted-link.r.a-gone-person-reads-deleted-user | removed | conventions/deleted-link.md | replaced by conv.deleted-link.r.a-person-with-no-name-reads-unknown-user; kept in old_ids |
| conv.deleted-link.r.a-person-not-named-reads-unknown-user | removed | conventions/deleted-link.md | replaced by conv.deleted-link.r.a-person-with-no-name-reads-unknown-user; kept in old_ids |
| conv.deleted-link.r.a-name-still-loading-shows-no-name | added | conventions/deleted-link.md | no name text while the names load |
| conv.deleted-link.x.a-playbook-made-by-a-builder-account | added | conventions/deleted-link.md | a builder-owned playbook and a deleted shared person both read Unknown user |
| conv.deleted-link.x.names-still-loading | added | conventions/deleted-link.md | the blank while names load |
| conv.deleted-link.x.the-names-read-fails | added | conventions/deleted-link.md | a refused names read reads Unknown user |
| conv.deleted-link.x.a-version-by-a-gone-author | changed | conventions/deleted-link.md | a gone author reads Unknown user |
| conv.deleted-link.x.a-person-hidden-from-ben | changed | conventions/deleted-link.md | the hidden owner reads Unknown user, never an id |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.lb-291-a-person-with-no-name-reads-unknown-user
why: the users lookup cannot tell a gone person from a builder account or one it will not name; Sujal Aggarwal decided all read Unknown user, a name still loading shows no words, and no screen shows a raw id
decisions: [dec.2026-11-03.a-person-with-no-name-reads-unknown-user]
added: [conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, conv.deleted-link.r.a-name-still-loading-shows-no-name, conv.deleted-link.x.a-playbook-made-by-a-builder-account, conv.deleted-link.x.names-still-loading, conv.deleted-link.x.the-names-read-fails]
changed: [conv.deleted-link.x.a-version-by-a-gone-author, conv.deleted-link.x.a-person-hidden-from-ben]
removed: [conv.deleted-link.r.a-gone-person-reads-deleted-user, conv.deleted-link.r.a-person-not-named-reads-unknown-user]
```

The rows are on their pages.
