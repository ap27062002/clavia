---
nebula: 3
slug: "lb-organization-connection-status"
name: "Settings › Connectors reads the organization's connections (LB | Organization connection status)"
summary: "One callable automation answers whether the organization's DocuSign, SharePoint and (old) Outlook connections, named on the settings row, exist and are active: true or false only, never a token or an id. Data source e_6afb019428ac06493f1d47a8."
entities: [{"kind":"automation","name":"LB | Organization connection status"}]
planIds: []
updatedAt: "2026-12-01T12:00:00.000Z"
---
## What it does
`LB | Organization connection status` (6afb01241a8e6965e9e8573d, version 2, deployed v2 on UAT 2026-11-16; export `backend/entities/WORKFLOW_DEFINITION/6afb01241a8e6965e9e8573d_2.json`) is read
each time Settings › Connectors opens (feat.settings-app.scope.connectors). The page calls it
through the code-app data source `Organization connection status` (e_6afb019428ac06493f1d47a8,
binding `ORGANIZATION_CONNECTION_STATUS` in `app/src/data/callables.ts`). It takes no input.

1. Reads the settings row, `legal_intake_settings` with `key = default`.
2. Takes `signing.docusign.connectionId`, `repository.connections.sharepoint` and `outlook.connectionId` from it. An id that is missing
   or not shaped like an id becomes `none`. The caller cannot name a connection, so it cannot ask
   about any other one.
3. Reads each connection on orbit's own admin API, `POST /api-endpoint/admin/connection/147/<id>`
   with `ENV.current_environment_admin_token` (as `LB | SharePoint connection token` does), each
   with onError CONTINUE so a missing connection is a no, not a failed run.
4. Answers `{ success, message, docusign, sharepoint, outlook }`: a connector is `true` only when the answer
   is the same connection, not deleted, and `active` is true. Nothing else of the answer leaves the
   run: no token, no id, no name.

An anonymous caller is refused (`success: false`, "Only a signed-in person can see the
connections."). Variable and node logging are off, so the admin API's answer is not kept in run
logs.

## Which connections are the organization's (PM, 2026-11-16)
Harshal Kotti decided on 2026-11-16: SharePoint and DocuSign are organization connections an admin
sets; Outlook is per person. So:

- `docusign`: the connection at `signing.docusign.connectionId` (unchanged).
- `sharepoint` (added in v2): the connection at `repository.connections.sharepoint`. This is not a
  new field: the Repository import (`6af6f0e9f3a78544d06d173a`, status op `sources.sharepoint`)
  already reads the company SharePoint connection there (dec.2026-11-12.one-company-connection),
  and `LB | SharePoint connection token` now reads the same field. On UAT it is not set yet
  (`repository` is null on the row), so `sharepoint` is `false` until an admin sets it.
- `outlook`: still answered, from `outlook.connectionId`, so an older caller does not break. It no
  longer says anything about email: since 2026-11-16 the row's `outlook.mode` is `person` and
  Email with Outlook drafts on each person's own connection (see `legal-email.md`). The UI should
  read the person's own Outlook connection instead (see that doc) and stop showing this one.

## Why not the browser
The browser's CONNECTION lookup finds only connections the person owns, so the organization's
connections would read Not connected for everyone (the same trap as `Legal Intake | DocuSign` v17).
The platform's connection-auth automation would hand the organization's DocuSign token to any
browser. Neither is used.

## Tested on UAT, 2026-11-16
Test runs 6afb013186ad1406e6fb11f2 and the run after the v1 save: `docusign: true`, `outlook: true`
for the settings row's two connections. Seen on screen from localhost:5231 against UAT: Outlook and
DocuSign Connected. The not-connected path was checked on screen by forcing the answer locally, not
on the tenant (no connection was changed).

## Tested on UAT, 2026-11-16 (v2)
Test run `6afb3c05e069a17b7a0a3d7c` (bridge user 51870): `{success: true, docusign: true,
outlook: true, sharepoint: false}`; `sharepoint` is false because `repository.connections.sharepoint`
is not set on UAT. The `true` path for SharePoint is the same check as the other two and is not yet
seen on a set id.

## Owed
- The admin API host and tenant (orbit UAT, 147) are written in the automation. On QA and
  production they must be that environment's, as for `LB | SharePoint connection token`.

## On QA (qa.unifyapps.com), 2026-11-16
QA has the same id, 6afb01241a8e6965e9e8573d (moved by changeset 6afb29ba98bfbd16d8c539b7, then
re-pointed to QA's admin API as v2). On 2026-11-16 UAT's v2 change was made on QA as **v3**, saved
on v2 and deployed as v3. Only the `sharepoint` parts changed: the id read from
`repository.connections.sharepoint`, a third admin API read, and `sharepoint` in the answer. QA's
admin API is unchanged: `https://qa.unifyapps.com`, `/api-endpoint/admin/connection/1/<id>`,
`ENV.admin_token_2909`. A later UAT-to-QA changeset of this automation brings back the UAT host,
so redo the QA re-point after it.

Test run `6afb4518b752bd0ad1d35209` (test lane, v3) answered `{ok: yes, docusign: true, outlook:
false, sharepoint: false}`. `sharepoint` is false because QA's settings row has no `repository`
(PM, 2026-11-16: no organization SharePoint connection for now). Deployed run
`6afb453937f9d079e8f20772` ended `COMPLETED_WITH_FAILURE` like the test run: the reads for ids
that are `none` fail and go on. Its answer is not in the run log because variable logging is off.
Still linked to QA's Legal Brain solution e_6af4bf612d067e7ff85c719f (`solution locate`:
in-this-solution).

QA's settings row also has a top-level `sharepoint.connectionId` (`6a5dd9741001c143f099d23d`,
which Open in Word uses). That is not `repository.connections.sharepoint`, so it does not make
SharePoint connected here.

## Google Drive, OneDrive and Dropbox (QA v7, 2026-12-01, LB-1562)
Harshal Kotti decided on 2026-12-01 that the drives New Chat's + menu offers are organization connections for now, as
SharePoint is (dec.2026-12-01.the-drives-are-the-organizations-connections). QA v7 (deployed as deployment 5) also reads
`googleDrive.connectionId`, `oneDrive.connectionId` and `dropbox.connectionId` from the settings row and answers
`googleDrive`, `oneDrive` and `dropbox`, each true only when that connection exists and is active, by the same admin API
read. Node and variable logging are off again (QA v5/v6 had switched them on without a deploy). QA export:
`backend/docs/features/chat-input/automations/organization-connection-status.ts`. UAT still runs the older version;
its copy is owed with the next changeset.
