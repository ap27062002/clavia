---
nebula: 3
slug: "lb-playbook-edit-access-lb-637"
name: "LB playbook.edit access (LB-637)"
summary: "Edits a draft playbook (rename, set_description, add/edit/remove clauses, rename_section, reorder) for its owner or a chat Admin/Contributor."
entities: [{"kind":"automation","name":"LB | playbook.edit"}]
planIds: []
updatedAt: "2026-11-13T14:06:05.487Z"
---
# LB playbook.edit

Automation `6ae9162c9be7ac5b0797fb4b`, v5 (deployed 2026-11-13). Edits a draft playbook (rename, set_description, add/edit/remove clauses, rename_section, reorder) for its owner or a chat Admin/Contributor.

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

Refusal: "Only the owner of this playbook, or an Admin or Contributor on its chat, can edit it. Nothing was written." How the chat is read: an IF on the check's `ok == "chat"`, then `storage_by_unifyapps_fetch_records` on `service_hub_case` with `id = chat_id`, limit 1, `includeRoleMappings: true`, `onError: CONTINUE`, then a Groovy decision step. An archived playbook is still refused, with the archived message.
