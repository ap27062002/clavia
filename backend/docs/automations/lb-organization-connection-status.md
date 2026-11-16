---
nebula: 3
slug: "lb-organization-connection-status"
name: "Settings › Connectors reads the organization's connections (LB | Organization connection status)"
summary: "One callable automation answers whether the organization's Outlook and DocuSign connections, named on the settings row, exist and are active: true or false only, never a token or an id. Data source e_6afb019428ac06493f1d47a8."
entities: [{"kind":"automation","name":"LB | Organization connection status"}]
planIds: []
updatedAt: "2026-11-16T13:30:00.000Z"
---
## What it does
`LB | Organization connection status` (6afb01241a8e6965e9e8573d, version 1, deployed v1) is read
each time Settings › Connectors opens (feat.settings-app.scope.connectors). The page calls it
through the code-app data source `Organization connection status` (e_6afb019428ac06493f1d47a8,
binding `ORGANIZATION_CONNECTION_STATUS` in `app/src/data/callables.ts`). It takes no input.

1. Reads the settings row, `legal_intake_settings` with `key = default`.
2. Takes `signing.docusign.connectionId` and `outlook.connectionId` from it. An id that is missing
   or not shaped like an id becomes `none`. The caller cannot name a connection, so it cannot ask
   about any other one.
3. Reads each connection on orbit's own admin API, `POST /api-endpoint/admin/connection/147/<id>`
   with `ENV.current_environment_admin_token` (as `LB | SharePoint connection token` does), each
   with onError CONTINUE so a missing connection is a no, not a failed run.
4. Answers `{ success, message, docusign, outlook }`: a connector is `true` only when the answer
   is the same connection, not deleted, and `active` is true. Nothing else of the answer leaves the
   run: no token, no id, no name.

An anonymous caller is refused (`success: false`, "Only a signed-in person can see the
connections."). Variable and node logging are off, so the admin API's answer is not kept in run
logs.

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

## Owed
- The admin API host and tenant (orbit UAT, 147) are written in the automation. On QA and
  production they must be that environment's, as for `LB | SharePoint connection token`.
