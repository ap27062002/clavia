# Chat box + menu (files, folder, SharePoint, Deep Research)

Book: `prd-work/pm/request-2026-10-31-composer-plus-menu.md` (narrowed the same day to Add photos
& files, Upload folder, Add from SharePoint and Deep Research).

The + menu of the chat box, when an agent answers there (Create Playbook and the playbook chat),
works as the enterprise chat's (ChargePoint) composer does. Code: `app/src/data/composerAttachments.ts`,
`app/src/data/sharePoint.ts`, `app/src/clavia/chat/Composer.tsx`, `useComposerAttachments.ts`,
`useSharePoint.ts`, `SharePointPicker.tsx`.

## Orbit entities

| what | id | made or changed | why |
|---|---|---|---|
| Data source "Get connection token" (`callables_call_automation`, app `app-7d0745e1e831`, global page) | `e_6ae629ce417713780e367e94` | made 2026-10-31 | lets the app call the platform's `CONNECTION_AUTH_DETAILS` automation for the person's SharePoint token, as ChargePoint's useConnection does |
| Platform automation `CONNECTION_AUTH_DETAILS` | `689c68c6d37586cda44bb394` | used, not changed | the platform's own connection-auth automation (`appName`, `connectionId` in; the connection's token and `userInput.domain` out) |

No automation, object or agent was made, so nothing new is linked to the solution. The data source
belongs to the app's global page and cannot be linked; it is listed here. Its binding is
`GET_CONNECTION_TOKEN` in `app/src/data/callables.ts`.

## How SharePoint is read

- **The connection:** `POST /api/lookup` `{lookupType: 'CONNECTION', filter: oUId = the signed-in
  user AND appName = microsoft_sharepoint AND active}`, read 50 at a time until the person's own row
  turns up. A CONNECTION lookup answers each connection's fields at the top of the object (not under
  `properties`, as an ENTITY lookup does), and each row's `ownerUserId` is checked again in the app.
  ChargePoint reads it with `standard_entities_get_connections` filtered on `oUId`. This app is a Code
  Builder app, which only takes automation data sources, so the lookup is used instead (LB-478).
- **The token:** `GET_CONNECTION_TOKEN` with `{appName, connectionId}`. ChargePoint asks
  `CONNECTION_AUTH_MORE_DETAILS` for SharePoint. This tenant has only `CONNECTION_AUTH_DETAILS`, whose
  answer carries the token inside `connectionDetails.credentials.credentials.access_token`, and
  `readAccessToken` reads both shapes.
- **No token:** a connection that exists but gives no token, or a lookup that fails, greys the row
  as "SharePoint isn’t available", so a click never makes another connection. Since uacode#38627 the
  platform's "get connection details" step returns no credentials, so this is what shows on orbit
  until that is fixed (LB-478).
- **No connection:** the row reads "Connect SharePoint" and opens the platform's
  `/runtime-auth/new/microsoft_sharepoint?runTimeConnection={"name":…,"authType":"OAUTH"}` popup
  (on the platform origin; in dev, the proxy target). Its `UAEvent:ConnectionCreated` message, posted to
  `'*'`, carries the new connection's id and name, never credentials.
- **The picker:** Microsoft's FilePicker v8 on `https://<tenant>.sharepoint.com`, the token POSTed into
  its iframe, and handed back only for the tenant's own and `-my` hosts.

## Privacy

The token is the person's own delegated SharePoint token. It goes only to their own tenant's
hosts, never into our storage. The files they pick are uploaded like any attachment
(`ALL_USERS` scope, kept up to 15 days).
