---
id: tasks.playbook-visibility-every-surface
kind: tasks
slice: slice.playbook-visibility-every-surface
change: chg.2026-11-17.playbook-visibility-every-surface
planned_by: self
status: done
---

# Tasks: slice.playbook-visibility-every-surface

## 1. Size

| measure | value | source |
|---|---|---|
| feature | feat.playbooks-publish | feat.playbooks-publish.scope.server-enforces |
| rows to cover | 1 gap row | prd-work/gaps/done/playbook-link-and-list-skip-admin-and-chat.json |
| proofs | 3 new | prd/proofs.md |
| build items | 3 | section 2 |
| layers | 1 (screens only; no automation or object changes) | app/src |
| data moves | 0 | no field, thing or stored shape changes |

## 2. Build items

| task | what | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | `canSee` takes one required `PlaybookViewer` ({ userId, admin, chat }) instead of two optional trailing rights; every caller updated (`PlaybooksListScreen.tsx`, `PlaybookArtifact.tsx`, `PlaybookChatGate.tsx`, `linkPageState`, `livePlaybooks.ts`) | FE | obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.r.an-admin-reads-drafts-too | proof.playbook-admin-opens-a-restricted-playbooks-link, proof.playbook-outsider-is-refused-the-same-link | 1 |
| T2 | Link page (`linkPageState` + `PlaybookDetailsPage.tsx`) reads the Admin flag and the playbook's chat rights, same as the playbook page | FE | obj-lb-playbook.r.who-may-see-a-playbook | proof.playbook-admin-opens-a-restricted-playbooks-link, proof.playbook-outsider-is-refused-the-same-link | 2 |
| T3 | List (`PlaybooksListScreen.tsx`) reads chat rights for rows the owner/admin/audience checks cannot already decide (`usePlaybooksChatAccess`, `hasChatGrant` in `chatShare.ts`), no request per row | FE | obj-lb-playbook.c.may-see | proof.playbook-chat-sharer-sees-a-draft-on-list-and-link | 3 |
| T4 | List's row ⋯ menu (`playbookListRules.ts` `rowMenuItems`) offers Archive/Restore for a Legal Admin on a row they do not own (same test as Delete), and Edit with Chat for a row's own chat Admin/Contributor (`chatRightsOf` via `usePlaybooksChatAccess.rightsFor`, broadened to every non-owner row with a chat) | FE | obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.c.may-edit | proof.playbook-list-row-menu-admin-archive-restore, proof.playbook-list-row-menu-chat-contributor-edits | 4 |

## 3. Tests

Unit tests in `app/src/data/playbookAccess.test.ts`, `playbookChatRights.test.ts`,
`chatShare.test.ts` cover every case in cases.md section 4. Full `bunx vitest run`,
`bunx tsc -b --noEmit`, `bunx oxlint` and `bun run build` all pass (see the PR body for the
before/after count).
