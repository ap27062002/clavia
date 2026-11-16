---
finder: code
slice: slice.settings-connectors-real-state
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The browser cannot see the organization's connections: the CONNECTION lookup answers only the ones the person owns, the same trap that broke `Legal Intake \| DocuSign` v17. | Reading the connection from the browser would show Not connected to everyone; reading its token (the platform's connection-auth automation) would hand the organization's DocuSign token to any browser. | fe:data/sharePoint.ts "{ field: 'oUId', op: 'EQUAL', values: [/^\d+$/.test(userId) ? Number(userId) : userId] }," | answered in code: `LB \| Organization connection status` reads the ids from the settings row itself (a caller cannot ask about any other connection), reads each on orbit's admin API, and answers only true or false; variable and node logging are off |
| code.2 | `useSharePoint` is shared with the + menu, which needs the token. | Settings must not read a token it never uses. | fe:clavia/chat/useSharePoint.ts "export function useSharePoint(" | answered in code: `token: false` turns off the auth automation read and the token read; the default keeps the + menu as it was |
| code.3 | A lookup that failed must not offer Connect, or a click could make a second connection (LB-478). | Only an answer that found none is 'connect'. | fe:data/connectors.ts "if (s.connection === 'none') return 'connect'" | answered in code, and asserted in connectors.test.ts |
| code.4 | The status automation calls orbit UAT's admin API by name (tenant 147), as `LB \| SharePoint connection token` does. | On QA or production the host and tenant differ. | be:entities/WORKFLOW_DEFINITION/6afb01241a8e6965e9e8573d_1.json | open: the QA move must point it at that environment's admin API, as for the SharePoint token automation |
