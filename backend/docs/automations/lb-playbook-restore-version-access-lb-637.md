---
nebula: 3
slug: "lb-playbook-restore-version-access-lb-637"
name: "LB playbook.restore_version access (LB-637)"
summary: "Restores a playbook's clauses from one of its versions, for its owner or a chat Admin/Contributor."
entities: [{"kind":"automation","name":"LB | playbook.restore_version"}]
planIds: []
updatedAt: "2026-11-13T14:06:10.787Z"
---
# LB playbook.restore_version

Automation `6ae185a8dd4a2e2af451e16b`, v7 (deployed 2026-11-13). Restores a playbook's clauses from one of its versions, for its owner or a chat Admin/Contributor.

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

Refusal: "Only the owner of this playbook, or an Admin or Contributor on its chat, can restore one of its versions. Nothing was written." How the chat is read: an IF (chat_id is set and the owner is not the caller), then `storage_by_unifyapps_get_record_by_id` on `service_hub_case` with `includeRoleMappings: true` and `onError: CONTINUE`. The Groovy step also requires the returned record's id to equal chat_id.
