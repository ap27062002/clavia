---
nebula: 3
slug: "lb-sharepoint-connection-token"
name: "Add from SharePoint reads the organization's connection (LB | SharePoint connection token)"
summary: "One callable automation gives Microsoft's file picker the access token and domain of the organization's SharePoint connection, the one an admin set at legal_intake_settings.repository.connections.sharepoint. The caller cannot name another connection."
entities: [{"kind":"automation","name":"LB | SharePoint connection token"}]
planIds: []
updatedAt: "2026-11-16T17:30:00.000Z"
---
## What it does
`LB | SharePoint connection token` (6af8d0daefdf627c6509a730, version 1, deployed v2 on UAT
2026-11-16; export `backend/entities/WORKFLOW_DEFINITION/6af8d0daefdf627c6509a730_1.json`) gives
the SharePoint picker its token, for the chat's Add from SharePoint and for Repository
Upload › SharePoint. Linked to the Legal Brain solution (`entity read`, link state COMPLETED,
2026-11-16).

PM decision (Harshal Kotti, 2026-11-16, "One org connection"): every user's SharePoint picker
browses and imports through the organization's SharePoint connection. Same rule as
dec.2026-11-12.one-company-connection for the Repository.

1. Reads the settings row `legal_intake_settings` (`key = default`) and takes
   `repository.connections.sharepoint`, the field the Repository import already reads for its
   `sources.sharepoint` (no new field). An id that is missing or not shaped like an id is `none`.
2. Refuses an anonymous caller, and answers `success: false` with no token when no organization
   connection is set, or when it is gone or not active.
3. Reads the connection (its parent, for a child connection), the connector's app details
   (`application_details`, appName `microsoft_sharepoint`), its details (domain) through
   `standard_entities_get_connection_details`, and its credentials on orbit's own admin API
   `POST /api-endpoint/admin/connection/147/<id>` with `ENV.current_environment_admin_token`.
4. Answers the token. Variable and node logging are off, so the token is not kept in run logs.

Version 0 (2026-11-15) gave the token of the caller's own connection and refused any other. Version
1 drops the owner check and the caller's `connectionId`: the organization's connection is always used.

## Contract
| Direction | Field | Notes |
|---|---|---|
| in | `appName` | kept for the old shape; ignored (always `microsoft_sharepoint`) |
| in | `connectionId` | kept for the old shape; ignored |
| out | `success`, `message` | `false` with a plain message when refused or not set |
| out | `accessToken` | the organization connection's access token |
| out | `connectionDetails` | `userInput.domain` gives the SharePoint host (`getSharePointBaseUrl(readDomain(...))`) |
| out | `appDetails` | the connector's app details (`application_details.details`), as before |

Refusal messages: "Only a signed-in person can open SharePoint.", "SharePoint is not connected
for your organization yet. Ask an admin to connect it.", "Your organization's SharePoint connection
is not available. Ask an admin to connect it again."

Today the app reads the token through the platform's `CONNECTION_AUTH_MORE_DETAILS` with the
person's own connection (`app/src/clavia/shared/useSharePointToken.ts`, PR #733). To follow the PM
decision, the app calls this automation instead (a new code-app data source, or
`callables_call_automation` by id as useSharePointToken does), and takes "connected" from
`LB | Organization connection status` (`sharepoint`) instead of the person's own connection.

## Tested on UAT, 2026-11-16
Test run `6afb3c4e3f9c3d18af90d2ef` (bridge user 51870, `connectionId` set to a personal
connection `6afb03d6c78ebb7c47d38a98`): `{success: false, message: "SharePoint is not connected
for your organization yet. Ask an admin to connect it."}`. The personal connection was ignored, as
meant. The token path needs `repository.connections.sharepoint` set on the row; it is not set on
UAT, so it is not yet seen.

## Owed
- An admin sets `repository.connections.sharepoint` on UAT (candidate: `6a5dd9741001c143f099d23d`
  "sharepoint_INT", the connection Open in Word already uses). This turns on Repository
  Upload › SharePoint for every Legal user at the same time.
- The admin API host and tenant (orbit UAT, 147) are written in the automation. QA and production
  need their own.

## On QA (qa.unifyapps.com), 2026-11-16
QA did not have this automation (`6af8d0daefdf627c6509a730` was not found on QA, and no QA
automation was named "SharePoint connection token"). It was made on QA from UAT's deployed logic
with a **new id: `6afb4571b752bd0ad1d4a927`** (v0, deployed). Only the admin API read changed, the
same way as `LB | Organization connection status` on QA: `https://qa.unifyapps.com`,
`/api-endpoint/admin/connection/1/<id>`, `ENV.admin_token_2909`, plus the description. It reads the
organization connection at `repository.connections.sharepoint`, ignores the caller's
`connectionId`, and refuses when none is set. Linked to QA's Legal Brain solution
e_6af4bf612d067e7ff85c719f (`solution locate`: in-this-solution).

**The app calls this automation by id**, so on QA it must use `6afb4571b752bd0ad1d4a927`, not
UAT's `6af8d0daefdf627c6509a730` (`app/src/clavia/shared/useSharePointToken.ts`). The app code was
not changed.

Test run `6afb4585b752bd0ad1d50b0a` (test lane, with `connectionId` set to the personal connection
`6afb19e2dfbe42160959c591`) answered `{success: false, message: "SharePoint is not connected for
your organization yet. Ask an admin to connect it."}`. The personal connection was ignored. Deployed
run `6afb457ab752bd0ad1d4ce7c` (same input) is COMPLETED. The token path is not yet seen on QA,
because no organization connection is set (PM, 2026-11-16).

The personal SharePoint connection `6afb19e2dfbe42160959c591` on QA (no automation or pipeline
uses it) was **not deleted**. The delete tool needs the person's own yes in its confirmation step
(`CONFIRM_REQUIRED d_eee1f6`). It is still active. UAT's `6afb03d6c78ebb7c47d38a98` was not
touched.
