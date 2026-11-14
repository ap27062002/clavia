---
finder: code
slice: slice.obj-lb-playbook-set-audience
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The Publish dialog used to write the link name and the audience BEFORE calling `publish`, then rolled the row back on a failure (`updatePlaybook(before.id, toPayload(before))`). The new ops are not add-on calls beside that order; the fix reorders the whole `run()`: publish first, then `set_link_name`/`set_audience` only on success. Getting the order wrong (writing the ops first, as the old code did) would reintroduce exactly the bug this PR closes — a link name or an audience claimed by a playbook that never went live. | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (contentChanged) await publish({ playbookKey: pb.id })" |
| code.2 | The old code re-checked the link name's holders AFTER writing it (`rereadHolders`), a client-side guard for a race the store itself does not prevent (`usePlaybookByUniqueName`'s own comment: "nothing on the store stops it"). `set_link_name` now does that check server-side, atomically, so the client-side re-check is redundant — but removing it is a real behaviour change (one fewer round trip, and a narrower failure window), not a no-op refactor. | fe:data/playbooks.ts "Two rows can hold one name: nothing on the store stops it" |
| code.3 | The three ops are not symmetric on who may call them: `set_audience` and `set_link_name` are owner-only (matching Publish, which only the owner can press), but `set_source_eb` is open to the owner or a chat Admin/Contributor, because the chat import can land for any editor, not just the owner. A single `editOpInput`-style helper that assumed one rule for all three would be wrong for `set_source_eb`; `setAudienceInput`/`setLinkNameInput`/`setSourceEbInput` are kept as three separate, undocumented-as-one-contract builders on purpose. | fe:data/playbookActions.ts "`set_source_eb`, through `LB \| playbook.edit` (LB-765)" |
| code.4 | `shared_with` is a JSON-encoded STRING on the wire (`EditPlaybookInput.shared_with?: string`), same pattern as `clause_keys`/`fields` on the existing ops, but the in-memory `PlaybookRow.shared_with` and the dialogs' own state are plain string arrays. `setAudienceInput` is the one place that must `JSON.stringify` it, and only when `audience === 'restricted'` — sending a stale list for `workspace` would read oddly in the automation's own run history even though the automation ignores it. | fe:data/playbookActions.ts "shared_with: JSON.stringify(audience === 'restricted' ? sharedWith : [])," |

No scale or privacy hard part was found beyond the above: the three ops write no history row and
add no new stored field (they write fields the row already had).
