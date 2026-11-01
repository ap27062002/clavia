# Chat sharing roles

Book: `prd/decisions/dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.md`.
PM answers: `prd-work/pm/request-2026-10-31-chat-history-chargepoint-parity.md` lines 32-34.

A chat (one `service_hub_case`) is shared the way the enterprise chat's Share Chat dialog shares
one: `POST /api/governance/share` grants one of three roles to a person (`u`) or to everyone with
the link (`g`), and `ROLE_MAPPING` reads the grants back. These are the three roles, made on
orbit (`https://orbit.uat.unifyapps.com`) for the Legal Brain app `app-7d0745e1e831` on
2026-10-31, copied from ChargePoint's `ua-enterprise-chat-package` roles of the same names.

| role | id | `service_hub_case` permissions | ChargePoint's role |
|---|---|---|---|
| Admin (the default) | `6ae5d9479bb47a32e2e92165` | ALL, CREATE, EDIT, DELETE, VIEW, COMMENT, SHARE | `6a5f34e8dfefae3f17b5446b` |
| Contributor | `6ae5d9499bb47a32e2e92166` | CREATE, EDIT, VIEW, COMMENT | `6a5f352bdfefae3f17b5446c` |
| Commenter | `6ae5d94a9bb47a32e2e92167` | VIEW, COMMENT | `6a5f35b0dfefae3f17b5446f` |

Read back after the write with `get_role_details`: each has `applicationId: app-7d0745e1e831`,
`state: ACTIVE`, `connectorsEnablement: ALL`, `entityTypeEnablement: ALL`, and the
`entityPermissions` above and nothing else. No existing role was changed.

## What differs from ChargePoint

ChargePoint's roles also carry grants on the chat's neighbours (`service_hub_message`,
`service_hub_attachment`, `e_artifact_detail`, `e_playbook`, `ai_routine`, `e_space` and more).
These were not copied: the PM's answer names chats only, and most of those types are not in this
app's role catalogue (`get_platform_permission_options` with `strategy: application` offers
`service_hub_case` but not the message, attachment or artifact types).

## Not linked, not exported

- **Not linked to the solution.** The solution tools link apps, pages, objects, automations and
  AI agents (`asset_class` `ENTITY_TYPE`, `WORKFLOW_DEFINITION`, `ai_agent`); a role is not one of
  them, so no `solution_linked_assets` row was written for these.
- **Not exported to `backend/entities/`.** The one-file-per-item export is the plugin's cache of
  objects and automations; no tool gives that shape for a role. The ids and the read-back above
  are the record.

## Open: sharing is refused until app users may see these roles

Live on 2026-10-31, as hk (116306, the chat's owner, with `SHARE` on it), inviting hk2 (116396)
as Commenter to the test chat `e_6ae5db7f33185c43abac1b7d` was refused:
`POST /api/governance/share` answered 500, errorCode 5011, "User does not have any of the
required permissions: [VIEW]". A `ROLE_DEFINITION` ByKeys lookup of the three roles as hk
returns all three under `inaccessibleObjects`. The app catalogue offers `ROLE_DEFINITION`
(Roles) VIEW as a platform permission; giving app users that is a change to an existing role
(the role they hold today), which needs the PM's yes. Nothing was granted.

## The calls the app makes

- Read: `POST /api/lookup?ByQuery=ROLE_MAPPING`
  `{type:'ByQuery', lookupType:'ROLE_MAPPING', options:{scopeType:'service_hub_case', scopeId:<caseId>}}`
- Write: `POST /api/governance/share`
  `{entityType:'service_hub_case', entityId:<caseId>, add?:{principals:{u:[ids]}|{g:['']}, roleIds:[roleId]}, remove?:{principals:{…}}, update?:[{principals:{u:[id]}, roleIds:[roleId]}]}`
- Who may share: the chat's `currentUserPermissions` (from `storage_by_unifyapps_get_record_by_id`
  with `includeCurrentUserPermissions: true`) include `SHARE`.

## Why sharing was refused, and the fix (2026-10-31)

`/api/governance/share` checks that the sharer can VIEW the role being granted. Our app
users held only Default Role and Action Viewer, and neither grants Roles, so the chat roles
were invisible and the share answered 5011 "required permissions: [VIEW]".

The enterprise chat passes the same check because its users also hold "Main Role"
(`6a5f34a93d5a15572a2b3f57`), which grants `ROLE_DEFINITION` VIEW (plus full USER and
USER_GROUP rights). Its Default Role has no Roles permission either.

We did not copy Main Role: it also manages users and teams. Instead, Default Role
`6ad80beb1459405421d1ee80` now has `ROLE_DEFINITION: [VIEW]` and nothing else new.
Decided by Harshal Kotti in chat, 2026-10-31. Export: `backend/entities/ROLE_DEFINITION/`.

The share calls also send the SDK's app headers (`app/src/data/appHeaders.ts`).

## Comments on a chat (2026-10-31)

The enterprise chat's Comments panel (title menu → Comment). Comments live in the platform's
comments app (`comments_by_unifyapps`) on the chat's `service_hub_case`. A code app may not call
that app directly (`forbidden datasource: not found`, and `create_data_sources` refuses code
apps), so the app calls one callable automation:

| entity | id | why |
|---|---|---|
| automation `LB \| chat.comments` | `6ae5f8112d67f044db3938c9` (v1, deployed) | `op` find / add / delete; reads the chat as the signed-in person first (VIEW to read, COMMENT to add, only the writer deletes) |
| solution link | `solution_linked_assets` `e_6ae5f887417713780e1fbc77` | links the automation to Legal Brain |
| data source `Chat comments` (global page, not linkable) | `e_6ae5f970b4f0d14b27a51ff6` | `callables_call_automation` binding `CHAT_COMMENTS` in `app/src/data/callables.ts` |

Export: `backend/entities/WORKFLOW_DEFINITION/6ae5f8112d67f044db3938c9_1.json` (metadata and
TypeScript; no raw nodes, see the automation doc). Doc: `backend/docs/automations/lb-chat-comments.md`.

The server checks a callable's data source against the **published** app: a data source made
after the live version answers `forbidden datasource: not found` until the app is published again.

### What differs from ChargePoint

- ChargePoint's comment box is a rich-text editor (bold, italic, strike, underline, lists,
  images, attachments, emoji). Ours is plain text: the app has no editor library, and the
  comments app stores whatever `content` it is given.
- Replies to a comment are not offered.
- Activity rows in the conversation and inbox notices on share come from the platform there;
  this app has no inbox.
