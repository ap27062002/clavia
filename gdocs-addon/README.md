# Clavia for Google Docs: the add-on shell (LB-1077)

The Google Docs side of the Playbook pane. The add-on is a thin shell: its sidebar frames the
app's own `/gdocs` page (`app/src/gdocs`), which holds every screen and all the review logic, and
relays the page's calls to the Docs API.

Book: `feat.contract-review-in-editor`, `google-docs-add-on` (prd/part-7-contracts).

| file | what |
|---|---|
| `appsscript.json` | the manifest: V8, Apps Script's Docs service, and its scopes (the `documents` scope is decided; see Scopes below) |
| `Code.gs` | the add-on menu (Open Clavia), the sidebar, and the calls, each checked against what the review writes: `claviaGet`, `claviaBatchUpdate`, `claviaSelect`, `claviaSelectionText`, and the token (`claviaToken`, `claviaSaveToken`, `claviaClearToken`) |
| `Sidebar.html` | a full-size iframe of `/gdocs`, and the message relay. Only the app's origin and this sidebar's own iframe may drive it |

The message shapes are in `app/src/gdocs/bridge/protocol.ts`. `Sidebar.html` repeats them in plain
JavaScript, so keep the two in step.

## Before it works on QA

0. **The sidebar's origin.** The app takes calls only from the exact origin of this add-on's
   sidebar (`VITE_GDOCS_SIDEBAR_ORIGINS`, app/src/gdocs/README.md), never any Apps Script page.
   Find it once per deployment: open the sidebar, DevTools › the frame that holds `Sidebar.html`,
   `location.origin` (shaped `https://n-<hash>-0lu-script.googleusercontent.com`).

1. **CSP.** The app's `frame-ancestors` must allow Google's sidebar to frame it. Today QA sends no
   Google domain, so the iframe says "refused to connect" (spike check 1, 2026-11-26). In CSP
   Manager, add `https://*.googleusercontent.com` and `https://docs.google.com`. This setting is
   app-wide: answered as allowed (`q.google-docs-add-on-google-may-frame-the-app`).
2. **The sidebar token (no platform change needed).** Chrome never sends the session cookie
   (`_at`) inside Google's frame (checked 2026-11-27: the frame's calls carry no cookie and answer
   401). The platform accepts the same access token as the `x-ua-at` header, and already hands a
   session holder its token at `GET /api/session/get-session-token` → `{ "sessionToken": … }`
   (uacode `api/.../rest/SessionRestAPI.java`). Checked on QA: 200, the same value as `_at`, and
   accepted as `x-ua-at`. So the sign-in pop-up, a top-level page where the cookie is sent, reads
   it there and gives it to the sidebar (`mintSidebarToken`), which sends it on every call. Logging
   out ends it, as it is the session itself.
   For the platform team, not blocking: that endpoint has no same-origin check and no `no-store`;
   a hardened sibling (`POST /auth/sidebar-token`, `Sec-Fetch-Site: same-origin` only, `no-store`,
   never logged) would be safer, since every app shares the `*.unifyapps.com` site.
3. **Scopes.** Vinay Khatri decided on 2026-11-27 that the add-on asks for the `documents` scope
   with `script.container.ui` (dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope):
   with only `documents.currentonly`, `script.container.ui` and `drive.file`, the Docs API's
   `documents.get` on the open Doc answered 404 (finding F-2026-11-27-923492). The manifest asks
   for those two and nothing else: `documents` covers DocumentApp's open Doc and the Docs service,
   `script.container.ui` the menu and the sidebar, and the user properties that keep the token need
   no scope. `documents.currentonly` and `drive.file` are out: nothing in `Code.gs` needs them.

## Try it in a Google Doc (no deployment)

Checked end to end in a real Google Doc on 2026-11-27, against a local dev server.

1. **The app.** In `app/`: `pnpm run dev` (port 5173). In `app/.env`, `API_PROXY_TARGET` points at
   the platform and `APP_AUTH_TOKEN=` is blank (an expired one sends every page to /login).
2. **The Doc.** Open a Google Doc. **Extensions › Apps Script.** Project Settings: tick "Show
   appsscript.json manifest file in editor".
3. **The files.** Paste `appsscript.json` and `Code.gs`; add an HTML file named `Sidebar` and paste
   `Sidebar.html`. In `Code.gs`, set `APP_URLS.qa` to `http://localhost:5173/gdocs` for a local
   test. **Services › Google Docs API › Add.** Save.
4. **The Cloud project.** If the script is linked to your own Cloud project (Project Settings ›
   Google Cloud Platform Project), turn on the **Google Docs API** in that project, or every read
   fails with 403 "Google Docs API has not been used in project …".
5. **Open it.** Reload the Doc, **Extensions › <project name> › Open Clavia**, and allow access. The
   `documents` scope is needed: with only `documents.currentonly` every read answers 404
   "Requested entity was not found".
6. **The allowed list.** The pane names this sidebar's origin ("not on Clavia's allowed list yet …
   `https://n-…-script.googleusercontent.com`"). Add it to `VITE_GDOCS_SIDEBAR_ORIGINS` in
   `app/.env` (comma separated) and restart the dev server. Each Apps Script project has its own.
7. **Sign in** in the pop-up. The sidebar stays signed in across reopens.

A refused read shows Google's own reason after "Could not read the document from Google Docs";
the add-on's executions (script.google.com › the project › Executions) show the full error.

To point it at another environment, change `APP_URLS` / `APP_ENV` at the top of `Code.gs`.

## For everyone in an organisation

1. A **standalone** Apps Script project (script.google.com › New project, or `clasp create --type
   standalone` and `clasp push`) holding these three files, with `APP_URLS` set to the **deployed**
   app's `/gdocs` (never localhost).
2. Linked to the organisation's Google Cloud project, with the **Google Docs API** and the **Google
   Workspace Marketplace SDK** on, and an **Internal** consent screen (name, logo, support email).
3. **Deploy › New deployment › Add-on**. Note the deployment.
4. Marketplace SDK › App configuration: Docs add-on, the script and deployment; Store listing;
   visibility **Private** (own domain only: no Google review). For customers' domains it must be
   Unlisted (`q.google-docs-add-on-install-route`, open with the PM).
5. Publish; a Google Workspace admin installs it for the organisation (admin.google.com › Apps ›
   Google Workspace Marketplace apps), or people install it from the Marketplace's internal apps.
6. On the app side: the deployed app's CSP `frame-ancestors` allows `https://*.googleusercontent.com`
   and `https://docs.google.com`; the deployment's sidebar origin is in `VITE_GDOCS_SIDEBAR_ORIGINS`
   for that build. Sign-in needs nothing more from the platform (item 2 above).

Updates: a new script version set in the Marketplace SDK reaches everyone with no reinstall; the
pane's own pages ship with the app.

## Known limits

- `claviaSelect` finds each API paragraph among the Apps Script paragraphs by its words, the one
  nearest its place, tables included. A paragraph whose words are not found answers 404, never a
  guess. A paragraph holding an image or a footnote is selected whole.
- `claviaBatchUpdate` passes on only the request kinds the review makes (`REQUEST_KINDS`), at most
  200, and only `writeMode: SUGGEST` and `requiredRevisionId` in the write control.
- Apps Script stops a call after 6 minutes. No call here waits on the analysis: the page starts the
  run and hears each clause itself (`q.google-docs-add-on-run-playbook-a-long-run`).
