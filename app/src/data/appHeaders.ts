// The headers the SDK's own hooks send on every call (AppBuilderProvider in main.tsx): the
// app's id and, outside deployment, the app's own credential. A hand-rolled fetch must send
// them too, or the platform answers it outside the app — where the app's roles are not
// visible, so a share naming one is refused ("required permissions: [VIEW]"). The enterprise
// chat gets the same context from its app path (/a/ua-enterprise-chat/api/...).
const APPLICATION_ID = import.meta.env.VITE_APPLICATION_ID
const APP_AUTH_TOKEN = import.meta.env.VITE_APP_AUTH_TOKEN || undefined

export function appHeaders(): Record<string, string> {
  const headers: Record<string, string> = {}
  if (APPLICATION_ID) headers['x-ua-app'] = APPLICATION_ID
  if (APP_AUTH_TOKEN) headers['x-ua-app-auth-token'] = APP_AUTH_TOKEN
  return headers
}
