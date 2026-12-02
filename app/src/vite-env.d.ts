/// <reference types="vite/client" />

interface ImportMetaEnv {
  // baked to "1" only in the code-builder preview build (see vite.config.ts)
  readonly VITE_SELECT_MODE?: string
  // the app's application / interface id (== the session id), injected by the
  // engine as build-time env on every build — always present
  readonly VITE_APPLICATION_ID: string
  // backend base URL, baked only into the preview build (which is served from the
  // engine's origin, so relative /api calls would miss). Unset in a deploy build,
  // where the app is same-origin with the backend.
  readonly VITE_ENTITY_API_BASE?: string
  // the app's own auth token, sent by the SDK as `x-ua-app-auth-token`. Always defined
  // (vite.config.ts), but '' outside the dev server and the preview — a deploy build
  // authenticates with the real user session instead and must not ship the secret.
  readonly VITE_APP_AUTH_TOKEN: string
  // "1" in the engine-hosted preview, unset in a deploy build. Engine-owned.
  readonly VITE_IS_PREVIEW?: string
  // "1" turns editing a request's document in the app back on (src/clavia/intake/documentEditing.ts);
  // unset, the document is view only
  readonly VITE_DOCUMENT_EDITING?: string
  // "1" brings back the side pane beside a request's document (Comments, Playbook, Ask Clavia), and
  // "1" brings back writing on its comments (src/clavia/intake/commentWriting.ts); unset, both are off
  readonly VITE_SIDE_PANE?: string
  readonly VITE_COMMENT_WRITING?: string
  // the Google Docs sidebar's exact origins, comma separated (src/gdocs/config.ts); unset, none is
  // allowed and the sidebar pane shows "not connected"
  readonly VITE_GDOCS_SIDEBAR_ORIGINS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
