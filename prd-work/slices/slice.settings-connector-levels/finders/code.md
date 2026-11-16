---
finder: code
slice: slice.settings-connector-levels
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The browser cannot read the organization's SharePoint token through the platform's connection-auth automation without naming a connection id, and naming it would let any browser ask for any connection. | The picker needs a token for the organization's tenant. | fe:clavia/shared/useSharePointToken.ts "the browser never names a connection" | answered in code: `LB \| SharePoint connection token` (6af8d0da…, v2) always uses the organization's connection; the app calls it by id with no connection id |
| code.2 | Whether the organization's SharePoint is connected cannot be read from the browser's CONNECTION lookup (it answers only the person's own). | The + menu and the Repository must know whether to offer the picker or Settings. | fe:data/organizationConnections.ts "It answers yes or no only" | answered in code: `LB \| Organization connection status` v2 answers `sharepoint` too; its `outlook` is ignored |
| code.3 | The own-connection lookup and connect popup were SharePoint's only. | Outlook needs the same, and the Email with Outlook buttons too. | fe:clavia/shared/useOwnConnection.ts "export function useOwnConnection(appName: string, enabled: boolean)" | answered in code: one hook for any app name |
| code.4 | A disabled button sends no pointer events, so its tooltip would never show. | The tooltip is the PM's answer. | fe:clavia/shared/Tip.tsx "a disabled button sends no pointer events" | answered by the existing Tip wrapper |
| code.5 | The connection can go away between the button turning on and Open in Outlook. | The server refuses with `outlook-not-connected`, whose words cannot be changed on the locked automation. | fe:data/ownConnection.ts "notConnected: 'Connect Outlook in Settings first. Nothing was sent.'," | answered in code: the modal shows its own words for that code |
