---
finder: code
slice: slice.playbook-create-screen-sharepoint-own-connection
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The SDK builds the OAuth return as `<origin>/complete/oauth/<id>` from its own `basePath`, not the app's `appBase()`. On a path-hosted preview (`/c/<appId>/`) the return misses the app's route. | The popup URL (`connectUrl`) does carry the mount path, so the first half works and only the provider's return fails, after Microsoft sign-in. | fe:connections/ConnectionPages.tsx "<CompleteOAuthPage oauthId={oauthId}" | answered in code: deployed apps sit at the domain root (VITE_APP_BASE '/'); path-hosted previews stay a known limit, named in PR #726 |
| code.2 | A popup that reads as closed may only be cut off from its opener by Microsoft's sign-in, so stopping the listeners on close would drop a connection that was made. | Dropping early loses the ConnectionCreated message; never stopping leaks listeners. | fe:clavia/chat/useSharePoint.ts "void refetchConnections()" | answered in code: on close the opener listener goes and the person's connections are read again; the ua-oauth channel stays until the next connect or unmount |
| code.3 | The connect routes sit outside `<Shell>`, so no rail and no route guard; a popup opened with no app session would show the SDK's own call errors. | The popup is only opened from the signed-in chat, which shares the app's cookies on the same host. | fe:App.tsx "path=\"/runtime-auth/new/:appName\"" | answered in code: reached only from Connect SharePoint in a signed-in session |
