---
nebula: 3
slug: "lb-765-server-side-audience-link-source"
name: "Playbook sharing and link name written by the server (LB-765)"
summary: "LB | playbook.edit ops set_audience, set_link_name, set_source_eb replace the browser's direct writes, with owner, editor, archived and uniqueness checks."
entities: [{"kind":"automation","name":"LB | playbook.edit"}]
planIds: []
updatedAt: "2026-11-14T23:01:53.361Z"
---
# Playbook sharing and link name written by the server (LB-765)

Atlas LB-765. Book rules: `obj-lb-playbook.r.every-write-checks-the-editor`, `obj-lb-playbook.r.the-browser-writes-the-row-itself`. QA, 2026-11-15.

`LB | playbook.edit` (6ae9162c9be7ac5b0797fb4b), v11, deployed (deployment 6), gains three new ops. The existing ops, the LB-637 editor check and the LB-767 rename check are unchanged. The caller is always the run's own user, never an input.

| op | Inputs | Who may | Refuses | Writes | Answer |
|---|---|---|---|---|---|
| `set_audience` | playbook_key, audience ("restricted" or "workspace"), shared_with (a string holding a JSON list of user ids) | owner only | not the owner (a chat Admin/Contributor too), archived, bad audience, bad shared_with | audience, shared_with (+ updated_at) | {success, message, playbook_key, audience, shared_with} |
| `set_link_name` | playbook_key, link_name | owner only | not the owner, archived, blank, a link name another live playbook uses (trimmed, case-insensitive) | the object field `unique_name`, which holds the "Link name" (+ updated_at) | {success, message, playbook_key, link_name} |
| `set_source_eb` | playbook_key, source_eb_playbook_id | owner, or Admin/Contributor on the playbook's chat | neither of those, archived | source_eb_playbook_id (+ updated_at) | {success, message, playbook_key, source_eb_playbook_id} |

Every refusal answers success:false with a plain message and writes nothing.

## Proof
- Draft test runs: owner ok on all three (6af8e769da6fe77d54977ef0, 6af8e776bed875230b8b4492, 6af8e780bed875230b8b4c31). Non-owner refused (6af8e76bda6fe77d54977fbc, 6af8e76cbed875230b8b40af, 6af8e76ebed875230b8b415f). Bad audience refused (6af8e6c0da6fe77d54974c9e). Blank link name refused (6af8e782bed875230b8b4cb8). Duplicate link name refused (6af8e784bed875230b8b4d2a). Archived refused (6af8e792bed875230b8b5716, 6af8e794bed875230b8b58b0).
- Deployed runs 6af8e7b0bed875230b8bac0d and the two runs after it: the row read back with all three fields written.
- Not tested: the chat Contributor cases (refused on the owner-only ops, allowed on set_source_eb). Chat role mappings can't be written from the store, so no test chat could be made.
- Index gap: the link-name check reads OBJ_lb_playbook by status; there is no (status, playbook_key) index (61 rows), the same as the LB-767 rename check.
