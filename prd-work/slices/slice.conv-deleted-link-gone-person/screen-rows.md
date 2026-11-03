---
slice: slice.conv-deleted-link-gone-person
kind: screen-rows
ticket: LB-291
written_before_build: 2026-11-03
decision: dec.2026-11-03.a-person-with-no-name-reads-unknown-user
---

# Screen rows: a nameless person reads Unknown user on Playbooks; blank while loading; no raw ids (LB-291)

Written before the build, rewritten for Sujal Aggarwal's second decision of 2026-11-03 ("Unknown user
for everyone"). Each row starts from its own address. "Builder-owned playbook" is a playbook whose
`ownerUserId` is a builder account, which the app's users lookup gives no name (the seeded playbooks
are; f.2026-11-02-builder-accounts-show-unknown-user). "Own playbook" is one the signed-in test user
made. The loading rows hold the `/api/lookup` call (DevTools request blocking or a throttled
network); the failed rows make it answer 500.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.01 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | open the list, All tab; find a builder-owned playbook | its Owner cell reads `Unknown user`, with a face, never `Deleted user` or a number, and the rest of the row (name, status, clauses, updated) draws as usual | | |
| sr.02 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | open the list; find an own playbook | its Owner cell reads the signed-in user's name, not `Unknown user` | | |
| sr.03 | conv.deleted-link.r.a-name-still-loading-shows-no-name | /playbooks | hold the `/api/lookup` call, then open the list | every Owner cell shows no name text while the call is held; no cell reads `Unknown user`; once released, sr.01 and sr.02 hold | | |
| sr.04 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | make every `/api/lookup` call answer 500, then open the list | after the retries, the Owner cells read `Unknown user` | | |
| sr.05 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | on a builder-owned playbook row the signed-in user can share, open ⋯ > Share | the owner row of the people list reads `Unknown user` with the Owner tag; a shared person the lookup gives no name for is listed as `Unknown user`, not dropped, and can be taken off | | |
| sr.06 | conv.deleted-link.r.a-name-still-loading-shows-no-name | /playbooks | hold `/api/lookup`, then open ⋯ > Share on a shared playbook | the owner row and each shared person show no name text while the call is held (no `…`, no `Unknown user`) | | |
| sr.07 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | on an own restricted playbook shared with a person the lookup gives no name for, open Publish > Restricted > the people panel | under Who has access that person reads `Unknown user`, never a raw id | | |
| sr.08 | conv.deleted-link.r.a-person-with-no-name-reads-unknown-user | /playbooks | find a builder-owned playbook and an own playbook shared with a person since deleted from the platform | both read `Unknown user` alike (the Owner cell of the first, the Share list row of the second): the app does not tell a builder account from a deleted person | | |

Not a screen row: a version's author (`by`) and the playbook's `owner` and `updatedBy` in the editor's
view model are not drawn on any screen today (no component under app/src/clavia reads them). They
follow the same `personLabel` and are proved by `app/src/clavia/playbooks/playbookModel.test.ts`
and `app/src/data/users.test.ts`.
