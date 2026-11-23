---
nebula: 3
slug: "lb-playbook-import-from-eb-access-lb-637"
name: "LB playbook.import_from_eb access (LB-637)"
summary: "Imports Enterprise Brain playbook artifacts as Clavia drafts. A re-import into an existing playbook is allowed for its owner or a chat Admin/Contributor."
entities: [{"kind":"automation","name":"LB | playbook.import_from_eb"}]
planIds: []
updatedAt: "2026-11-13T14:06:08.265Z"
---
# LB playbook.import_from_eb

Automation `6ae1a3d90b29da15b98ab40e`, v9 (deployed 2026-11-13). Imports Enterprise Brain playbook artifacts as Clavia drafts. A re-import into an existing playbook is allowed for its owner or a chat Admin/Contributor.

## Who may change a playbook (LB-637)

Book rule `obj-lb-playbook.r.editors-are-the-owner-and-chat-openers`: a playbook may be changed by its **owner**, or by anyone holding **Admin** (`6ae5d9479bb47a32e2e92165`) or **Contributor** (`6ae5d9499bb47a32e2e92166`) on the playbook's own chat. **Commenter** (`6ae5d94a9bb47a32e2e92167`) never may. On QA these are roles of app `app-7d0745e1e831`.

- The chat is the `service_hub_case` named by the playbook row's `properties.chat_id`, and only that one. No caller input is used.
- The chat is read with `includeRoleMappings: true`. A mapping counts only when its id ends `_service_hub_case_<chat_id>`, and the principal type is the id prefix:
  - `u_<userId>_…` counts when the user id is the caller.
  - `g_…` is the link grant and counts for anyone.
  - `ug_`, `s_` and every `*_GLOBAL` row never count.
- The caller is `RUN.userId`. The check fails closed: if the chat is missing, deleted or the read fails, the caller is refused.
- `LB | playbook.publish`, `archive`, `save_chat_id` and `change-owner` stay owner-only.
- On QA these automations were packaged (`standard: true`). The flag was cleared on 2026-11-13 so they could be edited. The UAT/source copies are still owner-only, so a later UAT→QA changeset would overwrite this change.

## In this automation

Skip reason: "Only the owner of playbook <key>, or an Admin or Contributor on its chat, can import into it. Nothing was written for it." How the chats are read: one batched `storage_by_unifyapps_get_records_by_ids` on `service_hub_case`, covering the chats of existing playbooks the caller does not own, plus a placeholder id, with `includeRoleMappings: true`. A new import still makes a playbook owned by the caller. A re-import never changes the owner.
